import { ArrowRight, Check } from "lucide-react";
import { INSCRIPTION_URL, PRIX } from "@/lib/offre";

export const boutonVert =
  "inline-flex h-14 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-green-600 to-green-700 px-8 text-base font-semibold text-white shadow-[0_14px_34px_-14px_rgba(22,163,74,0.8)] transition hover:-translate-y-0.5 hover:from-green-700 hover:to-green-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-700";

export function SignupCta({ align = "center", label = `Commencer · ${PRIX} par mois` }: { align?: "center" | "left"; label?: string }) {
  const bord = align === "left" ? "items-center lg:items-start" : "items-center";
  return (
    <div className={`flex flex-col gap-4 ${bord}`}>
      <a href={INSCRIPTION_URL} className={`${boutonVert} w-full max-w-sm sm:w-auto`}>
        {label} <ArrowRight className="h-4 w-4" />
      </a>
      <ul className={`flex flex-wrap justify-center gap-x-5 gap-y-1 text-sm text-zinc-600 ${align === "left" ? "lg:justify-start" : ""}`}>
        {["Sans engagement", "SMS inclus", "Remboursé sous 30 jours sur demande"].map((t) => (
          <li key={t} className="flex items-center gap-1.5"><Check className="h-4 w-4 text-green-700" />{t}</li>
        ))}
      </ul>
    </div>
  );
}
