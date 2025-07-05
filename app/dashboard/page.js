'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const r = useRouter();

  useEffect(() => {
    fetch('/api/profile')
      .then(r => r.json())
      .then(j => {
        if (!j.ok) return r.push('/login');
        setUser(j.user);
      });
  }, [r]);

  async function logout() {
    await fetch('/api/logout', { method: 'POST' });
    r.push('/login');
  }

  if (!user) return <p>Loading…</p>;
  return (
    <div>
      <h1>Hi, {user.username}!</h1>
      <p>Your role: {user.role}</p>
      <button onClick={logout}>Logout</button>
    </div>
  );
}
