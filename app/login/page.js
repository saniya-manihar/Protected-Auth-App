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
    setErr('');
    const res = await fetch('/api/login', {
      method: 'POST',
      body: JSON.stringify({ username: u, password: p }),
      headers: { 'Content-Type': 'application/json' },
    });
    const j = await res.json();
    console.log("response from login ", j);
    if (!j.ok) return setErr(j.error);
    r.push('/dashboard');
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center px-4">
      <form
        onSubmit={submit}
        className="bg-white shadow-xl rounded-xl p-8 max-w-sm w-full space-y-4"
      >
        <h2 className="text-2xl font-bold text-center text-blue-700">Sign In</h2>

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
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <input
          type="password"
          placeholder="Password"
          value={p}
          onChange={(e) => setP(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <button
          type="submit"
          className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition"
        >
          Sign In
        </button>
      </form>
    </div>
  );
}
