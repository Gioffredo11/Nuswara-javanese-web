import { PrismaClient } from '@prisma/client';
import net from 'net';

function getRuntimeDatabaseUrl(): string | undefined {
  const rawUrl = process.env.DATABASE_URL_POOLED || process.env.DATABASE_URL;
  if (!rawUrl) return undefined;
  try {
    const parsed = new URL(rawUrl);
    if (
      (parsed.protocol === 'postgres:' || parsed.protocol === 'postgresql:') &&
      parsed.hostname.includes('pooled.') &&
      !parsed.searchParams.has('pgbouncer')
    ) {
      parsed.searchParams.set('pgbouncer', 'true');
      return parsed.toString();
    }
  } catch {
    // Keep raw URL if parsing fails
  }
  return rawUrl;
}

function parseDbHostPort(urlStr?: string): { host: string; port: number; isLocal: boolean } {
  if (!urlStr) return { host: '127.0.0.1', port: 5432, isLocal: true };
  try {
    const parsed = new URL(urlStr);
    const isAccelerate = parsed.protocol === 'prisma+postgres:';
    const isPostgres = parsed.protocol === 'postgres:' || parsed.protocol === 'postgresql:';
    const defaultPort = isAccelerate ? 443 : isPostgres ? 5432 : 3306;
    const host = parsed.hostname || '127.0.0.1';
    return {
      host,
      port: parsed.port ? parseInt(parsed.port, 10) : defaultPort,
      isLocal: host === '127.0.0.1' || host === 'localhost',
    };
  } catch {
    return { host: '127.0.0.1', port: 5432, isLocal: true };
  }
}

const runtimeDbUrl = getRuntimeDatabaseUrl();
const { host: dbHost, port: dbPort, isLocal: isLocalDb } = parseDbHostPort(runtimeDbUrl);

let isDbReachable: boolean | null = null;
let lastCheckTime = 0;
let hasLoggedOffline = false;
const CHECK_INTERVAL_MS = 15000; // Fast non-blocking recheck every 15s

export async function isDatabaseOnline(timeoutMs?: number): Promise<boolean> {
  if (!runtimeDbUrl) {
    return false;
  }

  const now = Date.now();
  if (isDbReachable !== null && now - lastCheckTime < CHECK_INTERVAL_MS) {
    return isDbReachable;
  }

  const effectiveTimeout = timeoutMs ?? (isLocalDb ? 150 : 3000);

  return new Promise((resolve) => {
    const socket = new net.Socket();
    let resolved = false;

    const cleanup = () => {
      socket.removeAllListeners();
      socket.destroy();
    };

    socket.setTimeout(effectiveTimeout);

    socket.once('connect', () => {
      if (!resolved) {
        resolved = true;
        if (isDbReachable === false) {
          console.log('[Database] Connection restored at %s:%d. Live queries active.', dbHost, dbPort);
        }
        isDbReachable = true;
        hasLoggedOffline = false;
        lastCheckTime = Date.now();
        cleanup();
        resolve(true);
      }
    });

    socket.once('timeout', () => {
      if (!resolved) {
        resolved = true;
        isDbReachable = false;
        lastCheckTime = Date.now();
        if (!hasLoggedOffline) {
          console.warn(
            '[Database] Database offline at %s:%d. Fast zero-latency seed fallback mode enabled.',
            dbHost,
            dbPort
          );
          hasLoggedOffline = true;
        }
        cleanup();
        resolve(false);
      }
    });

    socket.once('error', () => {
      if (!resolved) {
        resolved = true;
        isDbReachable = false;
        lastCheckTime = Date.now();
        if (!hasLoggedOffline) {
          console.warn(
            '[Database] Database offline at %s:%d. Fast zero-latency seed fallback mode enabled.',
            dbHost,
            dbPort
          );
          hasLoggedOffline = true;
        }
        cleanup();
        resolve(false);
      }
    });

    socket.connect(dbPort, dbHost);
  });
}

const globalForPrisma = globalThis as unknown as {
  rawPrisma: PrismaClient | undefined;
  prismaProxy: PrismaClient | undefined;
};

// Use log: [] to prevent Prisma internal Rust engine from writing duplicate stack traces to stderr
const rawPrisma =
  globalForPrisma.rawPrisma ??
  new PrismaClient({
    log: [],
    datasources: {
      db: {
        url: runtimeDbUrl ?? 'postgresql://postgres:postgres@127.0.0.1:5432/nuswara',
      },
    },
  });

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.rawPrisma = rawPrisma;
}

export function isOfflineError(err: unknown): boolean {
  if (!err) return false;
  const e = err as any;
  return (
    e.isOffline === true ||
    e.name === 'PrismaClientInitializationError' ||
    String(e.message || '').includes("Can't reach database server")
  );
}

function createOfflineError(): Error {
  const err = new Error(`Can't reach database server at \`${dbHost}:${dbPort}\``);
  (err as any).name = 'PrismaClientInitializationError';
  (err as any).isOffline = true;
  err.stack = `PrismaClientInitializationError: Can't reach database server at \`${dbHost}:${dbPort}\``;
  return err;
}

// Transparent Proxy that guards Prisma queries with instant circuit-breaker rejection
// when MySQL is offline, eliminating 2.1s connection timeouts and console spam.
export const prisma =
  globalForPrisma.prismaProxy ??
  new Proxy(rawPrisma, {
    get(target, prop, receiver) {
      const orig = Reflect.get(target, prop, receiver);

      // Handle top-level methods like $connect, $queryRaw, etc.
      if (typeof orig === 'function') {
        return async function (...args: any[]) {
          const online = await isDatabaseOnline();
          if (!online) {
            if (prop === '$connect' || prop === '$disconnect') {
              return;
            }
            throw createOfflineError();
          }
          return orig.apply(target, args);
        };
      }

      // Handle model delegates like prisma.character, prisma.philosophy, etc.
      if (typeof prop === 'string' && !prop.startsWith('$') && orig && typeof orig === 'object') {
        return new Proxy(orig, {
          get(modelTarget, modelProp, modelReceiver) {
            const modelMethod = Reflect.get(modelTarget, modelProp, modelReceiver);
            if (typeof modelMethod === 'function') {
              return async function (...args: any[]) {
                const online = await isDatabaseOnline();
                if (!online) {
                  throw createOfflineError();
                }
                try {
                  return await modelMethod.apply(modelTarget, args);
                } catch (queryErr: any) {
                  if (
                    queryErr?.name === 'PrismaClientInitializationError' ||
                    String(queryErr?.message).includes("Can't reach database server")
                  ) {
                    isDbReachable = false;
                    lastCheckTime = Date.now();
                  }
                  throw queryErr;
                }
              };
            }
            return modelMethod;
          },
        });
      }

      return orig;
    },
  });

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prismaProxy = prisma;
}

export default prisma;
