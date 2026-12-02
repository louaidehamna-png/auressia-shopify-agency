import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WaitlistForm } from "@/components/relance/WaitlistForm";
import { Reveal, PhoneMockup, HeroTitle, Marquee, Timeline, StickyCta, ScrollStory, DashboardMock, QuestionButton, ScrollProgress, DevisScene } from "@/components/relance/Motion";
import { Mail, BellRing, CircleStop, PhoneCall, Check, X } from "lucide-react";

const BASE_URL = process.env.NEXT_PUBLIC_APP_URL ?? "https://www.auressia.fr";

export const metadata: Metadata = {
  title: { absolute: "Auressia : vos devis relancés automatiquement" },
  description:
    "Vous envoyez des devis et n'avez pas le temps de relancer ? Auressia Relance relance vos clients à votre place, à votre nom, jusqu'à ce qu'ils répondent.",
  alternates: { canonical: BASE_URL },
};

const features = [
  { icon: Mail, tag: "AJOUT", title: "Un devis ajouté en 30 secondes", text: "Transférez l'email du devis, déposez le PDF ou tapez simplement le nom, l'email et le montant." },
  { icon: BellRing, tag: "RELANCES", title: "Les relances partent toutes seules", text: "À J+3, J+7 et J+14, ou au rythme que vous choisissez. À votre nom, avec votre ton." },
  { icon: CircleStop, tag: "ARRÊT AUTO", title: "Jamais de relance gênante", text: "Tout s'arrête dès que le client répond, ou quand vous cliquez sur « signé » ou « perdu »." },
  { icon: PhoneCall, tag: "PRIORITÉS", title: "Vous savez qui appeler", text: "Un tableau clair de vos devis en attente, et une alerte quand un gros devis mérite un coup de fil." },
];

const steps = [
  { title: "Vous envoyez votre devis", text: "Comme d'habitude, avec votre logiciel ou votre modèle Word. Rien ne change.", tag: "Aucun changement d'outil" },
  { title: "Vous l'ajoutez en 30 secondes", text: "Un transfert d'email ou un PDF déposé. L'outil lit le nom, l'email et le montant.", tag: "Email · PDF · saisie rapide" },
  { title: "Le client est relancé", text: "Jusqu'à ce qu'il réponde. Vous, vous êtes sur le terrain.", tag: "J+3 · J+7 · J+14" },
];

const faqs = [
  { q: "Est-ce que le client sait que c'est automatique ?", a: "Les relances partent à votre nom, avec le texte que vous validez. Elles sont écrites comme un vrai message, pas comme une publicité." },
  { q: "Je dois changer de logiciel de devis ?", a: "Non. Vous gardez votre outil actuel. Auressia Relance s'occupe seulement de ce qui se passe après l'envoi." },
  { q: "Et si le client a déjà répondu ?", a: "Les relances s'arrêtent dès qu'il répond, ou dès que vous marquez le devis comme signé ou perdu." },
  { q: "C'est disponible quand ?", a: "L'outil est en construction. Les inscrits sont prévenus en premier. Les 50 premiers bénéficient de l'Offre Fondateurs." },
  { q: "Que se passe-t-il après les 12 mois à 29 € ?", a: "L'abonnement passe au prix normal de 39 € par mois. Vous êtes prévenu à l'avance et vous pouvez arrêter quand vous voulez, sans engagement." },
  { q: "Comment marche le remboursement ?", a: "Pendant les 30 jours qui suivent votre premier paiement, vous pouvez demander à être remboursé, sans avoir à vous justifier." },
];

