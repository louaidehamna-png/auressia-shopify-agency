import Link from "next/link";
import { LogoMark } from "@/components/Logo";
import { CONNEXION_URL, INSCRIPTION_URL } from "@/lib/offre";

const links = [
  { label: "Fonctionnalités", href: "/#fonctionnalites" },
  { label: "Tarif", href: "/#tarifs" },
  { label: "FAQ", href: "/#faq" },
  { label: "Blog", href: "/blog" },
];

export function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-zinc-200/70 bg-white/85 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 text-zinc-900">
        <Link href="/" className="flex items-center gap-2.5">
          <LogoMark />
          <span className="text-xl font-bold tracking-tight">Auressia</span>
        </Link>
        <div className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="rounded-full px-3 py-2 text-sm text-zinc-600 transition-colors hover:text-zinc-900">{l.label}</Link>
          ))}
        </div>
        <div className="flex items-center gap-1.5">
          <a href={CONNEXION_URL} className="hidden whitespace-nowrap rounded-full px-3 py-2.5 text-sm font-medium text-zinc-700 transition-colors hover:text-zinc-900 min-[400px]:block">Se connecter</a>
          <a href={INSCRIPTION_URL} className="whitespace-nowrap rounded-full bg-zinc-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-zinc-700">Essai gratuit</a>
        </div>
      </nav>
    </header>
  );
}
