"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { useEffect } from "react";
import { site } from "@/content/site";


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

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-12 sm:px-8 md:pt-20 lg:grid-cols-[1.15fr_1fr] lg:gap-24 lg:pb-28">
        <motion.div variants={container} initial={reduce ? false : "hidden"} animate="show">
          <motion.p
            variants={item}
            className="text-sm font-semibold uppercase tracking-[0.12em] text-accent-text"
          >
            {site.school} · Future product manager
          </motion.p>
          <motion.h1
            variants={item}
            className="mt-5 font-display text-[clamp(2.6rem,6.4vw,4.5rem)] font-bold leading-[1.03] tracking-[-0.035em]"
          >
            I build products from <span className="text-gradient">problem to&nbsp;launch.</span>
          </motion.h1>
          <motion.div variants={item} className="mt-6 max-w-xl space-y-4 text-lg leading-relaxed text-muted sm:text-[19px]">
            <p>
              I&apos;m Nico. I study Industrial Technology and Packaging at Cal Poly and I&apos;m working toward
              product management.
            </p>
            <p>
              I&apos;m running a beta of{" "}
              <Link href="/work/rangeday" className="font-medium text-fg underline decoration-cyan/60 underline-offset-4 hover:decoration-cyan">
                RangeDay
              </Link>
              , a booking app for sporting clubs, and co-running{" "}
              <Link href="/work/brutal-blends" className="font-medium text-fg underline decoration-cyan/60 underline-offset-4 hover:decoration-cyan">
                Brutal Blends
              </Link>
              , a seasoning startup, with my dad and brother. Last summer I built the barcode inventory system at
              Wing &amp; Barrel Ranch.
            </p>
          </motion.div>
          <motion.div variants={item} className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/#work"
              className="bg-gradient-accent inline-flex h-13 items-center rounded-full px-7 font-bold text-[#04121a] transition hover:brightness-110"
            >
              See my work
            </Link>
            <a
              href={site.resume}
              className="inline-flex h-13 items-center gap-2 rounded-full border border-line bg-card px-7 font-semibold transition hover:border-cyan/60"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 3v12M7 10l5 5 5-5M5 21h14" />
              </svg>
              Resume
            </a>
          </motion.div>
        </motion.div>

        <Portrait reduce={!!reduce} />
      </div>
    </section>
  );
}

// "What I'm doing now" list. Update it every month or two.
const now = {
  updated: "Dec 2026",
  items: [
    { text: "Running the RangeDay beta", href: "/work/rangeday" },
    { text: "Getting Brutal Blends ready for TikTok Shop", href: "/work/brutal-blends" },
    { text: "Finishing my Lean Six Sigma Green Belt" },
    { text: "Taking Product School courses" },
    { text: "Playtesting Pocket Arcade with friends", href: "/work/pocket-arcade" },
  ],
};

function Portrait({ reduce }: { reduce: boolean }) {
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto w-full max-w-md lg:max-w-none"
    >
      <div className="relative overflow-hidden rounded-[2rem] border border-line bg-card shadow-[0_30px_80px_var(--shadow)]">
        <Image
          src="/photos/headshot.webp"
          alt="Nico Brand in a suit in front of the Cal Poly sign at sunset"
          width={900}
          height={1200}
          priority
          sizes="(min-width: 1024px) 440px, 90vw"
          className="aspect-[4/5] h-auto w-full object-cover object-top"
        />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/70 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3 text-white">
          <div>
            <p className="font-display text-xl font-bold">Nico Brand</p>
            <p className="text-sm text-white/80">ITP at Cal Poly SLO, class of 2029</p>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold backdrop-blur">
            <span className="size-2 rounded-full bg-lime" aria-hidden="true" />
            Open to PM internships
          </span>
        </div>
      </div>

      <motion.div
        initial={reduce ? false : { opacity: 0, x: -16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="mt-4 rounded-2xl border border-line bg-bg/85 p-5 backdrop-blur-md lg:absolute lg:-left-20 lg:top-10 lg:mt-0 lg:w-72 lg:shadow-[0_12px_40px_var(--shadow)]"
      >
        <div className="flex items-center justify-between gap-3">
          <p className="font-display text-base font-bold">What I&apos;m doing now</p>
          <p className="text-xs text-muted">{now.updated}</p>
        </div>
        <ul className="mt-3 space-y-2.5">
          {now.items.map((n) => (
            <li key={n.text} className="flex gap-2.5 text-[14px] leading-snug">
              <span aria-hidden="true" className="mt-[7px] size-1.5 shrink-0 rounded-full bg-gradient-to-r from-cyan to-lime" />
              {n.href ? (
                <Link href={n.href} className="hover:text-accent-text">
                  {n.text}
                </Link>
              ) : (
                <span>{n.text}</span>
              )}
            </li>
          ))}
        </ul>
      </motion.div>
    </motion.div>
  );
}
