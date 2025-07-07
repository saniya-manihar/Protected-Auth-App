'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const r = useRouter();

  useEffect(() => {
    fetch('/api/profile', {
      credentials: 'include' // ✅ this sends cookies (token)
    })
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

  if (!user) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-100">
        <p className="text-lg text-gray-600">Loading…</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-lg p-8 max-w-md w-full text-center space-y-4">
        <h1 className="text-2xl font-semibold text-blue-700">Welcome, {user.username} 👋</h1>
        <p className="text-gray-600">Your role: <span className="font-medium">{user.role}</span></p>
        <button
          onClick={logout}
          className="mt-4 px-4 py-2 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-lg transition"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
