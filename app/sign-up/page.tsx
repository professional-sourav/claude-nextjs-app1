"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";

export default function SignUpPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    const res = await fetch("/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password })
    });

    setLoading(false);

    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(data?.error || "Failed to sign up");
      return;
    }

    setSuccess("Account created! You can sign in now.");
    setName("");
    setEmail("");
    setPassword("");
  }

  return (
    <div className="mx-auto max-w-md card">
      <h1 className="text-2xl font-semibold">Create account</h1>
      <form className="mt-6 space-y-4" onSubmit={onSubmit}>
        <div>
          <label className="block text-sm font-medium">Name</label>
          <input className="input mt-1" value={name} onChange={e => setName(e.target.value)} placeholder="Optional" />
        </div>
        <div>
          <label className="block text-sm font-medium">Email</label>
          <input className="input mt-1" type="email" value={email} onChange={e => setEmail(e.target.value)} required />
        </div>
        <div>
          <label className="block text-sm font-medium">Password</label>
          <input className="input mt-1" type="password" value={password} onChange={e => setPassword(e.target.value)} required />
          <p className="mt-1 text-xs text-gray-500">Use at least 8 characters.</p>
        </div>
        {error && <p className="text-sm text-red-600">{error}</p>}
        {success && <p className="text-sm text-green-700">{success}</p>}
        <button disabled={loading} className="btn btn-primary w-full" type="submit">
          {loading ? "Creating..." : "Create account"}
        </button>
      </form>
      <p className="mt-4 text-sm text-gray-600">
        Already have an account?{" "}
        <Link className="link" href="/sign-in">Sign in</Link>
      </p>
    </div>
  );
}
