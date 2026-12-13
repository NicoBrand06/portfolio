import { site } from "@/content/site";
import { Reveal } from "./Reveal";

export function Contact() {
  const links = [
    { label: "Email", value: site.email, href: `mailto:${site.email}` },
    { label: "LinkedIn", value: "nicholas-brand", href: site.linkedin },
    { label: "GitHub", value: "NicoBrand06", href: site.github },
    { label: "Resume", value: "PDF, 1 page", href: site.resume },
  ];
  return (
    <Reveal>
      <div className="relative mt-12 overflow-hidden rounded-[2rem] border border-line bg-card p-8 sm:p-12">
        <div
          aria-hidden="true"
          className="absolute -right-24 -top-24 size-80 rounded-full"
          style={{ background: "radial-gradient(circle, rgba(163,230,53,0.18), transparent 65%)" }}
        />
        <p className="relative max-w-xl text-lg leading-relaxed text-muted">
          I&apos;m looking for a product management internship. If you&apos;re hiring, want to talk
          shop or just beat my Paper Plane score, reach out.
        </p>
        <a
          href={`mailto:${site.email}`}
          className="text-gradient relative mt-6 inline-block font-display text-[clamp(1.5rem,6vw,3rem)] font-bold tracking-tight"
        >
          {site.email}
        </a>
        <ul className="relative mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}
                className="flex h-full flex-col rounded-2xl border border-line bg-bg/40 p-4 transition hover:border-cyan/60"
              >
                <span className="text-xs font-semibold uppercase tracking-wider text-accent-text">{l.label}</span>
                <span className="mt-1 font-medium">{l.value}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}
