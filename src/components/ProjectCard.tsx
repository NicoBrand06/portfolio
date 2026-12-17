"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import type { Project } from "@/lib/projects";
import type { ReactNode } from "react";

const sizeClass = {
  large: "md:col-span-2 md:row-span-2",
  wide: "md:col-span-2",
  small: "",
};

export function ProjectCard({ project, art }: { project: Project; art?: ReactNode }) {
  const reduce = useReducedMotion();
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const rotateX = useSpring(useTransform(ry, [-0.5, 0.5], [4, -4]), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useTransform(rx, [-0.5, 0.5], [-4, 4]), { stiffness: 200, damping: 20 });

  function onMove(e: React.PointerEvent<HTMLDivElement>) {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    rx.set((e.clientX - r.left) / r.width - 0.5);
    ry.set((e.clientY - r.top) / r.height - 0.5);
  }
  function onLeave() {
    rx.set(0);
    ry.set(0);
  }

  const large = project.size === "large";

  return (
    <motion.div
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={reduce ? undefined : { rotateX, rotateY, transformPerspective: 900 }}
      whileHover={reduce ? undefined : { y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
      className={`group relative min-w-0 ${sizeClass[project.size]}`}
    >
      <div
        aria-hidden="true"
        className="bg-gradient-accent pointer-events-none absolute -inset-px rounded-[26px] opacity-0 blur-md transition-opacity duration-300 group-hover:opacity-40"
      />
      <Link
        href={`/work/${project.slug}`}
        className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-bg transition-colors group-hover:border-cyan/50"
      >
        <div className="absolute inset-0 bg-card" aria-hidden="true" />
        <div
          className={`relative overflow-hidden ${
            large
              ? "aspect-[16/10] md:aspect-auto md:flex-1"
              : project.size === "wide"
                ? "aspect-[16/9] md:aspect-auto md:min-h-56 md:flex-1"
                : "aspect-[16/10] md:aspect-auto md:min-h-40 md:flex-1"
          }`}
        >
          {art ? (
            art
          ) : project.cover ? (
            <Image
              src={project.cover}
              alt={project.coverAlt}
              fill
              sizes={large ? "(min-width: 768px) 560px, 100vw" : "(min-width: 768px) 560px, 100vw"}
              className="object-cover object-left-top transition duration-500 group-hover:scale-[1.04]"
            />
          ) : null}
        </div>
        <div className="relative flex flex-col gap-3 p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
            <h3 className={`min-w-0 font-display font-bold tracking-tight ${large ? "text-3xl" : "text-xl"}`}>{project.title}</h3>
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-line px-2.5 py-1 text-xs font-medium text-muted">
              <span
                aria-hidden="true"
                className={`size-1.5 rounded-full ${project.status === "Finished" ? "bg-cyan" : "bg-lime"}`}
              />
              {project.status}
            </span>
          </div>
          <p className={`text-muted ${large ? "text-base sm:text-lg" : "text-[15px]"} leading-relaxed`}>{project.hook}</p>
          <div className="mt-1 flex flex-wrap gap-2">
            {project.tags.map((t) => (
              <span key={t} className="rounded-full bg-fg/[0.06] px-2.5 py-1 text-xs font-medium text-fg/80">
                {t}
              </span>
            ))}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
