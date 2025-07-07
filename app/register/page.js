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
    setErr('');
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
    <main className="min-h-screen bg-gradient-to-b from-indigo-50 to-white flex items-center justify-center px-4">
      <form
        onSubmit={submit}
        className="bg-white border border-indigo-100 shadow-xl rounded-xl p-8 max-w-md w-full space-y-4"
      >
        <h2 className="text-2xl font-bold text-center text-indigo-700">Create Account</h2>

        {err && (
          <p className="text-sm text-red-600 text-center bg-red-100 p-2 rounded">
            {err}
          </p>
        )}

        <input
          type="text"
          placeholder="Username"
          value={u}
          onChange={(e) => setU(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />

        <input
          type="password"
          placeholder="Password"
          value={p}
          onChange={(e) => setP(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />

        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
        >
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>

        <button
          type="submit"
          className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg transition"
        >
          Register
        </button>

        <p className="text-sm text-center text-gray-500">
          Already have an account? <a href="/login" className="text-indigo-600 hover:underline">Log in</a>
        </p>
      </form>
    </main>
  );
}
