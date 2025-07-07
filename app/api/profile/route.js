export const runtime = 'nodejs';

import { NextResponse } from 'next/server';
import { getUserFromReq } from '@/lib/auth';

export async function GET(req) {
  const user = getUserFromReq(req);
  if (!user) return NextResponse.json({ ok: false }, { status: 401 });
  const { passwordHash, ...rest } = user;
  return NextResponse.json({ ok: true, user: rest });
}
