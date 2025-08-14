import "./globals.css";
import Link from "next/link";
import Providers from "./providers";
import AuthStatus from "@/components/auth-status";
import { ReactNode } from "react";

export const metadata = {
  title: "Simple Secure Next App",
  description: "Next.js + Tailwind + Prisma + NextAuth (Credentials)"
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        <Providers>
          <header className="border-b">
            <div className="container flex items-center justify-between py-4">
              <Link href="/" className="font-semibold">SecureNext</Link>
              <nav className="flex items-center gap-3">
                <Link href="/dashboard" className="link">Dashboard</Link>
                <AuthStatus />
              </nav>
            </div>
          </header>
          <main className="container py-8">{children}</main>
          <footer className="border-t mt-16">
            <div className="container py-6 text-sm text-gray-500">
              Built with Next.js, Tailwind, Prisma, NextAuth
            </div>
          </footer>
        </Providers>
      </body>
    </html>
  );
}
