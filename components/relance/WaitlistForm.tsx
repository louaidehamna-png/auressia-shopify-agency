"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";

export function WaitlistForm({ id, align = "center", defaultActivity }: { id?: string; align?: "center" | "left"; defaultActivity?: string }) {
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [volume, setVolume] = useState("");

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
      <div className="mx-auto flex max-w-md items-center gap-3 rounded-2xl border border-green-400/30 bg-green-400/10 px-6 py-5 text-left text-white">
        <Check className="h-5 w-5 shrink-0 text-green-400" />
        <p>C&apos;est noté. Vous êtes inscrit, et vous serez prévenu dès l&apos;ouverture. Si vous faites partie des 50 premiers, l&apos;Offre Fondateurs vous est réservée.</p>
      </div>
    );
  }

  const input =
    "h-12 w-full rounded-xl border border-white/10 bg-white/5 px-4 text-base text-white placeholder:text-zinc-500 outline-none focus:border-green-400";

  return (
    <form id={id} onSubmit={onSubmit} className={`mx-auto flex w-full max-w-md flex-col gap-3 ${align === "left" ? "lg:mx-0" : ""}`}>
      <input name="email" type="email" required placeholder="Votre email" className={input} />
      <input name="activity" defaultValue={defaultActivity} required minLength={2} placeholder="Votre métier (plombier, nettoyage...)" className={input} />
      <div className="text-left">
        <p className="mb-2 text-sm text-zinc-400">Devis envoyés par mois <span className="text-zinc-500">(facultatif)</span></p>
        <input type="hidden" name="quotesPerMonth" value={volume} />
        <div className="grid grid-cols-4 gap-2">
          {[
            { v: "moins de 10", l: "< 10" },
            { v: "10 à 30", l: "10-30" },
            { v: "30 à 100", l: "30-100" },
            { v: "plus de 100", l: "100+" },
          ].map((o) => (
            <button
              key={o.v}
              type="button"
              onClick={() => setVolume(volume === o.v ? "" : o.v)}
              className={`h-11 rounded-xl border text-sm font-semibold transition ${
                volume === o.v
                  ? "border-green-400 bg-green-400/15 text-green-300 shadow-[0_0_16px_rgba(74,222,128,0.25)]"
                  : "border-white/15 bg-white/5 text-zinc-300 hover:border-white/30"
              }`}
            >
              {o.l}
            </button>
          ))}
        </div>
      </div>
      <button
        type="submit"
        disabled={status === "sending"}
        className="flex h-14 items-center justify-between rounded-xl bg-green-400 px-5 text-base font-semibold text-black shadow-[0_10px_30px_-10px_rgba(74,222,128,0.6)] transition hover:-translate-y-0.5 hover:bg-green-300 disabled:opacity-60"
      >
        {status === "sending" ? "Envoi..." : "Réserver ma place fondateur"}
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-black/15">
          <ArrowRight className="h-4 w-4" />
        </span>
      </button>
      {status === "error" && (
        <p className="text-center text-sm text-red-400">Un problème est survenu. Réessayez dans un instant.</p>
      )}
      <div className={`flex flex-wrap justify-center gap-x-5 ${align === "left" ? "lg:justify-start" : ""} gap-y-1 text-xs text-zinc-400`}>
        <span className="flex items-center gap-1"><Check className="h-3 w-3 text-green-400" />30 jours gratuits</span>
        <span className="flex items-center gap-1"><Check className="h-3 w-3 text-green-400" />Sans carte bancaire</span>
        <span className="flex items-center gap-1"><Check className="h-3 w-3 text-green-400" />Aucun spam</span>
      </div>
    </form>
  );
}
