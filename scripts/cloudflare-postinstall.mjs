import { execSync } from 'child_process';
import fs from 'fs';

const isVercel = Boolean(process.env.VERCEL);
const isCloudflare =
  !isVercel &&
  (Boolean(process.env.CF_PAGES) ||
    Boolean(process.env.CLOUDFLARE_PAGES) ||
    Boolean(process.env.WORKERS_CI) ||
    fs.existsSync('/opt/buildhome'));

console.log(`[postinstall] Environment check: isVercel=${isVercel}, isCloudflare=${isCloudflare}`);

if (isVercel) {
  console.log('[postinstall] Vercel detected — running prisma generate only.');
  try {
    execSync('npx prisma generate', { stdio: 'inherit' });
  } catch (error) {
    console.error('[postinstall] prisma generate failed on Vercel:', error);
    process.exit(1);
  }
} else if (isCloudflare) {
  console.log('[postinstall] Cloudflare CI detected — running prisma generate + opennextjs build.');
  try {
    execSync('npx prisma generate', { stdio: 'inherit' });
    execSync('npx opennextjs-cloudflare build', { stdio: 'inherit' });
  } catch (error) {
    console.error('[postinstall] Build step failed in Cloudflare CI:', error);
    process.exit(1);
  }
} else {
  console.log('[postinstall] Local environment detected. Skipping automatic CI build hook.');
}
