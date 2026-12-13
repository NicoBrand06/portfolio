"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { useEffect } from "react";
import { site } from "@/content/site";

const PAPER_PLANE_URL = "https://nicobrand06.github.io/paper-plane/";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};
const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } },
};

export function Hero() {
  const reduce = useReducedMotion();

  // Cursor-follow glow (fine pointers only)
  const mx = useMotionValue(-400);
  const my = useMotionValue(-400);
  const sx = useSpring(mx, { stiffness: 120, damping: 20, mass: 0.4 });
  const sy = useSpring(my, { stiffness: 120, damping: 20, mass: 0.4 });
  const glowX = useTransform(sx, (v) => v - 250);
  const glowY = useTransform(sy, (v) => v - 250);

  useEffect(() => {
    if (reduce || !window.matchMedia("(pointer: fine)").matches) return;
    const onMove = (e: PointerEvent) => {
      mx.set(e.clientX);
      my.set(e.clientY + window.scrollY);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduce, mx, my]);

  return (
    <section className="relative isolate -mt-18 overflow-hidden pt-18">
      {/* Background: dot grid, soft cyan glow, a few twinkles */}
      <div aria-hidden="true" className="dot-grid absolute inset-0 -z-10" />
      <div
        aria-hidden="true"
        className="absolute -right-40 -top-24 -z-10 size-[44rem] rounded-full"
        style={{ background: "radial-gradient(circle, rgba(34,211,238,var(--glow)) 0%, rgba(34,211,238,0) 65%)" }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 -z-10 hidden size-[500px] rounded-full md:block"
        style={{
          x: glowX,
          y: glowY,
          background: "radial-gradient(circle, rgba(163,230,53,0.10) 0%, rgba(163,230,53,0) 60%)",
        }}
      />
      <span aria-hidden="true" className="twinkle absolute left-[44%] top-[18%] size-1 rounded-full bg-cyan" />
      <span aria-hidden="true" className="twinkle absolute left-[50%] top-[78%] size-1.5 rounded-full bg-lime [animation-delay:1s]" />
      <span aria-hidden="true" className="twinkle absolute left-[9%] top-[88%] size-1 rounded-full bg-cyan [animation-delay:2s]" />

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-12 sm:px-8 md:pt-20 lg:grid-cols-[1.2fr_1fr] lg:gap-14 lg:pb-28">
        <motion.div variants={container} initial={reduce ? false : "hidden"} animate="show">
          <motion.p
            variants={item}
            className="text-sm font-semibold uppercase tracking-[0.12em] text-accent-text"
          >
            {site.school} · Aspiring PM
          </motion.p>
          <motion.h1
            variants={item}
            className="mt-5 font-display text-[clamp(2.75rem,7vw,4.75rem)] font-bold leading-[1.02] tracking-[-0.035em]"
          >
            I build stuff, then&nbsp;I <span className="text-gradient">ship&nbsp;it.</span>
          </motion.h1>
          <motion.p variants={item} className="mt-6 max-w-xl text-lg leading-relaxed text-muted sm:text-[19px]">
            Hi, I&apos;m Nico. I make browser games, co-founded a seasoning brand with my family, and built a
            barcode system that took inventory lookups from a minute to five seconds.
          </motion.p>
          <motion.div variants={item} className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/#work"
              className="bg-gradient-accent inline-flex h-13 items-center rounded-full px-7 font-bold text-[#04121a] transition hover:brightness-110"
            >
              See my projects
            </Link>
            <Link
              href="/#contact"
              className="inline-flex h-13 items-center rounded-full border border-line bg-card px-7 font-semibold transition hover:border-cyan/60"
            >
              Say hi
            </Link>
          </motion.div>
        </motion.div>

        <PlayCard reduce={!!reduce} />
      </div>
    </section>
  );
}

function PlayCard({ reduce }: { reduce: boolean }) {
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 30, rotate: -2 }}
      animate={reduce ? undefined : { opacity: 1, y: [0, -12, 0], rotate: [-2, 1, -2] }}
      transition={
        reduce
          ? undefined
          : {
              opacity: { duration: 0.7, delay: 0.3 },
              y: { duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.3 },
              rotate: { duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.3 },
            }
      }
      className="mx-auto w-full max-w-md rounded-3xl border border-line bg-card p-3.5 shadow-[0_30px_80px_var(--shadow)] backdrop-blur-sm lg:max-w-none"
    >
      <a
        href={PAPER_PLANE_URL}
        target="_blank"
        rel="noopener"
        className="group relative block aspect-[3/2] overflow-hidden rounded-2xl"
        aria-label="Play Paper Plane in a new tab"
      >
        <Image
          src="/projects/paper-plane/title.webp"
          alt="Paper Plane title screen: pixel art sunset over hills with Daily Flight, Hangar and Codex buttons"
          fill
          priority
          sizes="(min-width: 1024px) 460px, 90vw"
          className="object-cover transition duration-500 group-hover:scale-[1.03]"
        />
        <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-lg bg-slate-900/80 px-2.5 py-1 text-xs font-semibold text-white">
          <span className="size-2 rounded-full bg-lime" aria-hidden="true" />
          Live now
        </span>
      </a>
      <div className="flex items-center justify-between gap-4 px-1.5 pb-1 pt-4">
        <div>
          <p className="font-display text-lg font-bold">Paper Plane</p>
          <p className="mt-0.5 text-sm text-muted">One-button flyer. A run takes a minute.</p>
        </div>
        <a
          href={PAPER_PLANE_URL}
          target="_blank"
          rel="noopener"
          className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-fg px-5 text-[15px] font-semibold text-bg transition hover:opacity-90"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M6 4l14 8-14 8z" />
          </svg>
          Play now
        </a>
      </div>
    </motion.div>
  );
}
