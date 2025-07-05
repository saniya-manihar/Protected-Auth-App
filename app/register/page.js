'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Register() {
  const [u, setU] = useState('');
  const [p, setP] = useState('');
  const [role, setRole] = useState('user');
  const [err, setErr] = useState('');
  const r = useRouter();

  async function submit(e) {
    e.preventDefault();
    const res = await fetch('/api/register', {
      method: 'POST',
      body: JSON.stringify({ username: u, password: p, role }),
      headers: { 'Content-Type': 'application/json' },
    });
    const j = await res.json();
    if (!j.ok) return setErr(j.error);
    r.push('/login');
  }

  return (
    <form onSubmit={submit}>
      <h2>Register</h2>
      {err && <p style={{ color: 'red' }}>{err}</p>}
      <input placeholder="username" value={u} onChange={e => setU(e.target.value)} />
      <input
        type="password"
        placeholder="password"
        value={p}
        onChange={e => setP(e.target.value)}
      />
      <select value={role} onChange={e => setRole(e.target.value)}>
        <option value="user">User</option>
        <option value="admin">Admin</option>
      </select>
      <button type="submit">Sign Up</button>
    </form>
  );
}
