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
      <nav className="flex items-center gap-1 rounded-full border border-white/10 bg-zinc-900/90 px-3 py-2 text-white shadow-lg">
        <Link href="/" className="mr-3 flex items-center gap-2 px-2">
          <Image src="/vert/logo-light.png" alt="Auressia" width={26} height={26} priority />
          <span className="text-lg font-bold tracking-tight">auressia</span>
        </Link>
        <div className="hidden items-center gap-0.5 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full px-3 py-1.5 text-sm text-zinc-400 transition-colors hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </div>
        <Link
          href="/#inscription"
          className="ml-3 rounded-full bg-green-400 px-4 py-2 text-sm font-semibold text-black transition-colors hover:bg-green-300"
        >
          Place fondateur →
        </Link>
      </nav>
    </header>
  );
}
