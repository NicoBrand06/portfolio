import Image from "next/image";

// Drawn covers for projects that don't have screenshots yet.

export function RangeDayArt() {
  return (
    <div className="absolute inset-0 flex items-center justify-center gap-4 bg-[radial-gradient(circle_at_30%_20%,rgba(34,211,238,0.25),transparent_60%),linear-gradient(135deg,#0b1a2a,#0d2a22)] p-6">
      <div className="w-40 rounded-2xl border border-white/10 bg-white/5 p-3 text-white backdrop-blur">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-cyan">Busyness</p>
        <div className="mt-2 flex h-14 items-end gap-1" aria-hidden="true">
          {[30, 45, 70, 90, 60, 40, 25].map((h, i) => (
            <span key={i} className="flex-1 rounded-sm bg-gradient-to-t from-cyan to-lime" style={{ height: `${h}%` }} />
          ))}
        </div>
      </div>
      <div className="hidden w-44 space-y-2 sm:block" aria-hidden="true">
        {["Book a session", "Upcoming events", "Reserve gear"].map((t) => (
          <div key={t} className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium text-white/90">
            {t}
          </div>
        ))}
      </div>
      <span className="absolute bottom-3 right-3 rounded-md bg-black/50 px-2 py-1 text-[11px] text-white/80">Screenshots soon</span>
    </div>
  );
}

export function BrutalBlendsArt() {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(circle_at_70%_30%,rgba(239,68,68,0.35),transparent_55%),linear-gradient(135deg,#1a0d0a,#2a1208)]">
      <p className="font-display text-5xl font-bold uppercase tracking-tight text-white/90 sm:text-6xl">Brutal Blends</p>
      <span className="absolute bottom-3 right-3 rounded-md bg-black/50 px-2 py-1 text-[11px] text-white/80">Product photos soon</span>
    </div>
  );
}

export function LeanSixSigmaArt() {
  const steps = ["Define", "Measure", "Analyze", "Improve", "Control"];
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-[linear-gradient(135deg,#0f1624,#141b2e)] p-6">
      <ol className="flex flex-wrap items-center justify-center gap-2">
        {steps.map((s, i) => (
          <li key={s} className="flex items-center gap-2">
            <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-sm font-semibold text-white">
              <span className="text-gradient">{s[0]}</span>
              {s.slice(1)}
            </span>
            {i < steps.length - 1 && <span className="text-white/30" aria-hidden="true">›</span>}
          </li>
        ))}
      </ol>
    </div>
  );
}

export function ArcadeArt() {
  const shots = [
    { src: "/projects/paper-plane/title.webp", alt: "Paper Plane title screen" },
    { src: "/projects/pocket-tour/title.webp", alt: "Pocket Tour golf title screen" },
    { src: "/projects/pocket-drive/title.webp", alt: "Pocket Drive car game menu" },
  ];
  return (
    <div className="absolute inset-0 grid grid-cols-2 grid-rows-[3fr_2fr] gap-2 bg-[#1a1033] p-2">
      {shots.map((s, i) => (
        <div key={s.src} className={`relative overflow-hidden rounded-xl ${i === 0 ? "col-span-2" : ""}`}>
          <Image
            src={s.src}
            alt={s.alt}
            fill
            sizes={i === 0 ? "(min-width: 768px) 560px, 100vw" : "(min-width: 768px) 280px, 50vw"}
            className="object-cover transition duration-500 group-hover:scale-[1.04]"
          />
        </div>
      ))}
    </div>
  );
}

export function FlipSeakArt() {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(circle_at_75%_20%,rgba(163,230,53,0.28),transparent_55%),linear-gradient(135deg,#0a1f17,#0d2a1d)] p-5">
      <div className="w-full max-w-[15rem] rounded-2xl border border-white/10 bg-white/5 p-3.5 text-white backdrop-blur" aria-hidden="true">
        <div className="flex items-center justify-between">
          <span className="rounded-md bg-lime px-2 py-0.5 text-xs font-bold text-black">BUY</span>
          <span className="text-[11px] text-white/60">Example check</span>
        </div>
        <dl className="mt-3 grid grid-cols-2 gap-x-3 gap-y-1 text-[12px]">
          <dt className="text-white/60">Asking</dt>
          <dd className="text-right font-semibold">$60</dd>
          <dt className="text-white/60">Resells ~</dt>
          <dd className="text-right font-semibold">$140</dd>
          <dt className="text-white/60">Net profit</dt>
          <dd className="text-right font-semibold text-lime">+$52</dd>
        </dl>
        <p className="mt-2 text-[11px] text-white/50">57% under resale</p>
      </div>
    </div>
  );
}

export function TidyArt() {
  const lines = [
    ["resume_v11.pdf", "Career/Resumes"],
    ["Zoom.pkg", "_to_delete"],
    ["notes (1).txt", "_to_delete/duplicates"],
  ];
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(circle_at_20%_20%,rgba(34,211,238,0.22),transparent_55%),linear-gradient(135deg,#0b1220,#101a2c)] p-5">
      <div className="w-full max-w-[17rem] overflow-hidden rounded-xl border border-white/10 bg-black/60 font-mono text-[11px] leading-relaxed text-white/85" aria-hidden="true">
        <div className="flex gap-1.5 border-b border-white/10 px-3 py-2">
          <span className="size-2 rounded-full bg-white/25" />
          <span className="size-2 rounded-full bg-white/25" />
          <span className="size-2 rounded-full bg-white/25" />
        </div>
        <div className="space-y-0.5 p-3">
          <p><span className="text-cyan">$</span> tidy plan</p>
          {lines.map(([a, b]) => (
            <p key={a} className="truncate">
              <span className="text-white/60">{a}</span> <span className="text-lime">→</span> {b}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
