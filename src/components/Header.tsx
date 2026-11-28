import Image from "next/image";
import Link from "next/link";
import { NavLinks } from "./NavLinks";

export function Header() {
  return (
    <header className="no-print border-b border-line bg-white sticky top-0 z-20">
      <div className="max-w-6xl mx-auto px-4 md:px-8 py-2 md:py-3 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2 min-h-11">
          <Image src="/mos-logo.png" alt="MOS Edtech logo" width={44} height={44} priority />
          <span className="flex flex-col leading-tight">
            <span className="font-bold md:text-lg">MOS EDTECH</span>
            <span className="text-xs text-muted">Careers</span>
          </span>
        </Link>
        <NavLinks />
      </div>
    </header>
  );
}
