import Image from "next/image";
import Link from "next/link";
import { getGames } from "@/lib/games";
import { Reveal } from "./Reveal";

function PlayIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M6 4l14 8-14 8z" />
    </svg>
  );
}

export function GamesSection() {
  const games = getGames();
  return (
    <section className="mt-14">
      <h2 className="font-display text-3xl font-bold tracking-tight">The games</h2>
      <p className="mt-2 text-muted">Every one is free and runs in your browser. Tap Play and you&apos;re in.</p>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        {games.map((g, i) => (
          <Reveal key={g.slug} delay={i * 0.05} className={i === 0 ? "sm:col-span-2" : ""}>
            <div className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-card transition hover:border-cyan/50">
              <a
                href={g.play}
                target="_blank"
                rel="noopener"
                className={`relative block overflow-hidden ${i === 0 ? "aspect-[16/9]" : "aspect-[3/2]"}`}
                aria-label={`Play ${g.title} in a new tab`}
              >
                <Image
                  src={g.cover}
                  alt={g.coverAlt}
                  fill
                  sizes={i === 0 ? "(min-width: 896px) 832px, 100vw" : "(min-width: 640px) 410px, 100vw"}
                  className="object-cover transition duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-lg bg-slate-900/80 px-2.5 py-1 text-xs font-semibold text-white">
                  <span className={`size-2 rounded-full ${g.status.startsWith("Playable") ? "bg-lime" : "bg-amber-400"}`} aria-hidden="true" />
                  {g.status}
                </span>
              </a>
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <h3 className={`font-display font-bold tracking-tight ${i === 0 ? "text-3xl" : "text-2xl"}`}>{g.title}</h3>
                <p className="mt-2 flex-1 leading-relaxed text-muted">{g.hook}</p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href={g.play}
                    target="_blank"
                    rel="noopener"
                    className="bg-gradient-accent inline-flex h-11 items-center gap-2 rounded-full px-5 font-bold text-[#04121a] transition hover:brightness-110"
                  >
                    <PlayIcon />
                    Play
                  </a>
                  <Link
                    href={`/work/pocket-arcade/${g.slug}`}
                    className="inline-flex h-11 items-center rounded-full border border-line px-5 font-semibold transition hover:border-cyan/60"
                  >
                    Read the case study
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
