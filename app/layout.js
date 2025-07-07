import './globals.css';

export const metadata = { title: 'NextAuth Demo' };
export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <nav>
          <a href="/">Home</a> | <a href="/login">Login</a> | <a href="/register">Register</a> |{' '}
          <a href="/dashboard">Dashboard</a> | <a href="/admin">Admin</a>
        </nav>
        <hr />
        {children}
      </body>
    </html>
  );
}
