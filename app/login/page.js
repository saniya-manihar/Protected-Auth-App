'use client';

import { useState,useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';


export default function Login() {
  const [u, setU] = useState('');
  const [p, setP] = useState('');
  const [err, setErr] = useState('');
  const r = useRouter();
  const params = useSearchParams();

  useEffect(() => {
    if (params.get('unauthorized') === 'true') {
      alert('🚫 Login as admin to visit the admin panel.');
    }
  }, [params]);

  async function submit(e) {
    e.preventDefault();
    setErr('');
    const res = await fetch('/api/login', {
      method: 'POST',
      body: JSON.stringify({ username: u, password: p }),
      headers: { 'Content-Type': 'application/json' },
    });
    const j = await res.json();
    if (!j.ok) return setErr(j.error);
    r.refresh();
    r.push('/dashboard');
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-sky-100 to-white flex items-center justify-center px-4 py-12">
      <form
        onSubmit={submit}
        className="bg-white border border-blue-100 shadow-xl rounded-2xl p-8 sm:p-10 w-full max-w-md space-y-6"
      >
        <h2 className="text-3xl font-bold text-center text-blue-700">Login to Your Account</h2>

        {err && (
          <div className="bg-red-100 text-red-700 px-4 py-2 rounded-md text-sm text-center font-medium">
            {err}
          </div>
        )}

        <div className="space-y-4">
          <input
            type="text"
            placeholder="Username"
            value={u}
            onChange={(e) => setU(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 text-gray-700"
          />

          <input
            type="password"
            placeholder="Password"
            value={p}
            onChange={(e) => setP(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 text-gray-700"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition"
        >
          Login
        </button>

        <p className="text-center text-sm text-gray-600">
          Don’t have an account?{' '}
          <a
            href="/register"
            className="text-blue-600 font-medium hover:underline"
          >
            Register here
          </a>
        </p>
      </form>
    </main>
  );
}
