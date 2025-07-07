'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const r = useRouter();

  useEffect(() => {
    fetch('/api/profile', {
      credentials: 'include', // send cookies
    })
      .then(res => res.json())
      .then(j => {
        if (!j.ok) return r.push('/login');
        setUser(j.user);
        setLoading(false);
      });
  }, [r]);

  async function logout() {
    await fetch('/api/logout', { method: 'POST' });
    r.push('/login');
  }

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-gradient-to-b from-indigo-50 to-white">
        <p className="text-gray-600 text-lg">Loading...</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-indigo-50 to-white flex items-center justify-center px-4">
      <div className="bg-white border border-indigo-100 shadow-xl rounded-xl p-8 max-w-md w-full space-y-4 text-center">
        <h1 className="text-3xl font-bold text-indigo-700">Welcome, {user.username}!</h1>
        <p className="text-gray-600 text-lg">Your role: <span className="font-semibold text-indigo-600">{user.role}</span></p>

        <button
          onClick={logout}
          className="mt-6 w-full py-2 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-lg transition"
        >
          Logout
        </button>
      </div>
    </main>
  );
}
