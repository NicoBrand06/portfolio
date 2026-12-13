import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getGames } from "@/lib/games";
import { Prose } from "@/components/Prose";
import { Reveal } from "@/components/Reveal";

// Only Pocket Arcade has sub-pages (one per game).
export function generateStaticParams() {
  return getGames().map((g) => ({ slug: "pocket-arcade", game: g.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]/[game]">): Promise<Metadata> {
  const { game } = await params;
  const g = getGames().find((x) => x.slug === game);
  if (!g) return {};
  return { title: `${g.title} | Pocket Arcade`, description: g.hook, openGraph: { images: [g.cover] } };
}

export default async function GamePage({ params }: PageProps<"/work/[slug]/[game]">) {
  const { slug, game } = await params;
  if (slug !== "pocket-arcade") notFound();
  const games = getGames();
  const i = games.findIndex((g) => g.slug === game);
  if (i === -1) notFound();
  const g = games[i];
  const next = games[(i + 1) % games.length];

  return (
    <article className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="dot-grid absolute inset-x-0 top-0 -z-10 h-[36rem]" />
      <div className="mx-auto max-w-4xl px-5 pb-24 pt-10 sm:px-8 md:pt-16">
        <Link href="/work/pocket-arcade" className="inline-flex items-center gap-2 text-sm text-muted transition hover:text-fg">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M15 18l-6-6 6-6" />
          </svg>
          Pocket Arcade
        </Link>

        <Reveal>
          <p className="mt-8 text-sm font-semibold uppercase tracking-[0.12em] text-accent-text">Pocket Arcade · {g.status}</p>
          <h1 className="mt-3 font-display text-[clamp(2.5rem,6vw,4rem)] font-bold leading-[1.05] tracking-[-0.03em]">{g.title}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">{g.hook}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={g.play}
              target="_blank"
              rel="noopener"
              className="bg-gradient-accent inline-flex h-12 items-center gap-2 rounded-full px-6 font-bold text-[#04121a] transition hover:brightness-110"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M6 4l14 8-14 8z" />
              </svg>
              Play {g.title}
            </a>
            {g.repo && (
              <a
                href={g.repo}
                target="_blank"
                rel="noopener"
                className="inline-flex h-12 items-center rounded-full border border-line bg-card px-6 font-semibold transition hover:border-cyan/60"
              >
                PRD and code on GitHub
              </a>
            )}
          </div>
        </Reveal>

        <Reveal className="mt-10">
          <a href={g.play} target="_blank" rel="noopener" className="block overflow-hidden rounded-2xl border border-line" aria-label={`Play ${g.title}`}>
            <Image src={g.cover} alt={g.coverAlt} width={1200} height={800} priority sizes="(min-width: 896px) 832px, 100vw" className="h-auto w-full" />
          </a>
        </Reveal>

        <div className="mt-12">
          <Prose markdown={g.body} />
        </div>

        <Link
          href={`/work/pocket-arcade/${next.slug}`}
          className="group mt-20 flex items-center justify-between gap-6 rounded-3xl border border-line bg-card p-6 transition hover:border-cyan/60 sm:p-8"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-accent-text">Next game</p>
            <p className="mt-1 font-display text-2xl font-bold tracking-tight">{next.title}</p>
          </div>
          <svg className="shrink-0 transition group-hover:translate-x-1" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </Link>
      </div>
    </article>
  );
}
