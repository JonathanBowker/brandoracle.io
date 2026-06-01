import { redirect } from "next/navigation";

import { auth } from "@/auth";
import { SignOutButton } from "@/components/dashboard/sign-out-button";
import { SidebarNav } from "@/components/dashboard/sidebar-nav";

export default async function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  const initials =
    session.user.name
      ?.split(" ")
      .map((segment) => segment[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() || "BO";

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto grid min-h-screen max-w-7xl lg:grid-cols-[260px_minmax(0,1fr)]">
        <aside className="border-r border-slate-800 px-6 py-8">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
            <div className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-300/70">
              Brand Oracle
            </div>
            <p className="mt-3 text-sm leading-6 text-slate-300">
              Protected shell for brand review workflows.
            </p>
          </div>
          <div className="mt-8">
            <SidebarNav />
          </div>
        </aside>

        <div className="flex min-h-screen flex-col">
          <header className="flex items-center justify-between border-b border-slate-800 px-6 py-5">
            <div>
              <div className="text-sm font-medium text-white">Dashboard</div>
              <div className="text-sm text-slate-400">{session.user.email}</div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-cyan-400/20 bg-cyan-400/10 text-sm font-semibold text-cyan-100">
                {initials}
              </div>
              <SignOutButton />
            </div>
          </header>
          <main className="flex-1 px-6 py-8">{children}</main>
        </div>
      </div>
    </div>
  );
}
