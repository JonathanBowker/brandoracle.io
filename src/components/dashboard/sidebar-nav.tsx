import Link from "next/link";

const links = [
  { href: "/dashboard/overview", label: "Overview" },
  { href: "/dashboard/entities", label: "Entities" },
  { href: "/dashboard/reports", label: "Reports" },
  { href: "/dashboard/settings", label: "Settings" },
];

export function SidebarNav() {
  return (
    <nav className="flex flex-col gap-2">
      {links.map((link) => (
        <Link
          className="rounded-lg px-3 py-2 text-sm text-slate-300 transition hover:bg-slate-800 hover:text-white"
          href={link.href}
          key={link.href}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}
