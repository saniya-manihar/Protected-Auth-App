'use client';

export default function Admin() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-indigo-50 to-white flex items-center justify-center px-4">
      <div className="bg-white border border-indigo-100 shadow-xl rounded-xl p-8 max-w-md w-full text-center space-y-4">
        <h1 className="text-3xl font-bold text-indigo-700">Admin Panel</h1>
        <p className="text-gray-700 text-lg">
          Only users with the <strong className="text-indigo-600">admin</strong> role can access this page.
        </p>
      </div>
    </main>
  );
}