export default function HomePage() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main className="overflow-x-clip bg-white font-sans text-[#1d1d1f] [&_h1]:font-sans [&_h2]:font-sans [&_h3]:font-sans [&_h1]:tracking-[-0.045em] [&_h2]:tracking-[-0.04em] [&_h3]:tracking-[-0.02em]">
        {/* HERO */}
        <section className="relative overflow-hidden px-4 pt-32 pb-20">
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(124,58,237,0.12),transparent_60%)]" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-12 text-center lg:grid-cols-[1.15fr_0.85fr] lg:text-left">
            <div>
            <Reveal><a href="#offre" className="mb-6 inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-neutral-100 px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-neutral-600 transition hover:border-violet-400 hover:text-violet-700">
              <span className="h-1.5 w-1.5 rounded-full bg-violet-600" /> Offre Fondateurs · 50 places →
            </a></Reveal>
            <HeroTitle />
            <Reveal delay={0.2}><p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-neutral-600 lg:mx-0">
              Un devis sans réponse n&apos;est pas forcément un non. Souvent, le client a juste oublié.
              Auressia Relance le relance <strong className="text-neutral-900">automatiquement, à votre nom</strong>, pendant que vous travaillez.
            </p></Reveal>
            <Reveal delay={0.3} className="mt-10">
              <WaitlistForm id="inscription" align="left" />
            </Reveal>
            </div>
            <PhoneMockup />
          </div>
        </section>

        

        {/* OFFRE FONDATEURS */}
        <section id="offre" className="scroll-mt-24 px-4 py-20">
          <Reveal><div className="relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] border border-violet-600/40 bg-[radial-gradient(ellipse_at_top,rgba(124,58,237,0.18),transparent_65%)] p-8 sm:p-12">
            <p className="text-center font-mono text-xs uppercase tracking-widest text-violet-600">🔥 Offre Fondateurs · réservée aux 50 premiers inscrits</p>
            <h2 className="mt-4 text-center text-4xl font-bold sm:text-6xl">
              Tout ce qu&apos;il faut pour
              <br />
              <span className="text-[#86868b]">ne plus perdre un devis.</span>
            </h2>
            <div className="mx-auto mt-10 grid max-w-4xl gap-3 sm:grid-cols-2">
              {[
                { t: "29 €/mois pendant 12 mois", d: "Au lieu de 39 €. Ensuite, prix normal, sans engagement." },
                { t: "30 jours d'essai gratuit", d: "Sans carte bancaire. Vous testez sur vos vrais devis." },
                { t: "On relance aussi vos vieux devis", d: "Vos devis restés sans réponse des 3 derniers mois sont relancés dès le premier jour." },
                { t: "Installation faite pour vous", d: "15 minutes en visio : vos messages de relance écrits et réglés pour votre métier." },
              ].map((x, i) => (
                <Reveal key={x.t} delay={i * 0.08}><div className="flex h-full gap-4 rounded-2xl border border-neutral-200 bg-white p-5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-violet-600 text-sm font-bold text-white">✓</span>
                  <div>
                    <h3 className="font-semibold">{x.t}</h3>
                    <p className="mt-1 text-sm text-neutral-600">{x.d}</p>
                  </div>
                </div></Reveal>
              ))}
            </div>
            <div className="mx-auto mt-4 flex max-w-4xl items-center gap-4 rounded-2xl border border-emerald-500/30 bg-emerald-400/10 p-5">
              <span className="text-2xl">🛡️</span>
              <p className="text-sm text-neutral-700"><strong className="text-neutral-900">Satisfait ou remboursé.</strong> Pendant 30 jours après votre premier paiement, vous pouvez être remboursé sans avoir à vous justifier.</p>
            </div>
            <div className="mt-10"><WaitlistForm /></div>
          </div></Reveal>
        </section>

        {/* COMPATIBLE */}
        <section className="border-y border-neutral-100 px-4 py-6">
          <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-x-8 gap-y-3 font-mono text-[11px] uppercase tracking-widest text-neutral-400">
            <span className="text-neutral-600">Fonctionne avec vos outils actuels</span>
            <span>Gmail</span><span>Outlook</span><span>PDF</span><span>Word</span><span>Tout logiciel de devis</span><span>RGPD</span>
          </div>
        </section>

        <ScrollStory />

        {/* FEATURES */}
        <section id="fonctionnalites" className="scroll-mt-24 px-4 py-20">
          <Reveal><div className="mx-auto max-w-5xl">
            <p className="text-center font-mono text-xs uppercase tracking-widest text-violet-600">Fonctionnalités</p>
            <h2 className="mt-3 text-center text-4xl font-bold sm:text-6xl">Tout pour relancer.<br /><span className="text-[#86868b]">Rien à apprendre.</span></h2>
            <div className="mt-12 grid gap-4 sm:grid-cols-2">
              {features.map(({ icon: Icon, tag, title, text }, i) => (
                <Reveal key={title} delay={i * 0.08}><div className="h-full rounded-2xl border border-neutral-200 bg-neutral-50 p-6 transition duration-300 hover:-translate-y-1 hover:border-violet-600/40 hover:bg-[radial-gradient(circle_at_top_left,rgba(124,58,237,0.10),transparent_60%)]">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-neutral-400">0{i + 1}</span>
                    <span className="font-mono text-[10px] tracking-widest text-violet-600">{tag}</span>
                  </div>
                  <span className="mt-6 flex h-12 w-12 items-center justify-center rounded-xl border border-violet-600/30 bg-violet-600/10"><Icon className="h-6 w-6 text-violet-600" /></span>
                  <h3 className="mt-4 text-xl font-semibold">{title}</h3>
                  <p className="mt-2 text-neutral-600">{text}</p>
                </div></Reveal>
              ))}
            </div>
            <Reveal className="mt-4">
              <div className="grid items-center gap-8 rounded-3xl border border-neutral-200 bg-gradient-to-br from-white/[0.05] to-transparent p-8 md:grid-cols-2">
                <div>
                  <p className="font-mono text-[10px] tracking-widest text-violet-600">TABLEAU DE BORD</p>
                  <h3 className="mt-3 text-3xl font-semibold">Tous vos devis, d&apos;un coup d&apos;œil.</h3>
                  <p className="mt-3 text-neutral-600">Signés, en cours de relance, à appeler. Vous savez exactement où agir, sans tableur.</p>
                </div>
                <DashboardMock />
              </div>
            </Reveal>
          </div></Reveal>
        </section>

        {/* STEPS */}
        <section className="px-4 py-20">
          <Reveal><div className="mx-auto max-w-5xl">
            <p className="text-center font-mono text-xs uppercase tracking-widest text-violet-600">Fonctionnement</p>
            <h2 className="mt-3 text-center text-4xl font-bold sm:text-6xl">3 étapes. C&apos;est tout.</h2>
            <p className="mt-3 text-center text-neutral-600">Du devis envoyé au devis signé, sans formation.</p>
            <div className="mt-14"><Timeline steps={steps} /></div>
            <DevisScene />
          </div></Reveal>
        </section>

        {/* POUR QUI */}
        <section className="px-4 py-16">
          <Reveal><div className="mx-auto max-w-6xl text-center">
            <h2 className="text-3xl font-bold sm:text-4xl">Pour tous ceux qui envoient des devis</h2>
            <div className="mt-10">
              <Marquee items={["Freelances", "Plombiers", "Électriciens", "Nettoyage", "Chauffagistes", "Déménageurs", "Peintres", "Paysagistes", "Menuisiers", "Agences", "Carreleurs", "Consultants", "Couvreurs", "Traiteurs", "Maçons", "Indépendants"]} />
            </div>
          </div></Reveal>
        </section>


        {/* BIENTOT AVIS */}
        <section className="px-4 py-20">
          <Reveal><div className="mx-auto max-w-5xl">
            <p className="text-center font-mono text-xs uppercase tracking-widest text-violet-600">Bientôt dans la version Pro</p>
            <h2 className="mt-3 text-center text-4xl font-bold sm:text-6xl">Le chantier est fini.<br /><span className="text-[#86868b]">L&apos;avis Google arrive.</span></h2>
            <p className="mx-auto mt-4 max-w-xl text-center text-neutral-600">Après la prestation, l&apos;outil demande un avis à votre client au bon moment. Plus d&apos;avis, plus de nouveaux clients qui vous trouvent.</p>
            <div className="mt-12 grid gap-4 md:grid-cols-3">
              {[
                { t: "Vous marquez « terminé »", d: "Un clic quand le chantier ou la prestation est fini." },
                { t: "Le client reçoit un message", d: "Un remerciement à votre nom, avec le lien direct vers votre fiche Google." },
                { t: "Les avis s'accumulent", d: "Sans y penser, et sans relancer vous-même chaque client." },
              ].map((x, i) => (
                <Reveal key={x.t} delay={i * 0.1}><div className="h-full rounded-2xl border border-neutral-200 bg-neutral-50 p-6">
                  <p className="font-mono text-[10px] tracking-widest text-violet-600">ÉTAPE {i + 1}</p>
                  <h3 className="mt-3 text-lg font-semibold">{x.t}</h3>
                  <p className="mt-2 text-sm text-neutral-600">{x.d}</p>
                </div></Reveal>
              ))}
            </div>
          </div></Reveal>
        </section>

        {/* PRICING */}
        <section id="tarifs" className="scroll-mt-24 px-4 py-20">
          <Reveal><div className="mx-auto max-w-4xl">
            <p className="text-center font-mono text-xs uppercase tracking-widest text-violet-600">Tarifs</p>
            <h2 className="mt-3 text-center text-4xl font-bold sm:text-6xl">Clair. Sans surprise.</h2>
            <p className="mt-3 text-center text-neutral-600">Sans engagement. Les 50 premiers inscrits bénéficient de l&apos;Offre Fondateurs.</p>
            <div className="mt-12 grid gap-4 md:grid-cols-2">
              <div className="rounded-3xl border border-neutral-200 bg-neutral-50 p-8">
                <h3 className="text-xl font-semibold">Essentiel</h3>
                <p className="text-sm text-neutral-500">Pour relancer tous vos devis par email</p>
                <p className="mt-6"><span className="text-5xl font-bold">39€</span><span className="text-neutral-500"> /mois</span></p>
                <p className="mt-2 rounded-xl bg-violet-600/10 px-3 py-2 text-sm text-violet-500">Fondateurs : 29 €/mois pendant 12 mois</p>
                <ul className="mt-6 space-y-3 text-sm">
                  {["Devis illimités", "Relances email automatiques", "Arrêt automatique à la réponse", "Tableau de suivi", "Alertes gros devis"].map((f) => (
                    <li key={f} className="flex gap-2"><Check className="h-4 w-4 text-violet-600" />{f}</li>
                  ))}
                  <li className="flex gap-2 text-neutral-400"><X className="h-4 w-4" />Relances SMS</li>
                </ul>
                <a href="#inscription" className="mt-8 flex h-12 items-center justify-center rounded-xl bg-[#1d1d1f] font-semibold text-white transition hover:-translate-y-0.5 hover:bg-black">Réserver ma place fondateur →</a>
              </div>
              <div className="relative rounded-3xl border border-violet-600/50 bg-violet-600/[0.06] p-8">
                <span className="absolute -top-3 left-8 rounded-full bg-violet-600 px-3 py-1 text-xs font-semibold text-white">Bientôt</span>
                <h3 className="text-xl font-semibold">Pro</h3>
                <p className="text-sm text-neutral-500">Email + SMS, pour ne rien laisser filer</p>
                <p className="mt-6 text-neutral-600">Prix annoncé au lancement</p>
                <ul className="mt-6 space-y-3 text-sm">
                  {["Tout Essentiel", "Relances SMS", "Relance des factures impayées", "Demande d'avis Google après la prestation"].map((f) => (
                    <li key={f} className="flex gap-2"><Check className="h-4 w-4 text-violet-600" />{f}</li>
                  ))}
                </ul>
                <a href="#inscription" className="mt-8 flex h-12 items-center justify-center rounded-xl border-2 border-violet-600 font-semibold text-violet-700 transition hover:bg-violet-50">Être prévenu du lancement →</a>
              </div>
            </div>
          </div></Reveal>
        </section>

        {/* FONDATEUR */}
        <section className="px-4 py-16">
          <Reveal><div className="mx-auto max-w-3xl rounded-3xl border border-neutral-200 bg-neutral-50 p-8 sm:p-10">
            <p className="font-mono text-xs uppercase tracking-widest text-violet-600">Mot du fondateur</p>
            <p className="mt-4 text-lg leading-relaxed text-neutral-700">
              « Les grandes entreprises ont des commerciaux pour relancer leurs devis. Un artisan ou un indépendant seul n&apos;a pas ce temps-là.
              J&apos;ai lancé Auressia Relance pour que ce travail se fasse tout seul, sans changer vos habitudes ni votre logiciel. »
            </p>
            <p className="mt-6 font-semibold">Louai Dehamna</p>
            <p className="text-sm text-neutral-500">Fondateur d&apos;Auressia · Nice</p>
          </div></Reveal>
        </section>

        {/* FAQ */}
        <section id="faq" className="scroll-mt-24 px-4 py-16">
          <Reveal><div className="mx-auto max-w-3xl">
            <h2 className="text-center text-3xl font-bold sm:text-4xl">Questions fréquentes</h2>
            <div className="mt-8 space-y-3">
              {faqs.map(({ q, a }) => (
                <details key={q} className="group rounded-2xl border border-neutral-200 bg-neutral-50 p-5">
                  <summary className="cursor-pointer list-none font-semibold marker:hidden">{q}</summary>
                  <p className="mt-3 text-neutral-600">{a}</p>
                </details>
              ))}
            </div>
          </div></Reveal>
        </section>

        {/* CTA */}
        <section className="px-4 pb-28 pt-12">
          <Reveal><div className="mx-auto max-w-3xl rounded-3xl border border-violet-600/30 bg-gradient-to-b from-violet-100 to-transparent p-8 text-center sm:p-12">
            <h2 className="text-3xl font-bold sm:text-4xl sm:text-4xl">Soyez prévenu en premier</h2>
            <p className="mt-3 text-neutral-600">Inscrivez-vous, on vous écrit dès que l&apos;essai gratuit est ouvert.</p>
            <div className="mt-8"><WaitlistForm /></div>
          </div></Reveal>
        </section>
      </main>
      <StickyCta />
      <QuestionButton />
      <Footer />
    </>
  );
}
