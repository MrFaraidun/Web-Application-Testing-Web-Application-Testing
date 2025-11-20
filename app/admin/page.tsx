'use client';

import { useEffect, useState } from 'react';

type User = {
  id: number;
  email: string;
  role: string;
};

export default function AdminPage() {
  const [insecureUsers, setInsecureUsers] = useState<User[]>([]);
  const [secureUsers, setSecureUsers] = useState<User[]>([]);
  const [error, setError] = useState('');
  const [role, setRole] = useState<string>('');

  const decodeRole = (token: string) => {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return payload.role as string;
    } catch (e) {
      return '';
    }
  };

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      setError('No token found. Login first.');
      return;
    }

    setRole(decodeRole(token));
    const headers = { Authorization: `Bearer ${token}` };

    fetch('/api/insecure/admin/users', { headers })
      .then((r) => r.json())
      .then((data) => setInsecureUsers(data.users || []));

    if (decodeRole(token) === 'admin') {
      fetch('/api/secure/admin/users', { headers })
        .then((r) => r.json())
        .then((data) => setSecureUsers(data.users || []));
    }
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Admin</h1>
        <p className="text-sm text-slate-400">JWT decode vs. verify demonstration.</p>
      </div>
      {error && <p className="text-sm text-red-400">{error}</p>}
      <div className="grid gap-4 md:grid-cols-2">
        <div className="card space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Insecure Admin Users</h2>
            <span className="rounded-full bg-red-500/20 px-3 py-1 text-xs text-red-200">jwt.decode()</span>
          </div>
          <p className="text-sm text-slate-300">
            Any modified token claiming <code>admin</code> passes, because the signature is never checked.
          </p>
          <ul className="space-y-2">
            {insecureUsers.map((user) => (
              <li key={user.id} className="rounded-lg bg-slate-900/60 p-3">
                <div className="font-semibold">{user.email}</div>
                <div className="text-sm text-slate-400">Role: {user.role}</div>
              </li>
            ))}
          </ul>
        </div>
        <div className="card space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Secure Admin Users</h2>
            <span className="rounded-full bg-green-500/20 px-3 py-1 text-xs text-green-200">jwt.verify()</span>
          </div>
          <p className="text-sm text-slate-300">
            UI hides this section when your token role is not <code>admin</code>, but backend enforcement is what
            truly matters.
          </p>
          {role !== 'admin' ? (
            <div className="rounded-lg bg-amber-500/10 p-3 text-sm text-amber-200">
              Admin UI hidden for non-admin role in token. Tampering with the JWT can bypass this client-only check.
            </div>
          ) : (
            <ul className="space-y-2">
              {secureUsers.map((user) => (
                <li key={user.id} className="rounded-lg bg-slate-900/60 p-3">
                  <div className="font-semibold">{user.email}</div>
                  <div className="text-sm text-slate-400">Role: {user.role}</div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
