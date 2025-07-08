export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-sky-100 to-white flex items-center justify-center px-4 py-12">
      <section className="bg-white shadow-xl border border-blue-100 rounded-2xl p-10 sm:p-12 max-w-3xl w-full">
        <div className="text-center mb-10">
          <h1 className="text-4xl sm:text-5xl font-bold text-blue-700 mb-4">
            🔐 Next.js Auth System
          </h1>
          <p className="text-gray-600 text-lg sm:text-xl">
            Secure authentication with <span className="font-medium text-blue-600">Next.js</span>, <span className="font-medium text-blue-600">JWT</span>, and <span className="font-medium text-blue-600">role-based access</span>.
          </p>
        </div>

        <ul className="text-gray-700 space-y-3 text-base sm:text-lg mb-10 list-disc list-inside">
          <li>Register & login with secure password hashing</li>
          <li>Role-based dashboards</li>
          <li>In-memory user storage (no database)</li>
        </ul>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="/register"
            className="px-6 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition"
          >
            Create an Account
          </a>
          <a
            href="/login"
            className="px-6 py-3 rounded-xl border border-blue-600 text-blue-600 font-semibold hover:bg-blue-50 transition"
          >
            Log In
          </a>
        </div>
      </section>
    </main>
  );
}
