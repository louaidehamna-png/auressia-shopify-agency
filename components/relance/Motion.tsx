"use client";

import { useEffect, useRef, useState } from "react";
import { Mail } from "lucide-react";
import { AnimatePresence, MotionConfig, animate, motion, useInView, useMotionValueEvent, useScroll, useTransform } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

export function Reveal({ children, delay = 0, className }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <MotionConfig reducedMotion="never">
      <motion.div
        className={className}
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, delay, ease }}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}

type Notif = { key: string; time: string; title: string; sub: string; accent: boolean };

const defaultNotifs: Notif[] = [
  { key: "devis", time: "il y a 5 j", title: "Devis ajouté", sub: "M. Martin · Salle de bain · 2 450 €. Relances programmées.", accent: false },
  { key: "relance", time: "il y a 2 j", title: "2e relance envoyée", sub: "À M. Martin, à votre nom, par email.", accent: false },
  { key: "reponse", time: "maintenant", title: "M. Martin a répondu ✅", sub: "« Ok pour le devis, on démarre quand ? »", accent: true },
];

function StatusIcons() {
  return (
    <div className="flex items-center gap-1.5">
      <svg width="17" height="11" viewBox="0 0 17 11" fill="white"><rect x="0" y="7" width="3" height="4" rx="1"/><rect x="4.5" y="5" width="3" height="6" rx="1"/><rect x="9" y="2.5" width="3" height="8.5" rx="1"/><rect x="13.5" y="0" width="3" height="11" rx="1"/></svg>
      <svg width="15" height="11" viewBox="0 0 15 11" fill="white"><path d="M7.5 2.2c2.1 0 4 .8 5.4 2.1l1-1A9 9 0 0 0 7.5.8 9 9 0 0 0 1.1 3.3l1 1a7.6 7.6 0 0 1 5.4-2.1Zm0 3c1.3 0 2.4.5 3.3 1.3l1-1a6 6 0 0 0-8.6 0l1 1c.9-.8 2-1.3 3.3-1.3Zm0 3c-.5 0-1 .2-1.3.5L7.5 10l1.3-1.3c-.3-.3-.8-.5-1.3-.5Z"/></svg>
      <div className="flex items-center gap-[1px]"><div className="h-[11px] w-[22px] rounded-[3px] border border-white/50 p-[1.5px]"><div className="h-full w-[80%] rounded-[1.5px] bg-white" /></div><div className="h-1 w-[1.5px] rounded-r bg-white/50" /></div>
    </div>
  );
}

