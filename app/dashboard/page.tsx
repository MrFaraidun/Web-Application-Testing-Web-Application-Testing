'use client';

import { useEffect, useState } from 'react';

type Project = {
  id: number;
  name: string;
  description: string;
  ownerId: number;
  owner?: { email: string };
};

export default function DashboardPage() {
  const [insecureProjects, setInsecureProjects] = useState<Project[]>([]);
  const [secureProjects, setSecureProjects] = useState<Project[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      setError('No token found. Login first.');
      return;
    }

    const headers = { Authorization: `Bearer ${token}` };

    fetch('/api/insecure/projects', { headers })
      .then((r) => r.json())
      .then((data) => setInsecureProjects(data.projects || []));

    fetch('/api/secure/projects', { headers })
      .then((r) => r.json())
      .then((data) => setSecureProjects(data.projects || []));
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <p className="text-sm text-slate-400">Compare insecure vs. secure project listing.</p>
      </div>
      {error && <p className="text-sm text-red-400">{error}</p>}
      <div className="grid gap-4 md:grid-cols-2">
        <div className="card space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Insecure Projects</h2>
            <span className="rounded-full bg-red-500/20 px-3 py-1 text-xs text-red-200">No owner filtering</span>
          </div>
          <p className="text-sm text-slate-300">Returns all projects for any token.</p>
          <ul className="space-y-2">
            {insecureProjects.map((project) => (
              <li key={project.id} className="rounded-lg bg-slate-900/60 p-3">
                <div className="font-semibold">{project.name}</div>
                <div className="text-sm text-slate-400">{project.description}</div>
                <div className="text-xs text-slate-500">Owner ID: {project.ownerId}</div>
              </li>
            ))}
          </ul>
        </div>
        <div className="card space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Secure Projects</h2>
            <span className="rounded-full bg-green-500/20 px-3 py-1 text-xs text-green-200">Owner scoped</span>
          </div>
          <p className="text-sm text-slate-300">Filters by authenticated user.</p>
          <ul className="space-y-2">
            {secureProjects.map((project) => (
              <li key={project.id} className="rounded-lg bg-slate-900/60 p-3">
                <div className="font-semibold">{project.name}</div>
                <div className="text-sm text-slate-400">{project.description}</div>
                <div className="text-xs text-slate-500">Owner ID: {project.ownerId}</div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
