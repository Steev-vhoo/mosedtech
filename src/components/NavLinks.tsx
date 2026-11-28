"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/cv-review", label: "CV Review" },
  { href: "/cv-builder", label: "CV Builder" },
  { href: "/interview", label: "Mock Interview" },
];

export function NavLinks() {
  const path = usePathname();
  return (
    <nav aria-label="Main" className="hidden md:flex items-center gap-1 text-sm font-medium">
      {links.map((l) => {
        const active = path.startsWith(l.href);
        return (
          <Link
            key={l.href}
            href={l.href}
            aria-current={active ? "page" : undefined}
            className={`px-3 py-2 rounded-lg border-b-[3px] ${active ? "border-brand-deep font-semibold" : "border-transparent hover:bg-peach"}`}
          >
            {l.label}
          </Link>
        );
      })}
      <Link href="/dashboard" className="ml-3 bg-ink text-white font-semibold px-4 min-h-11 rounded-xl flex items-center hover:bg-black">
        My dashboard
      </Link>
    </nav>
  );
}
