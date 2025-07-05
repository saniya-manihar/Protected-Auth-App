'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Login() {
  const [u, setU] = useState('');
  const [p, setP] = useState('');
  const [err, setErr] = useState('');
  const r = useRouter();

  async function submit(e) {
    e.preventDefault();
    const res = await fetch('/api/login', {
      method: 'POST',
      body: JSON.stringify({ username: u, password: p }),
      headers: { 'Content-Type': 'application/json' },
    });
    const j = await res.json();
    if (!j.ok) return setErr(j.error);
    r.push('/dashboard');
  }

  return (
    <form onSubmit={submit}>
      <h2>Login</h2>
      {err && <p style={{ color: 'red' }}>{err}</p>}
      <input placeholder="username" value={u} onChange={e => setU(e.target.value)} />
      <input
        type="password"
        placeholder="password"
        value={p}
        onChange={e => setP(e.target.value)}
      />
      <button type="submit">Sign In</button>
    </form>
  );
}
