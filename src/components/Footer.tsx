import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>
          {site.fullName}, {site.school}
        </p>
        <p>Designed and built by Nico with Next.js.</p>
      </div>
    </footer>
  );
}
