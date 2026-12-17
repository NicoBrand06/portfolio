// Edit your personal info here. Every page reads from this file.
export const site = {
  name: "Nico Brand",
  fullName: "Nicholas Brand",
  tagline: "Cal Poly student building products people actually use.",
  location: "Mill Valley, CA",
  school: "Cal Poly SLO",
  email: "nrbrand@calpoly.edu",
  linkedin: "https://www.linkedin.com/in/nicholas-brand-404115252",
  github: "https://github.com/NicoBrand06",
  resume: "/resume.pdf",
  // Vercel sets this to the production domain at build time, so share links stay right after a rename.
  url: process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://portfolio-flax-five-6bj22dqzfb.vercel.app",
};

export const nav = [
  { href: "/#work", label: "Work" },
  { href: "/#experience", label: "Experience" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
];
