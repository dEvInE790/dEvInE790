"use client";
import { motion } from "framer-motion";
import { MEDIA } from "@/lib/media";
import { EVENT, whatsappUrl } from "@/lib/event";
import { Eyebrow, SplitHeading } from "./Reveal";

const ease = [0.16, 1, 0.3, 1] as const;

/* Temporary wordmarks — replace by setting MEDIA.sponsors in src/lib/media.ts */
function TribeWaveMark() {
  return (
    <svg viewBox="0 0 360 120" className="relative h-20 w-auto max-w-full sm:h-24" role="img" aria-label="TribeWave Records">
      <g fill="none" stroke="#ff2d8a" strokeWidth="6" strokeLinecap="round">
        <path d="M14 60 q12 -30 24 0 t24 0 t24 0 t24 0" />
        <path d="M14 82 q12 -18 24 0 t24 0 t24 0 t24 0" opacity=".5" />
      </g>
      <text x="128" y="62" fontFamily="var(--font-display)" fontSize="40" fill="#f4efe9" letterSpacing="2">TRIBEWAVE</text>
      <text x="130" y="90" fontFamily="var(--font-mono)" fontSize="15" fill="#ff2d8a" letterSpacing="9">RECORDS</text>
    </svg>
  );
}
export default function Sponsors() {
  const logo = MEDIA.sponsors.tribewave;
  return (
    <section id="sponsors" className="relative overflow-hidden px-4 py-24 sm:px-6 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <Eyebrow>Presented by</Eyebrow>
        <SplitHeading text="THE SOUND BEHIND THE NIGHT" accent="SOUND" className="font-display text-5xl uppercase leading-[0.95] sm:text-7xl" />
        <div className="mt-12 grid items-stretch gap-4 md:grid-cols-2">
          <motion.div
            className="border-anim group relative flex flex-col items-center justify-center gap-5 overflow-hidden rounded-3xl bg-ink-800/80 px-6 py-12"
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 1, ease }}
            whileHover={{ scale: 1.02 }}
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(255,45,138,.25),transparent_60%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            {logo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={logo} alt="TribeWave Records logo" className="relative h-20 w-auto max-w-full object-contain sm:h-24" />
            ) : (
              <TribeWaveMark />
            )}
            <div className="relative text-center">
              <p className="font-display text-xl uppercase tracking-wider">TribeWave Records</p>
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/45">Presents · Sound & Music</p>
            </div>
          </motion.div>

          <motion.div
            id="stage"
            className="relative flex scroll-mt-24 flex-col justify-center overflow-hidden rounded-3xl bg-blood px-6 py-10 text-white sm:px-10"
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 1, ease }}
          >
            <div className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-white/20 blur-3xl" />
            <p className="relative font-mono text-[11px] uppercase tracking-[0.3em] text-white/80">Hype men & artists</p>
            <p className="relative mt-2 font-graffiti text-5xl uppercase leading-none sm:text-6xl">Stage access available</p>
            <p className="relative mt-3 font-type text-white/90">Want a moment on the mic? Physical & online tickets available. Reach the team:</p>
            <div className="relative mt-6 flex flex-col gap-3">
              {EVENT.contacts.map((n) => (
                <div key={n} className="flex flex-wrap items-center gap-2">
                  <a
                    href={whatsappUrl(n, "Hi, I'd like stage access / tickets for VIBE OUT PARTY")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 font-display text-lg tracking-wider text-white transition-transform hover:scale-[1.03]"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                      <path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-3.3-.8-2.8-1.1-4.5-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.4.6-.5.5c-.2.2-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.2 1.4 2.5 1.6.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l2 .9c.3.2.5.2.6.4.1.1.1.7-.1 1.3z" />
                    </svg>
                    {n}
                  </a>
                  <a href={`tel:${n}`} className="rounded-full border border-white/50 px-4 py-3 font-display text-sm uppercase tracking-wider hover:bg-white/10">
                    Call
                  </a>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
