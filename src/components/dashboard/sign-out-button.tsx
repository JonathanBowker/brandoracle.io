import { signOut } from "@/auth";

export function SignOutButton() {
  async function handleSignOut() {
    "use server";
    await signOut({ redirectTo: "/login" });
  }

  return (
    <form action={handleSignOut}>
      <button
        className="rounded-lg border border-slate-700 px-3 py-2 text-sm text-slate-200 transition hover:border-slate-500 hover:text-white"
        type="submit"
      >
        Sign out
      </button>
    </form>
  );
}