export function PhoneMockup({ notifs = defaultNotifs }: { notifs?: Notif[] }) {
  const [step, setStep] = useState(1);

  useEffect(() => {
    const id = setInterval(() => setStep((s) => (s >= notifs.length + 1 ? 1 : s + 1)), 1800);
    return () => clearInterval(id);
  }, []);

  const visible = notifs.slice(0, Math.min(step, notifs.length)).reverse();

  return (
    <MotionConfig reducedMotion="never">
      <motion.div
        className="relative mx-auto mt-4 w-[290px] sm:w-[310px] lg:mt-0"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.5, ease }}
      >
        <div className="absolute -inset-16 -z-10 bg-[radial-gradient(closest-side,rgba(74,222,128,0.25),transparent)]" />
        <motion.div className="will-change-transform" animate={{ y: [0, -10, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}>
          {/* iPhone frame (titanium) */}
          <div className="relative rounded-[3.4rem] bg-gradient-to-b from-[#5b5b60] via-[#2c2c2e] to-[#48484b] p-[3px] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.8)]">
            {/* side buttons */}
            <span className="absolute -left-[3px] top-[110px] h-7 w-[3px] rounded-l bg-[#3a3a3c]" />
            <span className="absolute -left-[3px] top-[160px] h-12 w-[3px] rounded-l bg-[#3a3a3c]" />
            <span className="absolute -left-[3px] top-[222px] h-12 w-[3px] rounded-l bg-[#3a3a3c]" />
            <span className="absolute -right-[3px] top-[180px] h-20 w-[3px] rounded-r bg-[#3a3a3c]" />
            <div className="rounded-[3.25rem] bg-black p-[9px]">
              {/* screen */}
              <div
                className="relative h-[600px] overflow-hidden rounded-[2.7rem] text-white"
                style={{
                  fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Inter', system-ui, sans-serif",
                  backgroundImage: "linear-gradient(to bottom, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.15) 40%, rgba(0,0,0,0.05) 70%, rgba(0,0,0,0.35) 100%), url(/relance-wallpaper.jpg)",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                {/* Dynamic Island */}
                <div className="absolute left-1/2 top-[11px] h-[30px] w-[100px] -translate-x-1/2 rounded-full bg-black" />
                {/* status bar */}
                <div className="flex items-center justify-between px-8 pt-[15px] text-[14px] font-semibold">
                  <span />
                  <StatusIcons />
                </div>
                {/* lock screen clock */}
                <p className="mt-8 text-center text-[19px] font-semibold text-white/95">Mar. 1 déc.</p>
                <p
                  className="text-center text-[92px] font-bold leading-[0.95] tracking-[-0.02em]"
                  style={{
                    color: "rgba(225,225,230,0.45)",
                    textShadow: "0 1px 0 rgba(255,255,255,0.55), 0 -1px 0 rgba(0,0,0,0.35), 0 0 1px rgba(255,255,255,0.6)",
                  }}
                >
                  9:41
                </p>
                {/* notifications */}
                <div className="absolute inset-x-3 bottom-[96px] space-y-2 text-left">
                  <AnimatePresence initial={false}>
                    {visible.map((n) => (
                      <motion.div
                        key={n.key}
                        layout
                        initial={{ opacity: 0, y: 30, scale: 0.9 }}
                        animate={{ opacity: n.accent ? 1 : 0.92, y: 0, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        className="flex items-center gap-3 rounded-[24px] border border-white/15 bg-[rgba(110,100,95,0.42)] p-3 text-white shadow-lg backdrop-blur-md"
                      >
                        <div className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[10px] bg-zinc-900 shadow">{/* eslint-disable-next-line @next/next/no-img-element */}<img src="/vert/logo-light.png" alt="" className="h-6 w-6" /></div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-baseline justify-between gap-2">
                            <p className="truncate text-[14px] font-semibold">{n.title}</p>
                            <span className="shrink-0 text-[12px] text-white/55">{n.time}</span>
                          </div>
                          <p className="text-[13px] leading-snug text-white/90">{n.sub}</p>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
                {/* lock screen buttons */}
                <div className="absolute inset-x-0 bottom-[34px] flex justify-between px-11">
                  <span className="flex h-[46px] w-[46px] items-center justify-center rounded-full border border-white/25 bg-white/15 backdrop-blur-md">
                    <svg width="16" height="20" viewBox="0 0 16 20" fill="white"><path d="M3 0h10v4l-2 4v11a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V8L3 4Z"/></svg>
                  </span>
                  <span className="flex h-[46px] w-[46px] items-center justify-center rounded-full border border-white/25 bg-white/15 backdrop-blur-md">
                    <svg width="20" height="16" viewBox="0 0 20 16" fill="white"><path d="M7 0h6l1.5 2H18a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h3.5Zm3 4.5a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z"/></svg>
                  </span>
                </div>
                {/* home indicator */}
                <div className="absolute bottom-2 left-1/2 h-[5px] w-[130px] -translate-x-1/2 rounded-full bg-white/90" />
              </div>
            </div>
          </div>
        </motion.div>
        <p className="mt-4 text-center text-xs text-zinc-500">Exemple d&apos;illustration</p>
      </motion.div>
    </MotionConfig>
  );
}

export function BlurTitle({ lines }: { lines: { text: string; accent?: boolean }[] }) {
  let idx = 0;
  return (
    <MotionConfig reducedMotion="never">
      <h1 className="text-5xl font-semibold leading-[1.02] sm:text-6xl xl:text-7xl">
        {lines.map((line, li) => (
          <span key={li} className={`block ${line.accent ? "text-green-400" : ""}`}>
            {line.text.split(" ").map((w) => {
              const d = 0.15 + idx++ * 0.07;
              return (
                <motion.span
                  key={`${li}-${w}-${d}`}
                  className="mr-[0.25em] inline-block"
                  initial={{ opacity: 0, y: 30, filter: "blur(12px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{ duration: 0.8, delay: d, ease }}
                >
                  {w}
                </motion.span>
              );
            })}
          </span>
        ))}
      </h1>
    </MotionConfig>
  );
}

export function Marquee({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  const row = [...items, ...items, ...items, ...items];
  return (
    <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <style>{`@keyframes relance-marquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}`}</style>
      <div
        className="flex w-max items-center gap-4 py-2 will-change-transform"
        style={{ animation: `relance-marquee 40s linear infinite${reverse ? " reverse" : ""}` }}
      >
        {row.map((m, i) => (
          <span
            key={i}
            className={`whitespace-nowrap rounded-full px-7 py-3.5 text-xl font-bold sm:text-2xl ${
              [
                "bg-green-400 text-black shadow-[0_0_30px_rgba(74,222,128,0.45)]",
                "border-2 border-green-400/70 text-green-300",
                "bg-white text-black",
                "border-2 border-white/25 text-white",
              ][i % 4]
            }`}
          >
            {m}
          </span>
        ))}
      </div>
    </div>
  );
}

export function Timeline({ steps }: { steps: { title: string; text: string; tag: string }[] }) {
  return (
    <MotionConfig reducedMotion="never">
      <div className="relative mx-auto max-w-2xl pl-14">
        <motion.div
          className="absolute left-[19px] top-2 w-px origin-top bg-gradient-to-b from-green-400 via-green-400/40 to-transparent"
          style={{ height: "calc(100% - 1rem)" }}
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 1.6, ease }}
        />
        <motion.div
          className="absolute left-[16px] h-2 w-2 rounded-full bg-green-400/100 shadow-[0_0_16px_4px_rgba(74,222,128,0.6)]"
          animate={{ top: ["0%", "95%"], opacity: [0, 1, 1, 0] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 1.6 }}
        />
        <div className="space-y-10">
          {steps.map((s, i) => (
            <motion.div
              key={s.title}
              className="relative"
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: 0.3 + i * 0.25, ease }}
            >
              <span className="absolute -left-14 flex h-10 w-10 items-center justify-center rounded-xl border border-green-400/40 bg-zinc-900 font-bold text-green-400 shadow-[0_0_24px_rgba(74,222,128,0.25)]">
                {i + 1}
              </span>
              <h3 className="text-xl font-semibold">{s.title}</h3>
              <p className="mt-2 text-zinc-400">{s.text}</p>
              <p className="mt-2 text-sm font-semibold text-zinc-500">{s.tag}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </MotionConfig>
  );
}

export function StickyCta() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 700);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.a
          href="#inscription"
          className="fixed inset-x-4 bottom-4 z-40 flex flex-col items-center rounded-2xl bg-green-400 py-3 text-black shadow-[0_10px_40px_rgba(74,222,128,0.35)] md:hidden"
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        >
          <span className="font-semibold">Réserver ma place fondateur →</span>
          <span className="text-[11px] opacity-70">30 jours gratuits · Sans CB · 50 places</span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}

const relances = [
  { day: "J+3", tone: "Le rappel poli", msg: "Bonjour M. Martin, avez-vous pu regarder le devis pour votre salle de bain ? Je reste disponible si vous avez des questions." },
  { day: "J+7", tone: "La relance utile", msg: "Bonjour M. Martin, je me permets de revenir vers vous. Si le budget ou les délais vous posent question, on peut en parler." },
  { day: "J+14", tone: "Le dernier message", msg: "Bonjour M. Martin, votre devis arrive bientôt à expiration. Souhaitez-vous que je bloque une date pour le chantier ?" },
];

export function ScrollStory() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const path = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const [active, setActive] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const next = Math.min(relances.length - 1, Math.floor(v * relances.length));
    setActive((cur) => (cur === next ? cur : next));
  });

  return (
    <MotionConfig reducedMotion="never">
      <section ref={ref} className="relative h-[300vh] px-4">
        <div className="sticky top-0 flex h-screen items-center overflow-hidden">
          <svg aria-hidden viewBox="0 0 800 600" className="pointer-events-none absolute inset-0 h-full w-full opacity-60" preserveAspectRatio="none">
            <motion.path
              d="M -50 120 C 250 40, 420 260, 520 200 S 760 80, 860 420"
              fill="none"
              stroke="url(#g)"
              strokeWidth="2"
              style={{ pathLength: path }}
            />
            <defs>
              <linearGradient id="g" x1="0" x2="1">
                <stop offset="0" stopColor="#4ade80" stopOpacity="0" />
                <stop offset="0.5" stopColor="#4ade80" />
                <stop offset="1" stopColor="#4ade80" stopOpacity="0.2" />
              </linearGradient>
            </defs>
          </svg>
          <div className="relative mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-2">
            <div>
              <p className="text-sm font-semibold text-green-400">Les relances</p>
              <h2 className="mt-3 text-5xl font-bold leading-[1.02] sm:text-6xl">
                Trois messages.
                <br />
                <span className="text-zinc-500">Zéro oubli.</span>
              </h2>
              <p className="mt-5 max-w-md text-zinc-400">
                Chaque relance a un rôle. Vous gardez la main sur le texte, l&apos;outil s&apos;occupe du moment.
              </p>
            </div>
            <div className="relative h-[340px]">
              {relances.map((r, i) => {
                const offset = i - active;
                return (
                  <motion.div
                    key={r.day}
                    className="absolute inset-x-0 mx-auto w-full max-w-md rounded-3xl border border-white/10 bg-gradient-to-br from-zinc-800 to-zinc-900 p-7 shadow-2xl will-change-transform"
                    animate={{
                      y: offset * 26,
                      x: offset * 18,
                      rotate: offset * 4,
                      scale: 1 - Math.abs(offset) * 0.06,
                      opacity: offset < 0 ? 0 : 1 - offset * 0.35,
                      zIndex: 10 - Math.abs(offset),
                    }}
                    transition={{ type: "spring", stiffness: 200, damping: 26 }}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-zinc-500">0{i + 1}</span>
                      <span className="h-2 w-2 rounded-full bg-green-400 shadow-[0_0_12px_rgba(74,222,128,0.8)]" />
                    </div>
                    <p className="mt-5 text-6xl font-semibold text-green-400">{r.day}</p>
                    <p className="mt-2 font-semibold">{r.tone}</p>
                    <p className="mt-4 rounded-2xl bg-white/5 p-4 text-sm leading-relaxed text-zinc-400">{r.msg}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
          <div className="absolute right-6 top-1/2 hidden -translate-y-1/2 flex-col items-center gap-3 text-xs font-medium text-zinc-500 md:flex">
            {relances.map((r, i) => (
              <span key={r.day} className={i === active ? "text-white" : ""}>0{i + 1}</span>
            ))}
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}

const rows = [
  { name: "M. Martin", what: "Salle de bain", amount: 2450, status: "Signé", c: "bg-emerald-400/15 text-emerald-300" },
  { name: "Mme Roux", what: "Tableau électrique", amount: 1180, status: "Relance 2/3", c: "bg-green-400/15 text-green-300" },
  { name: "SCI Azur", what: "Rénovation bureau", amount: 8900, status: "À appeler", c: "bg-red-400/15 text-red-300" },
  { name: "M. Benali", what: "Chauffe-eau", amount: 740, status: "Relance 1/3", c: "bg-green-400/15 text-green-300" },
];

export function DashboardMock() {
  return (
    <div className="rounded-2xl border border-white/10 bg-black/40 p-4">
      <div className="mb-3 flex items-center justify-between text-xs text-zinc-400">
        <span>Mes devis</span><span>Exemple</span>
      </div>
      <div className="space-y-2">
        {rows.map((r, i) => (
          <motion.div
            key={r.name}
            className="flex items-center justify-between rounded-xl bg-white/5 px-3 py-2.5 text-sm"
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 * i, duration: 0.5, ease }}
          >
            <div>
              <p className="font-medium">{r.name}</p>
              <p className="text-xs text-zinc-500">{r.what} · <CountUp to={r.amount} suffix=" €" /></p>
            </div>
            <span className={`rounded-full px-2.5 py-1 text-[11px] font-medium ${r.c}`}>{r.status}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export function QuestionButton() {
  return (
    <a
      href="/contact"
      className="fixed bottom-24 right-4 z-40 hidden items-center gap-2 md:bottom-6 md:flex"
    >
      <span className="rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-black shadow">Une question ?</span>
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-green-400 text-black shadow-[0_8px_30px_rgba(74,222,128,0.4)]">?</span>
    </a>
  );
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  return (
    <motion.div
      aria-hidden
      className="fixed inset-x-0 top-0 z-[60] h-1 origin-left bg-gradient-to-r from-green-400 via-green-300 to-green-300 shadow-[0_0_12px_rgba(74,222,128,0.7)]"
      style={{ scaleX: scrollYProgress }}
    />
  );
}

export function CountUp({ to, suffix = "", duration = 1.6 }: { to: number; suffix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, { duration, ease: "easeOut", onUpdate: (v) => setVal(Math.round(v)) });
    return () => controls.stop();
  }, [inView, to, duration]);
  return <span ref={ref}>{val.toLocaleString("fr-FR")}{suffix}</span>;
}

export function DevisScene() {
  const [cycle, setCycle] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-100px" });
  useEffect(() => {
    if (!inView) return;
    const id = setInterval(() => setCycle((c) => c + 1), 6000);
    return () => clearInterval(id);
  }, [inView]);

  return (
    <MotionConfig reducedMotion="never">
      <div ref={ref} className="relative mx-auto mt-16 h-[260px] max-w-3xl overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03]">
        {inView && (
          <div key={cycle} className="absolute inset-0">
            {/* devis paper */}
            <motion.div
              className="absolute left-[8%] top-1/2 w-[110px] -translate-y-1/2 rounded-lg bg-white p-3 text-zinc-900 shadow-xl sm:w-[130px]"
              initial={{ x: 0, rotate: -6, opacity: 0 }}
              animate={{ x: [0, 0, 60], rotate: [-6, -6, 8], opacity: [0, 1, 0], scale: [1, 1, 0.4] }}
              transition={{ duration: 1.4, times: [0, 0.4, 1], ease }}
            >
              <p className="text-[10px] font-bold">DEVIS N°0142</p>
              <div className="mt-2 space-y-1">
                <div className="h-1.5 w-full rounded bg-zinc-200" />
                <div className="h-1.5 w-4/5 rounded bg-zinc-200" />
                <div className="h-1.5 w-3/5 rounded bg-zinc-200" />
              </div>
              <p className="mt-2 text-right text-xs font-bold">
                2 450 €
              </p>
            </motion.div>
            {/* relances */}
            {["J+3", "J+7", "J+14"].map((d, i) => (
              <motion.div
                key={d}
                className="absolute top-1/2 flex -translate-y-1/2 flex-col items-center gap-2"
                style={{ left: `${26 + i * 15}%` }}
                initial={{ opacity: 0, y: 30, scale: 0.6 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 1.2 + i * 0.6, type: "spring", stiffness: 320, damping: 18 }}
              >
                <motion.span
                  className="flex h-12 w-12 items-center justify-center rounded-2xl bg-green-400 text-xl shadow-[0_0_24px_rgba(74,222,128,0.45)]"
                  animate={{ y: [0, -14, 0] }}
                  transition={{ delay: 1.5 + i * 0.6, duration: 0.6 }}
                >
                  <Mail className="h-5 w-5 text-black" />
                </motion.span>
                <span className="text-xs font-medium text-zinc-400">{d}</span>
              </motion.div>
            ))}
            {/* signed stamp */}
            <motion.div
              className="absolute right-[3%] top-1/2 -translate-y-1/2 rounded-xl border-[3px] border-emerald-400 px-2.5 py-1.5 text-base sm:right-[6%] sm:border-4 sm:px-4 sm:py-2 font-black tracking-widest text-emerald-400 sm:text-2xl"
              initial={{ opacity: 0, scale: 2.6, rotate: -25 }}
              animate={{ opacity: 1, scale: 1, rotate: -12 }}
              transition={{ delay: 3.3, type: "spring", stiffness: 500, damping: 14 }}
            >
              SIGNÉ ✓
            </motion.div>
            {/* connecting line */}
            <motion.div
              className="absolute left-[22%] right-[22%] top-[calc(50%+46px)] h-px origin-left bg-gradient-to-r from-green-400/60 to-emerald-400/60"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 1.1, duration: 2.2, ease: "linear" }}
            />
          </div>
        )}
        <p className="absolute bottom-3 left-0 right-0 text-center text-[11px] text-zinc-500">Exemple d&apos;illustration</p>
      </div>
    </MotionConfig>
  );
}


const rotating = ["dorment.", "s'oublient.", "attendent."];

export function HeroTitle() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((x) => (x + 1) % rotating.length), 2200);
    return () => clearInterval(id);
  }, []);
  return (
    <MotionConfig reducedMotion="never">
      <motion.h1
        className="text-[3.4rem] font-bold leading-[1.04] tracking-[-0.045em] text-white sm:text-7xl xl:text-[5.6rem]"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease }}
      >
        <span className="block">Vos devis{" "}</span>{" "}
        <span className="block">
          <span className="relative inline-block overflow-hidden pb-[0.08em] align-bottom">
            <AnimatePresence mode="wait">
              <motion.span
                key={rotating[i]}
                className="inline-block bg-gradient-to-r from-green-400 via-emerald-400 to-green-300 bg-clip-text text-transparent"
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                exit={{ y: "-100%", opacity: 0 }}
                transition={{ duration: 0.45, ease }}
              >
                {rotating[i]}
              </motion.span>
            </AnimatePresence>
          </span>
        </span>
        {" "}<span className="block text-zinc-500">On les relance pour vous.</span>
      </motion.h1>
    </MotionConfig>
  );
}
