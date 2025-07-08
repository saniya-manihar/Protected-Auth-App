'use client';

import './globals.css';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getUserFromReq } from '../lib/auth';

// export const metadata = { title: 'NextAuth Demo' };

export default function RootLayout({ children }) {
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState(null);
  const router = useRouter();

  useEffect(() => {
    fetch('/api/profile', {
      credentials: 'include',
    })
      .then(res => res.json())
      .then(j => {
        if (j.ok) setUser(j.user);
        setIsLoading(false);
      });
  }, []);

  const handleAdminClick = (e) => {
    e.preventDefault();
    if (!user) {
      alert('🚫 Please log in as an admin to access the admin panel.');
      router.push('/login?unauthorized=true');
    } else {
      router.push('/admin');
    }
  };

  return (
    <html lang="en">
      <body className="bg-white text-gray-800">
        <nav className="bg-blue-600 text-white px-6 py-4 shadow-md sticky top-0 z-50">
          <div className="max-w-6xl mx-auto flex items-center justify-between">
            <h1 className="text-lg font-semibold">NextAuth Demo</h1>
            <div className="space-x-4 text-sm sm:text-base">
              <a href="/" className="hover:text-blue-100 font-medium transition">
                Home
              </a>
              <a href="/login" className="hover:text-blue-100 font-medium transition">
                Login
              </a>
              <a href="/register" className="hover:text-blue-100 font-medium transition">
                Register
              </a>
              <a href="/dashboard" className="hover:text-blue-100 font-medium transition">
                Dashboard
              </a>
              <button
                onClick={handleAdminClick}
                className="hover:text-blue-100 font-medium transition"
              >
                Admin
              </button>
            </div>
          </div>
        </nav>

        <main className="min-h-screen bg-gradient-to-b from-sky-100 to-white px-4 py-6">
          {children}
        </main>
      </body>
    </html>
  );
}
