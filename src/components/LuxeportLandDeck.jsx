import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { slides } from "../slidesData.js";

const Container = ({ children, className = "" }) => (
  <div className={`mx-auto max-w-6xl px-4 md:px-8 ${className}`}>{children}</div>
);

const Pill = ({ children }) => (
  <span className="inline-flex items-center rounded-full bg-white/10 px-3 py-1 text-xs text-white/80 ring-1 ring-white/20">{children}</span>
);

const SlideShell = ({ children, className = "" }) => (
  <div className={`rounded-2xl bg-white/5 backdrop-blur border border-white/10 shadow-xl p-6 md:p-10 ${className}`}>{children}</div>
);

const dot = { rest: { scale: 1, opacity: 0.5 }, active: { scale: 1.2, opacity: 1 } };

const Slide = ({ s }) => (
  <SlideShell>
    <div className="flex flex-wrap items-start justify-between gap-4">
      <div className="space-y-3">
        <Pill>{s.tag}</Pill>
        <h2 className="text-2xl md:text-4xl font-semibold text-white">{s.title}</h2>
        {s.subtitle && <p className="text-white/80 text-base md:text-lg">{s.subtitle}</p>}
      </div>
      <div className="hidden md:block text-right">
        <span className="text-white/60 text-sm">Luxeport • Land Tokenization</span>
      </div>
    </div>
    <div className="mt-6 grid md:grid-cols-2 gap-6">
      <ul className="space-y-3 list-disc pl-5 text-white/90">
        {s.bullets.map((b, i) => (<li key={i} className="leading-relaxed">{b}</li>))}
      </ul>
      <div className="rounded-xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10 p-4">
        <h4 className="text-white/90 mb-2 font-medium">Suggested Visuals</h4>
        <ul className="list-disc pl-5 text-white/80 space-y-2">
          {s.visuals.map((v, i) => (<li key={i}>{v}</li>))}
        </ul>
        <div className="mt-4 text-xs text-white/60">Tip: Replace with your own images/renders. Keep a consistent style (soft gradients, India‑centric).</div>
      </div>
    </div>
  </SlideShell>
);

export default function LuxeportLandDeck() {
  const [idx, setIdx] = useState(0);
  const [overview, setOverview] = useState(false);
  const go = useCallback((d) => setIdx((i) => (i + d + slides.length) % slides.length), []);
  useEffect(() => {
    const onKey = (e) => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); if (e.key === "Escape") setOverview((v) => !v); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);
  const variants = { initial: { opacity: 0, y: 20 }, enter: { opacity: 1, y: 0, transition: { duration: 0.35 } }, exit: { opacity: 0, y: -20, transition: { duration: 0.25 } } };
  return (
    <div className="min-h-screen w-full bg-[radial-gradient(70%_70%_at_30%_0%,#1b2735,transparent),linear-gradient(180deg,#0a0f1a,#0a0f1a_60%,#0d1320)] text-white pb-24">
      <Container className="pt-10 md:pt-16">
        <div className="flex items-center justify-between mb-6">
          <div className="space-y-1">
            <h1 className="text-xl md:text-2xl font-medium text-white/90">Luxeport • Land Tokenization</h1>
            <p className="text-white/60 text-sm">Web slide deck for onboarding Indian landowners</p>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => setOverview((v) => !v)} className="rounded-full bg-white/10 hover:bg-white/15 border border-white/20 px-3 py-1.5 text-sm" aria-label="Toggle overview">{overview ? "Close Overview" : "Overview"}</button>
            <button onClick={() => window.print()} className="rounded-full bg-white/10 hover:bg-white/15 border border-white/20 px-3 py-1.5 text-sm">Print / Save PDF</button>
          </div>
        </div>
        {!overview && (
          <div className="relative">
            <div className="absolute -top-10 right-0 text-sm text-white/60">Slide {idx + 1} / {slides.length}</div>
            <div className="flex items-center justify-between mb-3">
              <button onClick={() => go(-1)} className="inline-flex items-center gap-1 rounded-full bg-white/10 hover:bg-white/15 border border-white/20 px-3 py-1.5"><ChevronLeft className="h-4 w-4" /> Prev</button>
              <div className="flex items-center gap-1">
                {slides.map((s, i) => (
                  <motion.span key={s.id} className={`h-2.5 w-2.5 rounded-full bg-white/50 ${i === idx ? "bg-white" : ""}`} animate={i === idx ? "active" : "rest"} initial="rest" />
                ))}
              </div>
              <button onClick={() => go(1)} className="inline-flex items-center gap-1 rounded-full bg-white/10 hover:bg-white/15 border border-white/20 px-3 py-1.5">Next <ChevronRight className="h-4 w-4" /></button>
            </div>
            <AnimatePresence mode="wait">
              <motion.div key={idx} initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} exit={{opacity:0, y:-20}} transition={{duration:0.3}}>
                <Slide s={slides[idx]} />
              </motion.div>
            </AnimatePresence>
          </div>
        )}
        {overview && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {slides.map((s, i) => (
              <button key={s.id} onClick={() => { setIdx(i); setOverview(false); }} className="text-left" aria-label={`Open slide ${i + 1}`}>
                <div className="rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition p-5 h-full">
                  <div className="mb-2"><Pill>{s.tag}</Pill></div>
                  <div className="text-white font-semibold line-clamp-2">{i + 1}. {s.title}</div>
                  <div className="text-white/70 text-sm line-clamp-2">{s.subtitle}</div>
                  <ul className="mt-3 space-y-1 text-sm text-white/80 list-disc pl-4">
                    {s.bullets.slice(0,3).map((b, j) => (<li key={j} className="line-clamp-1">{b}</li>))}
                  </ul>
                </div>
              </button>
            ))}
          </div>
        )}
        <footer className="mt-10 text-center text-xs text-white/50">Tip: Replace this placeholder content with your final copy & images. Use the Print button above to export a clean PDF.</footer>
      </Container>
    </div>
  );
}
