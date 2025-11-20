export default function HomePage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">ProjectHub Security Demo</h1>
      <p className="text-slate-300">
        This intentionally vulnerable Next.js 15 application demonstrates common security mistakes
        in JWT authentication, middleware checks, and authorization. Use it for local classroom
        demos only.
      </p>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="card">
          <h2 className="text-xl font-semibold mb-2">Included Vulnerabilities</h2>
          <ul className="list-disc space-y-1 pl-5 text-slate-300">
            <li>Insecure middleware that only checks for a token&apos;s presence.</li>
            <li>Admin API using <code>jwt.decode()</code> instead of verification.</li>
            <li>Projects endpoint missing owner filtering.</li>
            <li>Role-based UI hiding controls without backend enforcement.</li>
          </ul>
        </div>
        <div className="card">
          <h2 className="text-xl font-semibold mb-2">How to Explore</h2>
          <ol className="list-decimal space-y-2 pl-5 text-slate-300">
            <li>Seed the database with <code>npm run prisma:seed</code>.</li>
            <li>Login using the demo users (admin@demo.test / admin123 or user@demo.test / user123).</li>
            <li>Visit Dashboard and Admin pages to compare insecure vs. secure endpoints.</li>
            <li>Modify tokens or ownership to showcase the vulnerabilities.</li>
          </ol>
        </div>
      </div>
    </div>
  );
}
