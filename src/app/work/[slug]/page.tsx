import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, getProjects } from "@/lib/projects";
import { Prose } from "@/components/Prose";
import { Reveal } from "@/components/Reveal";
import { GamesSection } from "@/components/GamesSection";

export function generateStaticParams() {
  return getProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return { title: p.title, description: p.hook, openGraph: p.cover ? { images: [p.cover] } : undefined };
}

export default async function CaseStudy({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const projects = getProjects();
  const i = projects.findIndex((p) => p.slug === slug);
  if (i === -1) notFound();
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];

  const meta = [
    { label: "Role", value: p.role },
    { label: "When", value: p.when },
    { label: "Status", value: p.status },
  ].filter((m) => m.value);

  return (
    <article className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="dot-grid absolute inset-x-0 top-0 -z-10 h-[36rem]" />
      <div className="mx-auto max-w-4xl px-5 pb-24 pt-10 sm:px-8 md:pt-16">
        <Link href="/#work" className="inline-flex items-center gap-2 text-sm text-muted transition hover:text-fg">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M15 18l-6-6 6-6" />
          </svg>
          All projects
        </Link>

        <Reveal>
          <ul className="mt-8 flex flex-wrap gap-2">
            {p.tags.map((t) => (
              <li key={t} className="rounded-full border border-line bg-card px-3 py-1 text-xs font-medium">
                {t}
              </li>
            ))}
          </ul>
          <h1 className="mt-5 font-display text-[clamp(2.5rem,6vw,4rem)] font-bold leading-[1.05] tracking-[-0.03em]">
            {p.title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">{p.hook}</p>

          <dl className="mt-8 grid grid-cols-2 gap-4 border-y border-line py-5 sm:grid-cols-3">
            {meta.map((m) => (
              <div key={m.label}>
                <dt className="text-xs font-semibold uppercase tracking-wider text-accent-text">{m.label}</dt>
                <dd className="mt-1 text-[15px]">{m.value}</dd>
              </div>
            ))}
          </dl>

          {p.links.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-3">
              {p.links.map((l, k) => (
                <a
                  key={l.href}
                  href={l.href}
                  target="_blank"
                  rel="noopener"
                  className={
                    k === 0
                      ? "bg-gradient-accent inline-flex h-12 items-center rounded-full px-6 font-bold text-[#04121a] transition hover:brightness-110"
                      : "inline-flex h-12 items-center rounded-full border border-line bg-card px-6 font-semibold transition hover:border-cyan/60"
                  }
                >
                  {l.label}
                </a>
              ))}
            </div>
          )}
        </Reveal>

        {p.slug === "pocket-arcade" && <GamesSection />}

        {p.gallery.length > 0 && (
          <Reveal className="mt-10">
            <div className={`grid gap-3 sm:gap-4 ${p.gallery.length > 1 ? "grid-cols-2 sm:grid-cols-12" : ""}`}>
              {p.gallery.map((g, k) => (
                <figure key={g.src} className={galleryItemClass(p.gallery, k)}>
                  <div className="overflow-hidden rounded-2xl border border-line bg-card">
                    <Image
                      src={g.src}
                      alt={g.alt}
                      width={g.w ?? 1600}
                      height={g.h ?? 1000}
                      sizes={k === 0 ? "(min-width: 896px) 832px, 100vw" : "(min-width: 896px) 420px, 50vw"}
                      className="h-auto w-full"
                      priority={k === 0}
                    />
                  </div>
                  {g.caption && <figcaption className="mt-2 text-sm text-muted">{g.caption}</figcaption>}
                </figure>
              ))}
            </div>
          </Reveal>
        )}

        <div className="mt-12">
          <Prose markdown={p.body} />
        </div>

        <Link
          href={`/work/${next.slug}`}
          className="group mt-20 flex items-center justify-between gap-6 rounded-3xl border border-line bg-card p-6 transition hover:border-cyan/60 sm:p-8"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-accent-text">Next project</p>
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

type GalleryItem = { w?: number; h?: number };

// Wide shots span the row; phone screenshots sit 3 or 4 across so they don't tower over the page.
function galleryItemClass(gallery: GalleryItem[], k: number) {
  if (gallery.length < 2) return "";
  if (gallery.length > 2 && k === 0) return "col-span-2 sm:col-span-12";
  const isPortrait = (g: GalleryItem) => (g.h ?? 0) > (g.w ?? 0);
  const portraits = gallery.filter((g, i) => i > 0 && isPortrait(g)).length;
  if (isPortrait(gallery[k]) && portraits >= 3) return portraits >= 4 ? "sm:col-span-3" : "sm:col-span-4";
  return "sm:col-span-6";
}
