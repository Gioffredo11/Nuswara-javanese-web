import { NextResponse } from 'next/server';
import { prisma } from '@/server/db';

export async function GET() {
  try {
    const charactersCount = await prisma.character.count();
    return NextResponse.json({
      status: 'ok',
      service: 'nuswara',
      database: 'connected',
      charactersCount,
      timestamp: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json({
      status: 'ok',
      service: 'nuswara',
      database: 'fallback',
      timestamp: new Date().toISOString(),
    });
  }
}
