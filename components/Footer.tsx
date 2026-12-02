import Link from "next/link";

const links = [
  { label: "Fonctionnalités", href: "/#fonctionnalites" },
  { label: "Tarifs", href: "/#tarifs" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
  { label: "Mentions légales", href: "/mentions-legales" },
  { label: "CGV", href: "/cgv" },
];

export function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-white px-4 py-12 text-[#1d1d1f]">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-xs">
            <span className="text-xl font-bold tracking-tight">auressia</span>
            <p className="mt-2 text-sm text-neutral-500">
              Vos devis relancés automatiquement, à votre nom. Pour les artisans, freelances et petites entreprises.
            </p>
          </div>
          <nav className="flex flex-wrap gap-x-6 gap-y-2">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="text-sm text-neutral-500 transition-colors hover:text-neutral-900">
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="mt-8 flex flex-col gap-2 border-t border-neutral-100 pt-8 text-xs text-neutral-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Auressia. Tous droits réservés.</p>
          <p>Fait à Nice, France</p>
        </div>
      </div>
    </footer>
  );
}
