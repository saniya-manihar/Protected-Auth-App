import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { getUserByUsername } from '@/lib/users';
import { signToken } from '@/lib/auth';

export async function POST(req) {
  const { username, password } = await req.json();
  const user = getUserByUsername(username);
  if (!user || !await bcrypt.compare(password, user.passwordHash)) {
    return NextResponse.json({ ok: false, error: 'Invalid creds' }, { status: 401 });
  }
  const token = signToken({ username: user.username, role: user.role });
  const res = NextResponse.json({ ok: true });
  res.cookies.set('token', token, {
    httpOnly: true,
    path: '/',
    maxAge: 60 * 60, // seconds
  });
  return res;
}
