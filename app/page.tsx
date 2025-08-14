import Link from "next/link";

export default function HomePage() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="card">
        <h1 className="text-2xl font-semibold">Welcome</h1>
        <p className="mt-2 text-gray-600">
          This is a simple and secure Next.js app with sign up / sign in using NextAuth
          (Credentials), Prisma, and Postgres.
        </p>
        <div className="mt-6 flex gap-3">
          <Link className="btn btn-primary" href="/sign-up">Get started</Link>
          <Link className="btn" href="/sign-in">I already have an account</Link>
        </div>
      </div>
      <div className="card">
        <h2 className="text-xl font-semibold">Features</h2>
        <ul className="mt-3 list-disc pl-5 text-gray-700 space-y-1">
          <li>Secure password hashing (bcrypt)</li>
          <li>Form validation (Zod)</li>
          <li>Credential-based auth with CSRF & JWT sessions</li>
          <li>Protected dashboard route</li>
          <li>Tailwind CSS responsive UI</li>
        </ul>
      </div>
    </div>
  );
}
