import Link from "next/link";
import { metiers } from "@/lib/metiers";
import { LogoMark } from "@/components/Logo";

const links = [
  { label: "Fonctionnalités", href: "/#fonctionnalites" },
  { label: "Tarif", href: "/#tarifs" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
  { label: "Mentions légales", href: "/mentions-legales" },
  { label: "Conditions d'abonnement", href: "https://app.auressia.fr/conditions-abonnement" },
  { label: "Confidentialité", href: "https://app.auressia.fr/confidentialite" },
  { label: "Se connecter", href: "https://app.auressia.fr/app" },
];

export function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-white px-4 py-12 text-zinc-900">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-xs">
            <span className="flex items-center gap-2 text-xl font-bold tracking-tight"><LogoMark className="h-7 w-7" />Auressia</span>
            <p className="mt-2 text-sm text-zinc-600">
              Vos devis relancés automatiquement, à votre nom. Pour les artisans, freelances et petites entreprises.
            </p>
          </div>
          <nav className="flex flex-wrap gap-x-6 gap-y-2">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="text-sm text-zinc-600 transition-colors hover:text-zinc-900">
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm">
          <span className="text-zinc-500">Par métier :</span>
          {metiers.map((m) => (
            <Link key={m.slug} href={`/relance-devis/${m.slug}`} className="text-zinc-600 transition-colors hover:text-zinc-900">
              {m.nom.charAt(0).toUpperCase() + m.nom.slice(1)}
            </Link>
          ))}
        </div>
        <div className="mt-8 flex flex-col gap-2 border-t border-zinc-200 pt-8 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Auressia. Tous droits réservés.</p>
          <p>Fait à Nice, France</p>
        </div>
      </div>
    </footer>
  );
}
