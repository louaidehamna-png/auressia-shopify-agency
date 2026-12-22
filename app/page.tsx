import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SignupCta } from "@/components/relance/SignupCta";
import { Reveal, PhoneMockup, HeroTitle, Marquee, Timeline, StickyCta, ScrollStory, DashboardMock, QuestionButton, ScrollProgress, DevisScene } from "@/components/relance/Motion";
import { FileText, BellRing, CircleStop, PencilLine, Check, ShieldCheck } from "lucide-react";
import { INCLUS, PRIX } from "@/lib/offre";

const BASE_URL = process.env.NEXT_PUBLIC_APP_URL ?? "https://www.auressia.fr";

export const metadata: Metadata = {
  title: { absolute: "Auressia : vos devis relancés automatiquement" },
  description: `Vous envoyez des devis et n'avez pas le temps de relancer ? Auressia relance vos clients à votre place, par email et SMS, à J+3, J+7 et J+14. ${PRIX} par mois, 30 jours gratuits.`,
  alternates: { canonical: BASE_URL },
};

const features = [
  { icon: FileText, tag: "Devis", title: "Un devis ajouté en une minute", text: "Créez-le dans Auressia, qui l'envoie en PDF à votre client. Ou notez un devis déjà parti : le nom, l'email et le montant suffisent." },
  { icon: BellRing, tag: "Relances", title: "Par email et par SMS", text: "À J+3, J+7 et J+14, les relances partent toutes seules, même quand vous êtes sur un chantier." },
  { icon: PencilLine, tag: "Vos mots", title: "Votre nom, votre texte", text: "Trois modèles prêts à l'emploi, que vous modifiez avec vos mots. Vos coordonnées sont dans chaque message." },
  { icon: CircleStop, tag: "Arrêt", title: "Vous gardez la main", text: "Un client signe ou refuse ? Un clic sur « signé » ou « perdu », et plus rien ne part." },
];

const steps = [
  { title: "Vous ajoutez votre devis", text: "Le client, l'objet, le montant. La date d'envoi lance le suivi.", tag: "Une minute" },
  { title: "Auressia relance", text: "Trois messages polis, espacés, à votre nom. Vous, vous êtes sur le terrain.", tag: "J+3 · J+7 · J+14" },
  { title: "Le client vous répond", text: "Il vous écrit ou vous appelle directement. Vous marquez le devis signé, et les relances s'arrêtent.", tag: "Un clic" },
];

