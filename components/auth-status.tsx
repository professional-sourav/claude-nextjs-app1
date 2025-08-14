"use client";

import { signIn, signOut, useSession } from "next-auth/react";
import Link from "next/link";

export default function AuthStatus() {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return <span className="text-sm text-gray-500">Loading...</span>;
  }

  if (!session) {
    return (
      <div className="flex items-center gap-2">
        <Link className="btn" href="/sign-in">Sign in</Link>
        <Link className="btn btn-primary" href="/sign-up">Sign up</Link>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3">
      <span className="text-sm">Hello, {session.user?.name ?? session.user?.email}</span>
      <button className="btn btn-primary" onClick={() => signOut({ callbackUrl: "/" })}>Sign out</button>
    </div>
  );
}
