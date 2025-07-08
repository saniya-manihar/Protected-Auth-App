'use client';

export default function Admin() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-sky-100 to-white flex items-center justify-center px-4 py-12">
      <section className="bg-white border border-blue-100 shadow-xl rounded-2xl p-8 sm:p-10 max-w-md w-full text-center space-y-6">
        <h1 className="text-4xl font-bold text-blue-700">Admin Panel</h1>
        <p className="text-gray-700 text-lg">
          This area is restricted to users with the{' '}
          <span className="text-blue-600 font-semibold">admin</span> role.
        </p>
        <p className="text-green-700 font-medium">
          ✅ You are authorized as an <span className="font-bold">admin</span>.
        </p>
      </section>
    </main>
  );
}
