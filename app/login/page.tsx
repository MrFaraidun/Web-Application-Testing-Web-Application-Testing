'use client';

import { FormEvent, useState } from 'react';

export default function LoginPage() {
  const [email, setEmail] = useState('admin@demo.test');
  const [password, setPassword] = useState('admin123');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setMessage('');

    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });

    if (!res.ok) {
      setMessage('Invalid credentials');
      return;
    }

    const data = await res.json();
    if (data.token) {
      localStorage.setItem('token', data.token);
      document.cookie = `token=${data.token}; path=/`;
      setMessage('Logged in! Token stored in localStorage and cookie.');
    }
  };

  return (
    <div className="max-w-md space-y-4">
      <h1 className="text-2xl font-semibold">Login</h1>
      <p className="text-slate-300">JWT is stored client-side; middleware only checks if any token exists.</p>
      <form onSubmit={handleSubmit} className="card space-y-4">
        <div>
          <label className="block text-sm text-slate-300">Email</label>
          <input
            className="input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            required
          />
        </div>
        <div>
          <label className="block text-sm text-slate-300">Password (plaintext check)</label>
          <input
            className="input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            required
          />
        </div>
        <button type="submit" className="button w-full">
          Sign In
        </button>
        {message && <p className="text-sm text-cyan-300">{message}</p>}
      </form>
      <div className="card text-sm text-slate-300 space-y-2">
        <div>Demo credentials:</div>
        <ul className="list-disc pl-5 space-y-1">
          <li>admin@demo.test / admin123</li>
          <li>user@demo.test / user123</li>
        </ul>
      </div>
    </div>
  );
}