const faqs = [
  { q: "Est-ce que le client sait que c'est automatique ?", a: "Les relances portent votre nom et le texte que vous avez choisi. Elles sont écrites comme un vrai message, pas comme une publicité." },
  { q: "Le mail part de ma boîte ?", a: "Pas encore. Il part d'une adresse d'envoi d'Auressia, avec le nom de votre entreprise. Votre email et votre téléphone sont dans le message, pour que le client vous réponde directement." },
  { q: "Comment marchent les SMS ?", a: "Ils sont compris dans l'abonnement, jusqu'à 100 par mois, vers les mobiles en France métropolitaine. Ils partent en plus de l'email, seulement aux clients qui ont accepté d'être contactés par SMS. Pendant l'essai gratuit, les relances se font par email." },
  { q: "Je dois changer de logiciel de devis ?", a: "Non. Vous pouvez garder votre outil et noter vos devis dans Auressia, ou créer vos devis directement dedans." },
  { q: "Et si le client a déjà répondu ?", a: "Vous marquez le devis signé ou perdu en un clic, et plus aucune relance ne part." },
  { q: "Comment marche l'essai gratuit ?", a: "30 jours à partir de la création du compte, sans carte bancaire, avec 15 relances incluses. À la fin, vous choisissez de vous abonner ou non." },
  { q: "Je peux arrêter quand je veux ?", a: "Oui, c'est sans engagement. Et votre premier paiement est remboursé si vous le demandez dans les 30 jours." },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
};

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <ScrollProgress />
      <Navbar />
      <main className="overflow-x-clip bg-white font-sans text-zinc-900 [&_h1]:font-sans [&_h2]:font-sans [&_h3]:font-sans [&_h2]:tracking-[-0.04em] [&_h3]:tracking-[-0.02em] [&_h2]:text-balance">
        <section className="relative overflow-hidden px-4 pb-20 pt-28 sm:pt-36">
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(34,197,94,0.16),transparent_62%)]" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-14 text-center lg:grid-cols-[1.15fr_0.85fr] lg:text-left">
            <div>
              <HeroTitle />
              <Reveal delay={0.2}><p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-zinc-600 lg:mx-0">
                Un devis sans réponse n&apos;est pas forcément un non. Souvent, le client a juste oublié. Auressia le relance <strong className="text-zinc-900">à votre nom, à J+3, J+7 et J+14</strong>, pendant que vous travaillez.
              </p></Reveal>
              <Reveal delay={0.3} className="mt-9"><SignupCta align="left" /></Reveal>
            </div>
            <PhoneMockup />
          </div>
        </section>

        <ScrollStory />

        <section id="fonctionnalites" className="scroll-mt-16 bg-zinc-50 px-4 py-20 sm:py-24">
          <Reveal className="mx-auto max-w-5xl">
            <h2 className="text-center text-4xl font-bold sm:text-6xl">Tout pour relancer. <br /><span className="text-zinc-500">Rien à apprendre.</span></h2>
            <div className="mt-12 grid gap-4 sm:grid-cols-2">
              {features.map(({ icon: Icon, tag, title, text }, i) => (
                <Reveal key={title} delay={i * 0.08}><div className="h-full rounded-2xl border border-zinc-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-green-600/50">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-100"><Icon className="h-5 w-5 text-green-700" /></span>
                    <span className="text-sm font-semibold text-green-700">{tag}</span>
                  </div>
                  <h3 className="mt-5 text-xl font-semibold">{title}</h3>
                  <p className="mt-2 leading-relaxed text-zinc-600">{text}</p>
                </div></Reveal>
              ))}
            </div>
            <Reveal className="mt-4">
              <div className="grid items-center gap-8 rounded-3xl border border-zinc-200 bg-white p-6 sm:p-8 md:grid-cols-2">
                <div>
                  <h3 className="text-3xl font-semibold">Tous vos devis, d&apos;un coup d&apos;œil.</h3>
                  <p className="mt-3 leading-relaxed text-zinc-600">En attente, relancés, signés : vous savez combien d&apos;argent attend une réponse, sans tableur.</p>
                </div>
                <DashboardMock />
              </div>
            </Reveal>
          </Reveal>
        </section>

        <section className="px-4 py-20 sm:py-24">
          <Reveal className="mx-auto max-w-5xl">
            <h2 className="text-center text-4xl font-bold sm:text-6xl">3 étapes. C&apos;est tout.</h2>
            <div className="mt-14"><Timeline steps={steps} /></div>
            <DevisScene />
          </Reveal>
        </section>

        <section className="px-4 pb-20 pt-4">
          <Reveal className="mx-auto max-w-6xl text-center">
            <h2 className="text-3xl font-bold sm:text-4xl">Pour tous ceux qui envoient des devis</h2>
            <div className="mt-8"><Marquee items={["Plombiers", "Électriciens", "Nettoyage", "Chauffagistes", "Déménageurs", "Peintres", "Paysagistes", "Menuisiers", "Carreleurs", "Freelances", "Couvreurs", "Maçons"]} /></div>
          </Reveal>
        </section>

        <section id="tarifs" className="scroll-mt-16 bg-[#111113] px-4 py-20 text-white sm:py-28">
          <Reveal className="mx-auto grid max-w-5xl items-center gap-12 lg:grid-cols-2">
            <div className="text-center lg:text-left">
              <h2 className="text-4xl font-bold sm:text-6xl">Une seule offre. <span className="text-green-400">Tout est dedans.</span></h2>
              <p className="mx-auto mt-5 max-w-md text-lg leading-relaxed text-zinc-300 lg:mx-0">Pas de version à comparer, pas d&apos;option à ajouter. Le même prix, que vous envoyiez 3 devis ou 100.</p>
              <p className="mx-auto mt-6 flex max-w-md items-start gap-3 text-left text-zinc-300 lg:mx-0"><ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-green-400" />Premier paiement remboursé si vous le demandez dans les 30 jours.</p>
            </div>
            <div className="rounded-3xl bg-white p-7 text-zinc-900 sm:p-9">
              <p className="flex items-baseline gap-2"><span className="text-7xl font-bold tracking-[-0.05em]">{PRIX}</span><span className="text-lg text-zinc-600">par mois</span></p>
              <p className="mt-1 text-zinc-600">Après 30 jours gratuits, sans engagement</p>
              <ul className="mt-7 space-y-3 border-t border-zinc-200 pt-6">
                {INCLUS.map((f) => <li key={f} className="flex gap-3"><Check className="mt-1 h-4 w-4 shrink-0 text-green-700" />{f}</li>)}
              </ul>
              <div className="mt-8"><SignupCta /></div>
            </div>
          </Reveal>
        </section>

        <section className="px-4 py-20">
          <Reveal className="mx-auto max-w-3xl">
            <p className="text-2xl font-medium leading-snug tracking-[-0.02em] sm:text-3xl">
              « Les grandes entreprises ont des commerciaux pour relancer leurs devis. Un artisan ou un indépendant seul n&apos;a pas ce temps-là. J&apos;ai lancé Auressia pour les aider à gagner du temps, sans chambouler leurs habitudes. »
            </p>
            <p className="mt-6 font-semibold">Louai Dehamna</p>
            <p className="text-zinc-600">Fondateur d&apos;Auressia, à Nice</p>
          </Reveal>
        </section>

        <section id="faq" className="scroll-mt-16 bg-zinc-50 px-4 py-20">
          <Reveal className="mx-auto max-w-3xl">
            <h2 className="text-center text-3xl font-bold sm:text-5xl">Questions fréquentes</h2>
            <div className="mt-10 space-y-3">
              {faqs.map(({ q, a }) => (
                <details key={q} className="group rounded-2xl border border-zinc-200 bg-white p-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold [&::-webkit-details-marker]:hidden">{q}<span aria-hidden className="text-2xl font-light leading-none text-green-700 transition group-open:rotate-45">+</span></summary>
                  <p className="mt-3 leading-relaxed text-zinc-600">{a}</p>
                </details>
              ))}
            </div>
          </Reveal>
        </section>

        <section className="px-4 pb-32 pt-20 text-center sm:pb-28">
          <Reveal className="mx-auto max-w-3xl">
            <h2 className="text-4xl font-bold sm:text-6xl">Votre prochain devis ne s&apos;oubliera pas.</h2>
            <p className="mx-auto mt-4 max-w-lg text-lg text-zinc-600">Ajoutez-en un maintenant. La première relance part toute seule dans 3 jours.</p>
            <div className="mt-8"><SignupCta /></div>
          </Reveal>
        </section>
      </main>
      <StickyCta />
      <QuestionButton />
      <Footer />
    </>
  );
}
