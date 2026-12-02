"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";

export function WaitlistForm({ id, align = "center" }: { id?: string; align?: "center" | "left" }) {
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setStatus("sending");
    const res = await fetch("/api/waitlist", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: form.get("email"),
        activity: form.get("activity"),
        quotesPerMonth: form.get("quotesPerMonth") || undefined,
      }),
    }).catch(() => null);
    setStatus(res?.ok ? "done" : "error");
  }

  if (status === "done") {
    return (
      <div className="mx-auto flex max-w-md items-center gap-3 rounded-2xl border border-violet-600/30 bg-violet-600/10 px-6 py-5 text-left text-neutral-900">
        <Check className="h-5 w-5 shrink-0 text-violet-600" />
        <p>C&apos;est noté. Vous êtes inscrit, et vous serez prévenu dès l&apos;ouverture. Si vous faites partie des 50 premiers, l&apos;Offre Fondateurs vous est réservée.</p>
      </div>
    );
  }

  const input =
    "h-12 w-full rounded-xl border border-neutral-200 bg-neutral-100 px-4 text-base text-neutral-900 placeholder:text-neutral-400 outline-none focus:border-violet-600";

  return (
    <form id={id} onSubmit={onSubmit} className={`mx-auto flex w-full max-w-md flex-col gap-3 ${align === "left" ? "lg:mx-0" : ""}`}>
      <input name="email" type="email" required placeholder="Votre email" className={input} />
      <input name="activity" required minLength={2} placeholder="Votre métier (plombier, nettoyage...)" className={input} />
      <select name="quotesPerMonth" defaultValue="" className={`${input} [&>option]:text-white`}>
        <option value="">Devis envoyés par mois (facultatif)</option>
        <option value="moins de 10">Moins de 10</option>
        <option value="10 à 30">10 à 30</option>
        <option value="30 à 100">30 à 100</option>
        <option value="plus de 100">Plus de 100</option>
      </select>
      <button
        type="submit"
        disabled={status === "sending"}
        className="flex h-14 items-center justify-between rounded-xl bg-[#1d1d1f] px-5 text-base font-semibold text-white shadow-[0_10px_30px_-10px_rgba(0,0,0,0.5)] transition hover:-translate-y-0.5 hover:bg-black disabled:opacity-60"
      >
        {status === "sending" ? "Envoi..." : "Réserver ma place fondateur"}
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-600">
          <ArrowRight className="h-4 w-4" />
        </span>
      </button>
      {status === "error" && (
        <p className="text-center text-sm text-red-500">Un problème est survenu. Réessayez dans un instant.</p>
      )}
      <div className={`flex flex-wrap justify-center gap-x-5 ${align === "left" ? "lg:justify-start" : ""} gap-y-1 text-xs text-neutral-600`}>
        <span className="flex items-center gap-1"><Check className="h-3 w-3 text-violet-600" />30 jours gratuits</span>
        <span className="flex items-center gap-1"><Check className="h-3 w-3 text-violet-600" />Sans carte bancaire</span>
        <span className="flex items-center gap-1"><Check className="h-3 w-3 text-violet-600" />Aucun spam</span>
      </div>
    </form>
  );
}
