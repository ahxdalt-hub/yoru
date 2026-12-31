export const site = {
  name: "YORU",
  jp: "夜",
  meaning: "Night",
  title: "YORU (夜) — Independent work, made after dark",
  description:
    "YORU is the personal portfolio and digital identity of an independent maker — software products, brands and experiments, built carefully and shipped honestly.",
  tagline: "Independent work, made after dark.",
  // Placeholder contact details — update before going live.
  email: "hello@yoru.studio",
  // Placeholder production URL used for metadata and sitemap.
  url: "https://yoru.studio",
  timeZone: "Asia/Kolkata",
  timeLabel: "IST",
  nav: [
    { index: "01", label: "Home", href: "/" },
    { index: "02", label: "Work", href: "/work" },
    { index: "03", label: "About", href: "/about" },
    { index: "04", label: "Contact", href: "/contact" },
  ],
  principles: [
    {
      index: "01",
      title: "Useful over noisy",
      text: "Make things that earn their place. A feature that does not help someone do real work is decoration.",
    },
    {
      index: "02",
      title: "Focused by design",
      text: "One clear job, done well. Narrow scope is not a limitation — it is how small work holds up.",
    },
    {
      index: "03",
      title: "Honest about stage",
      text: "Prototypes are prototypes, concepts are concepts. Nothing is dressed up as traction it has not earned.",
    },
    {
      index: "04",
      title: "Craft after dark",
      text: "Details are the work. Type, motion, copy and code are one surface, not separate passes.",
    },
  ],
} as const;
