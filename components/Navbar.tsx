"use client";

import Link from "next/link";
import Image from "next/image";

const links = [
  { label: "Fonctionnalités", href: "/#fonctionnalites" },
  { label: "Tarifs", href: "/#tarifs" },
  { label: "FAQ", href: "/#faq" },
  { label: "Blog", href: "/blog" },
];

export function Navbar() {
  return (
    <header className="fixed top-4 left-0 right-0 z-50 flex justify-center px-4">
      <nav className="flex items-center gap-1 rounded-full border border-neutral-200 bg-white/95 px-3 py-2 text-[#1d1d1f] shadow-sm">
        <Link href="/" className="mr-3 flex items-center gap-2 px-2">
          <Image src="/logo-icon.png" alt="Auressia" width={26} height={26} priority />
          <span className="text-lg font-bold tracking-tight">auressia</span>
        </Link>
        <div className="hidden items-center gap-0.5 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full px-3 py-1.5 text-sm text-neutral-600 transition-colors hover:text-neutral-900"
            >
              {link.label}
            </Link>
          ))}
        </div>
        <Link
          href="/#inscription"
          className="ml-3 rounded-full bg-[#1d1d1f] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-black"
        >
          Place fondateur →
        </Link>
      </nav>
    </header>
  );
}
