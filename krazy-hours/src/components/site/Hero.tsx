"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import PartyScene from "./PartyScene";
import Countdown from "./Countdown";
import SpotsCounter from "./SpotsCounter";
import { EVENT } from "@/lib/event";
import { useStatus } from "./useStatus";

const ease = [0.16, 1, 0.3, 1] as const;
// Fixed (not random) per-letter offsets so SSR and client match.
const SPIN = [-14, 9, -6, 12, -10, 7, -12, 5, -8, 11];

/** The flyer's "O": a ring with a star inside. */
function StarO() {
  return (
    <svg viewBox="0 0 100 100" className="inline-block h-[0.74em] w-[0.74em] align-[-0.02em]" aria-hidden>
      <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="15" />
      <path d="M50 22l7.9 17.6 19.2 1.9-14.5 12.9 4.2 18.9L50 63.4 33.2 73.3l4.2-18.9L22.9 41.5l19.2-1.9z" fill="none" stroke="currentColor" strokeWidth="7" strokeLinejoin="round" />
    </svg>
  );
}

function GraffitiWord({ word, start, className, glitch }: { word: string; start: number; className: string; glitch: boolean }) {
  return (
    <span className={`glitch flex items-end justify-center ${glitch ? "is-glitching" : ""} ${className}`} data-text={word.replace("*", "O")} aria-hidden>
      {word.split("").map((ch, i) => {
        const k = start + i;
        return (
          <motion.span
            key={i}
            className={`inline-block will-change-transform ${ch === " " ? "w-[0.28em]" : ""}`}
            initial={{ opacity: 0, y: "-60%", scale: 1.8, rotate: SPIN[k % SPIN.length], filter: "blur(14px)" }}
            animate={{ opacity: 1, y: "0%", scale: 1, rotate: SPIN[k % SPIN.length] / 8, filter: "blur(0px)" }}
            transition={{ duration: 0.75, ease, delay: 0.25 + k * 0.07 }}
          >
            {ch === "*" ? <StarO /> : ch}
          </motion.span>
        );
      })}
    </span>
  );
}

export default function Hero() {
  const { status } = useStatus();
  const capacity = status?.capacity ?? EVENT.capacity;
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const titleY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const titleScale = useTransform(scrollYProgress, [0, 1], [1, 0.85]);

  // Occasional glitch on the logotype
  const [glitch, setGlitch] = useState(false);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let t: ReturnType<typeof setTimeout>;
    const loop = (first = false) => {
      t = setTimeout(() => {
        setGlitch(true);
        setTimeout(() => setGlitch(false), 420);
        loop();
      }, first ? 2600 : 4000 + Math.random() * 4000);
    };
    loop(true);
    return () => clearTimeout(t);
  }, []);

  return (
    <section ref={ref} id="top" className="relative flex min-h-[100svh] items-center justify-center overflow-hidden">
      <PartyScene scrollY={scrollYProgress} />

      <motion.div
        className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center px-4 pb-28 pt-28 text-center sm:pb-32"
        style={{ y: titleY, opacity: titleOpacity, scale: titleScale }}
      >
        <motion.p
          className="mb-3 font-mono text-[10px] uppercase tracking-[0.45em] text-white/80 sm:text-xs"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          {EVENT.presenter} presents
        </motion.p>

        <h1 className="relative select-none" aria-label="Vibe Out Party">
          {/* pink light bursts behind the type */}
          <motion.span
            aria-hidden
            className="absolute left-1/2 top-1/2 -z-10 h-[140%] w-[120%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(255,45,138,.55),transparent)] blur-2xl"
            initial={{ opacity: 0, scale: 0.4 }}
            animate={{ opacity: [0, 1, 0.45, 0.8, 0.5], scale: [0.4, 1.15, 1, 1.05, 1] }}
            transition={{ duration: 1.6, delay: 0.5, times: [0, 0.25, 0.5, 0.75, 1] }}
          />
          <span className="block font-graffiti leading-[0.86]">
            <GraffitiWord word="VIBE *UT" start={0} glitch={glitch} className="spray-text text-[clamp(3.7rem,17vw,11.5rem)]" />
            <GraffitiWord word="PARTY" start={8} glitch={glitch} className="spray-text text-[clamp(3.7rem,17vw,11.5rem)]" />
          </span>
        </h1>

        <motion.p
          className="mt-4 font-type text-2xl uppercase tracking-[0.12em] text-white sm:text-4xl"
          initial={{ opacity: 0, letterSpacing: "0.5em" }}
          animate={{ opacity: 1, letterSpacing: "0.12em" }}
          transition={{ duration: 1.2, delay: 1.0, ease }}
        >
          10PM <span className="text-blood">Till</span> Dawn
        </motion.p>

        <motion.div
          className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 font-display text-lg uppercase tracking-wider sm:text-2xl"
          initial="hidden"
          animate="show"
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 1.25 } } }}
        >
          {[EVENT.dayLabel, "•", EVENT.dateLabel].map((t, i) => (
            <motion.span
              key={i}
              className={t === "•" ? "text-blood" : "text-white/90"}
              variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } } }}
            >
              {t}
            </motion.span>
          ))}
        </motion.div>

        <motion.p
          className="mt-2 font-type text-sm uppercase tracking-wide text-white/75 sm:text-base"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.45 }}
        >
          {EVENT.venue} · {EVENT.area}
        </motion.p>

        <motion.div
          className="mt-5 animate-pulse-red rounded-md border border-blood bg-blood/15 px-4 py-2 font-display text-sm uppercase tracking-[0.25em] text-white sm:text-base"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 1.5, ease }}
        >
          ⚠ Only {capacity} online spots
        </motion.div>

        <motion.div
          className="mt-7"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.65, ease }}
        >
          <Countdown />
        </motion.div>

        <motion.div
          className="mt-8 flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.85, ease }}
        >
          <a href="#register" className="btn btn-red w-full sm:w-auto">
            Book your ticket
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden>
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
          <a href="#details" className="btn btn-ghost w-full sm:w-auto">
            View event details
          </a>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.1 }} className="mt-6">
          <SpotsCounter />
        </motion.div>
      </motion.div>

      <motion.a
        href="#details"
        aria-label="Scroll to details"
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-white/50 sm:flex"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.4 }}
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.4em]">Scroll</span>
        <span className="relative h-10 w-px overflow-hidden bg-white/15">
          <span className="absolute inset-x-0 top-0 h-1/2 bg-blood" style={{ animation: "scan 1.6s ease-in-out infinite" }} />
        </span>
      </motion.a>
    </section>
  );
}
