import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth-options";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/sign-in");

  return (
    <div className="card">
      <h1 className="text-2xl font-semibold">Dashboard</h1>
      <p className="mt-2 text-gray-600">
        You are signed in as <span className="font-medium">{session.user?.email}</span>.
      </p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border p-4">
          <h3 className="font-medium">Your Profile</h3>
          <p className="text-sm text-gray-600">Name: {session.user?.name ?? "—"}</p>
          <p className="text-sm text-gray-600">Email: {session.user?.email}</p>
        </div>
        <div className="rounded-xl border p-4">
          <h3 className="font-medium">Next Steps</h3>
          <ul className="list-disc pl-5 text-sm text-gray-600 space-y-1">
            <li>Start building your features here</li>
            <li>Add roles/permissions</li>
            <li>Switch to Prisma Adapter for DB sessions if needed</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
