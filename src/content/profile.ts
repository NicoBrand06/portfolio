// Experience, about and "currently building" content. Edit freely.

// highlight: true = full card on the timeline. false = compact row under "Earlier experience".
export const experience = [
  {
    org: "Wing & Barrel Ranch",
    highlight: true,
    role: "Operations & Inventory Intern",
    where: "Sonoma, CA",
    when: "Summer 2026",
    blurb: "1,000 acre private sporting and hospitality club.",
    points: [
      "Noticed item lookups were slow and built a barcode tracking system on my own. Lookups went from about 60 seconds to about 5.",
      "Tracked weekly cycle counts across $800K+ of inventory, 4,500+ SKUs and 7 locations, reaching about 98% accuracy.",
      "Audited 625 assets and about 200 transactions and traced the root causes of about $3,500 in discrepancies.",
    ],
  },
  {
    org: "Brutal Blends LLC",
    highlight: true,
    role: "Co-Founder & Operator",
    where: "Mill Valley, CA",
    when: "Mar 2026 to now",
    blurb: "Direct-to-consumer seasoning startup with my dad and brother.",
    points: [
      "Took a seasoning from idea to launch: product development, suppliers, labels, pricing and fulfillment.",
      "Built a COGS model across ingredients, packaging and shipping to price at about a 55% gross margin.",
      "Planning the next launch on TikTok Shop.",
    ],
  },
  {
    org: "Enbridgement",
    highlight: false,
    role: "Youth Enrichment Coach",
    where: "Mill Valley, CA",
    when: "Summer 2025",
    blurb: "",
    points: ["Taught woodworking and pickleball to kids."],
  },
  {
    org: "Lappert's Ice Cream",
    highlight: false,
    role: "Team Member",
    where: "Sausalito, CA",
    when: "2021 to 2023",
    blurb: "",
    points: [
      "Served 300+ customers a shift in a high-volume scoop shop during peak tourist season, handling transactions and preparing orders.",
      "Trained new staff and handled closing procedures.",
    ],
  },
  {
    org: "Superfly Kustomz",
    highlight: true,
    role: "Founder & Operator",
    where: "Mill Valley, CA",
    when: "2018 to 2021",
    blurb: "Custom painted sneakers.",
    points: ["Designed shoes to each customer's spec and sold 30+ pairs for $2,000+."],
  },
];

export const leadership = [
  { org: "Alpha Sigma Phi", role: "Brotherhood Chair & Head of Culinary Committee", detail: "Events for 90+ members" },
  { org: "Surfrider Foundation", role: "Volunteer since 2017", detail: "Organized coastal cleanups for 25+ student volunteers" },
  { org: "Cal Poly Investing Club", role: "Member", detail: "" },
  { org: "Cal Poly Product Management Club", role: "Member", detail: "" },
];

export const quickFacts = [
  { label: "From", value: "Mill Valley, CA" },
  { label: "Studying", value: "Industrial Technology & Packaging, Cal Poly, class of 2029" },
  { label: "Golf", value: "5.9 handicap" },
  { label: "Also into", value: "Investing, cooking, skiing, sporting clays, fishing" },
];

export const skills = {
  Product: ["User research", "PRDs", "RICE & MoSCoW", "Roadmapping", "North Star metrics", "Wireframing", "Lean Six Sigma"],
  Build: ["Claude Code", "Vercel", "GitHub", "Python", "SQL (basic)", "Excel (XLOOKUP, SUMIFS)", "SolidWorks", "ArtiosCAD"],
};

export const currentlyBuilding = [
  { title: "Product School final project", note: "Taking a B2B logistics product from problem to launch plan for my PM certification. Discovery is done.", status: "In progress" },
  { title: "Daily puzzles", note: "Wordle and Connections style brain teasers for Pocket Arcade.", status: "Planned" },
];
