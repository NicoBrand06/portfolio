import Image from "next/image";
import { quickFacts, skills } from "@/content/profile";

const photos = [
  { src: "/photos/golf.webp", alt: "Nico teeing off at Morro Bay Golf Course", caption: "Morro Bay Golf Course", w: 665, h: 887 },
  { src: "/photos/race.webp", alt: "Nico and a friend with finisher medals after the SLO Half Marathon", caption: "SLO Half Marathon", w: 768, h: 1024 },
  { src: "/photos/donation.webp", alt: "Nico and a friend dropping off bags of toys for Toys for Tots", caption: "Toys for Tots drop-off with Wing & Barrel Ranch", w: 768, h: 1024 },
];
import { Reveal } from "./Reveal";

export function About() {
  return (
    <div className="mt-12 max-w-4xl">
      <Reveal>
        <div className="space-y-5 text-lg leading-relaxed">
          <p>
            I&apos;m an Industrial Technology and Packaging student at Cal Poly, and I want to be a product manager. I
            like finding the small annoying problem in a process and building the fix myself, whether that&apos;s a
            barcode system, a game or a yogurt pouch.
          </p>
          <p className="text-muted">
            I grew up in Mill Valley. I&apos;ve done beach cleanups with Surfrider since 2017, I run brotherhood events
            and the culinary committee at Alpha Sigma Phi, and I&apos;m taking Product School courses on the side. When
            I&apos;m not building something, I&apos;m probably on a golf course.
          </p>
        </div>

        <ul className="mt-8 grid grid-cols-3 gap-3 sm:gap-4" aria-label="Outside of work">
          {photos.map((ph) => (
            <li key={ph.src}>
              <figure>
                <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-line bg-card">
                  <Image src={ph.src} alt={ph.alt} fill sizes="(min-width: 768px) 290px, 33vw" className="object-cover" />
                </div>
                <figcaption className="mt-2 text-xs leading-snug text-muted sm:text-sm">{ph.caption}</figcaption>
              </figure>
            </li>
          ))}
        </ul>

        <dl className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {quickFacts.map((f) => (
            <div key={f.label} className="rounded-2xl border border-line bg-card p-4">
              <dt className="text-xs font-semibold uppercase tracking-wider text-accent-text">{f.label}</dt>
              <dd className="mt-1 text-[15px]">{f.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-8 space-y-4">
          {Object.entries(skills).map(([group, items]) => (
            <div key={group}>
              <p className="text-sm font-semibold text-muted">{group}</p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {items.map((s) => (
                  <li key={s} className="rounded-full border border-line px-3 py-1.5 text-sm">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Reveal>
    </div>
  );
}
