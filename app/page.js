export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-indigo-50 to-white flex items-center justify-center px-4">
      <div className="bg-white border border-indigo-100 rounded-xl shadow-xl p-8 max-w-2xl w-full text-center">
        <h1 className="text-3xl sm:text-4xl font-bold text-indigo-700 mb-4">
          🔐 Next.js Auth System
        </h1>
        <p className="text-gray-700 text-lg mb-6">
          A secure authentication demo built with <strong>Next.js App Router</strong>, <strong>JWT</strong>, and <strong>role-based access</strong>. Users can register, log in, and access protected routes.
        </p>
        <ul className="text-left text-gray-600 space-y-2 mb-6 text-base">
          <li>✅ Register & Login with hashed passwords</li>
          <li>✅ Role-based dashboard access</li>
          <li>✅ In-memory user storage (no DB)</li>
        </ul>
        <p className="text-gray-700">
          <a href="/register" className="text-indigo-600 hover:underline font-semibold">Create an account</a> or <a href="/login" className="text-indigo-600 hover:underline font-semibold">Log in</a> to get started.
        </p>
      </div>
    </main>
  );
}
