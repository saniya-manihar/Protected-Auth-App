export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-100 to-white flex items-center justify-center p-6">
      <div className="max-w-2xl text-center bg-white p-10 rounded-xl shadow-lg border border-indigo-200">
        <h1 className="text-3xl sm:text-4xl font-bold text-indigo-700 mb-4">
          🔐 Next.js Auth Demo
        </h1>
        <p className="text-gray-700 text-lg mb-6">
          This is a simple and secure user authentication system built with <strong>Next.js</strong> using the <strong>App Router</strong>, <strong>JWT-based login</strong>, and <strong>role-based access control</strong>. It demonstrates how to protect routes, hash passwords, and manage sessions without a database by using in-memory storage.
        </p>

        <ul className="text-left text-gray-600 space-y-2 mb-6">
          <li>✅ Register as a user or admin</li>
          <li>✅ Login securely with hashed passwords</li>
          <li>✅ Access protected dashboard after login</li>
          <li>✅ Only admins can access admin-specific pages</li>
        </ul>

        <p className="text-gray-700">
          Start by <a href="/register" className="text-indigo-600 hover:underline font-semibold">creating an account</a> or <a href="/login" className="text-indigo-600 hover:underline font-semibold">logging in</a>.
        </p>
      </div>
    </main>
  );
}
