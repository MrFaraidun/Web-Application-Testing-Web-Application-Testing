import './globals.css';
import { ReactNode } from 'react';

export const metadata = {
  title: 'ProjectHub - Security Demo',
  description: 'Intentionally vulnerable ProjectHub app for classroom demos.'
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="min-h-screen bg-slate-900 text-slate-100">
          <header className="border-b border-slate-800 bg-slate-950/70 backdrop-blur">
            <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
              <div className="text-xl font-bold">ProjectHub</div>
              <nav className="space-x-4 text-sm">
                <a href="/">Home</a>
                <a href="/login">Login</a>
                <a href="/dashboard">Dashboard</a>
                <a href="/admin">Admin</a>
              </nav>
            </div>
          </header>
          <main className="mx-auto max-w-5xl px-6 py-10">{children}</main>
        </div>
      </body>
    </html>
  );
}
