export const runtime = 'nodejs';

import { NextResponse } from 'next/server';
import { createUser } from '@/lib/users';

export async function POST(req) {
  const { username, password, role } = await req.json();
  try {
    const user = await createUser({ username, password, role });
    console.log("user created ", user);
    return NextResponse.json({ ok: true, user });
  } catch (e) {
    return NextResponse.json({ ok: false, error: e.message }, { status: 400 });
  }
}
