import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SignupCta } from "@/components/relance/SignupCta";
import { INCLUS, PRIX } from "@/lib/offre";
import { Reveal, ScrollProgress, StickyCta, PhoneMockup, Timeline, DevisScene, Marquee, QuestionButton } from "@/components/relance/Motion";
import { metiers, getMetier } from "@/lib/metiers";
import { Check, ShieldCheck } from "lucide-react";

const BASE_URL = process.env.NEXT_PUBLIC_APP_URL ?? "https://www.auressia.fr";

export const dynamicParams = false;

export function generateStaticParams() {
  return metiers.map((m) => ({ metier: m.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ metier: string }> }): Promise<Metadata> {
  const m = getMetier((await params).metier);
  if (!m) return {};
  const title = `Relance de devis pour ${m.nom} : automatique et à votre nom`;
  return {
    title: { absolute: `${title} | Auressia` },
    description: `${m.intro} ${PRIX} par mois, sans engagement.`,
    alternates: { canonical: `${BASE_URL}/relance-devis/${m.slug}` },
    openGraph: { title, url: `${BASE_URL}/relance-devis/${m.slug}` },
  };
}

const steps = [
  { t: "Vous envoyez votre devis", d: "Depuis Auressia, ou avec votre logiciel comme d'habitude." },
  { t: "Il est suivi", d: "Le client, l'objet, le montant : une minute suffit." },
  { t: "Le client est relancé", d: "À J+3, J+7 et J+14, à votre nom. Vous marquez signé, tout s'arrête." },
];

export default async function MetierPage({ params }: { params: Promise<{ metier: string }> }) {
  const m = getMetier((await params).metier);
  if (!m) notFound();

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Accueil", item: BASE_URL },
          { "@type": "ListItem", position: 2, name: `Relance de devis pour ${m.nom}`, item: `${BASE_URL}/relance-devis/${m.slug}` },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: m.faqs.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <ScrollProgress />
      <Navbar />
      <main className="overflow-x-clip bg-white font-sans text-zinc-900 [&_h1]:font-sans [&_h2]:font-sans [&_h3]:font-sans [&_h1]:tracking-[-0.045em] [&_h2]:tracking-[-0.04em]">
        {/* HERO */}
        <section className="relative px-4 pt-36 pb-20">
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(74,222,128,0.14),transparent_60%)]" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-12 text-center lg:grid-cols-[1.15fr_0.85fr] lg:text-left">
            <div>
            <nav className="mb-6 text-sm text-zinc-500">
              <Link href="/" className="hover:text-zinc-900">Accueil</Link> <span className="mx-1">/</span> Relance de devis pour {m.nom}
            </nav>
            <h1 className="text-5xl font-bold leading-[1.04] sm:text-6xl xl:text-7xl">
              Relance de devis pour {m.nom}.{" "}
              <span className="block text-green-700">{m.titre}</span>
            </h1>
            <Reveal delay={0.1}><p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-zinc-600 lg:mx-0">{m.intro}</p></Reveal>
            <Reveal delay={0.2} className="mt-10">
              <SignupCta align="left" />
            </Reveal>
            </div>
            <PhoneMockup
              notifs={[
                { key: "devis", time: "il y a 5 j", title: "Devis ajouté", sub: `${m.exemple.client} · ${m.exemple.objet}. Relances programmées.`, accent: false },
                { key: "relance", time: "il y a 2 j", title: "2e relance envoyée", sub: `À ${m.exemple.client}, à votre nom, par email.`, accent: false },
                { key: "reponse", time: "maintenant", title: `${m.exemple.client} répond`, sub: "« Ok pour le devis, on en parle ? »", accent: true },
              ]}
            />
          </div>
        </section>

        {/* DOULEURS */}
        <section className="px-4 py-16">
          <Reveal className="mx-auto max-w-5xl">
            <h2 className="text-center text-4xl font-bold sm:text-5xl">
              Pourquoi relancer vos devis ? <br />
              <span className="text-zinc-500">Parce qu&apos;un silence n&apos;est pas un non.</span>
            </h2>
            <div className="mt-12 grid gap-4 md:grid-cols-3">
              {m.douleurs.map((x, i) => (
                <Reveal key={x.t} delay={i * 0.1}><div className="h-full rounded-2xl border border-zinc-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-green-600/40 hover:bg-[radial-gradient(circle_at_top_left,rgba(74,222,128,0.10),transparent_60%)]">
                  <span className="text-sm font-semibold text-green-700">0{i + 1}</span>
                  <h3 className="mt-3 text-lg font-semibold">{x.t}</h3>
                  <p className="mt-2 text-sm text-zinc-600">{x.d}</p>
                </div></Reveal>
              ))}
            </div>
          </Reveal>
        </section>

        {/* EXEMPLE */}
        <section className="px-4 py-16">
          <Reveal className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-2">
            <div>
              <p className="text-sm font-semibold text-green-700">Exemple de relance</p>
              <h2 className="mt-3 text-4xl font-bold">Un message simple, <br /><span className="text-zinc-500">à votre nom.</span></h2>
              <p className="mt-4 text-zinc-600">
                Vous partez de modèles prêts à l&apos;emploi, et vous les adaptez avec vos mots. Le client vous répond directement : vos coordonnées sont dans le message.
              </p>
            </div>
            <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-xl shadow-zinc-900/5">
              <div className="flex items-center justify-between text-xs text-zinc-500">
                <span>À : {m.exemple.client}</span>
                <span className="rounded-full bg-green-100 px-2.5 py-1 font-semibold text-green-800">Relance J+3</span>
              </div>
              <p className="mt-3 text-sm font-semibold">Objet : {m.exemple.objet}</p>
              <p className="mt-4 rounded-2xl bg-zinc-50 p-4 text-sm leading-relaxed text-zinc-700">{m.exemple.message}</p>
              <p className="mt-3 text-right text-xs text-zinc-500">Exemple d&apos;illustration</p>
            </div>
          </Reveal>
        </section>

        {/* ETAPES */}
        <section className="px-4 py-16">
          <Reveal className="mx-auto max-w-5xl">
            <h2 className="text-center text-4xl font-bold sm:text-5xl">3 étapes. C&apos;est tout.</h2>
            <div className="mt-14"><Timeline steps={steps.map((x) => ({ title: x.t, text: x.d, tag: "" }))} /></div>
            <DevisScene />
          </Reveal>
        </section>

        {/* OFFRE */}
        <section className="px-4 py-16">
          <Reveal className="mx-auto max-w-4xl rounded-[2rem] border border-green-600/40 bg-[radial-gradient(ellipse_at_top,rgba(34,197,94,0.14),transparent_65%)] p-8 sm:p-12">
            <h2 className="text-center text-4xl font-bold">{PRIX} par mois. <br /><span className="text-zinc-500">Une seule offre, tout est dedans.</span></h2>
            <ul className="mx-auto mt-8 grid max-w-2xl gap-3 sm:grid-cols-2">
              {INCLUS.map((f) => (
                <li key={f} className="flex gap-2 text-sm text-zinc-800"><Check className="h-4 w-4 shrink-0 text-green-700" />{f}</li>
              ))}
            </ul>
            <p className="mx-auto mt-6 flex max-w-2xl items-center gap-3 text-sm text-zinc-700">
              <ShieldCheck className="h-5 w-5 shrink-0 text-green-700" />
              Premier paiement remboursé si vous le demandez dans les 30 jours.
            </p>
            <div className="mt-8"><SignupCta /></div>
          </Reveal>
        </section>

        {/* FAQ */}
        <section className="px-4 py-16">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-center text-3xl font-bold">Questions des {m.nom}</h2>
            <div className="mt-8 space-y-3">
              {m.faqs.map(({ q, a }) => (
                <details key={q} className="rounded-2xl border border-zinc-200 bg-white p-5">
                  <summary className="cursor-pointer list-none font-semibold">{q}</summary>
                  <p className="mt-3 text-zinc-600">{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* AUTRES METIERS */}
        <section className="px-4 pb-24 pt-8">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="text-2xl font-bold">Auressia pour les autres métiers</h2>
            <div className="mt-6"><Marquee items={metiers.map((x) => x.nom.charAt(0).toUpperCase() + x.nom.slice(1))} /></div>
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              {metiers.filter((x) => x.slug !== m.slug).map((x) => (
                <Link key={x.slug} href={`/relance-devis/${x.slug}`} className="rounded-full border border-zinc-200 bg-zinc-100 px-4 py-2 text-sm text-zinc-700 transition hover:border-green-600 hover:text-zinc-900">
                  Relance de devis {x.slug === "nettoyage" ? "nettoyage" : x.singulier}
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <StickyCta />
      <QuestionButton />
      <Footer />
    </>
  );
}
