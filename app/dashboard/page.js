'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const r = useRouter();
  const params = useSearchParams();

  useEffect(() => {
    fetch('/api/profile', {
      credentials: 'include',
    })
      .then(res => res.json())
      .then(j => {
        if (!j.ok) return r.push('/login');
        setUser(j.user);
        setLoading(false);
      });
  }, [r]);

  useEffect(() => {
    const unauth = params.get('unauthorized');
    if (unauth === 'true') {
      alert('🚫 You are not authorized to access the admin panel.');
    }
  }, [params]);

  async function logout() {
    await fetch('/api/logout', { method: 'POST' });
    r.push('/login');
  }

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-gradient-to-b from-sky-100 to-white">
        <p className="text-gray-600 text-lg">Loading...</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-sky-100 to-white flex items-center justify-center px-4 py-12">
      <section className="bg-white border border-blue-100 shadow-xl rounded-2xl p-8 sm:p-10 max-w-md w-full text-center space-y-6">
        <h1 className="text-4xl font-bold text-blue-700">
          Welcome, {user.username}!
        </h1>

        <p className="text-gray-700 text-lg">
          Your role:{" "}
          <span className="font-semibold text-blue-600">{user.role}</span>
        </p>

        <button
          onClick={logout}
          className="w-full py-3 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-lg transition"
        >
          Logout
        </button>
      </section>
    </main>
  );
}
