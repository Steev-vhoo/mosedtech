"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChatIcon, FileCheckIcon, HomeIcon, UserIcon } from "./Icons";

const tabs = [
  { href: "/", label: "Home", Icon: HomeIcon },
  { href: "/cv-review", label: "My CV", Icon: FileCheckIcon },
  { href: "/interview", label: "Interview", Icon: ChatIcon },
  { href: "/dashboard", label: "Account", Icon: UserIcon },
];

export function BottomNav() {
  const path = usePathname();
  return (
    <nav aria-label="Main" className="no-print md:hidden fixed bottom-0 inset-x-0 grid grid-cols-4 border-t border-line bg-white">
      {tabs.map(({ href, label, Icon }) => {
        const active = href === "/" ? path === "/" : path.startsWith(href) || (href === "/cv-review" && path.startsWith("/cv-builder"));
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={`flex flex-col items-center gap-0.5 py-2.5 text-[11px] border-t-[3px] ${
              active ? "border-brand-deep text-ink font-semibold" : "border-transparent text-muted"
            }`}
          >
            <Icon className="size-[22px]" />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
