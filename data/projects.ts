export interface ProjectFact {
  label: string;
  value: string;
}

export interface ProjectPoint {
  title: string;
  text: string;
}

export interface ProjectShot {
  src: string;
  alt: string;
  caption: string;
  label?: string;
}

export interface ProjectGalleryItem {
  src: string;
  alt: string;
  caption: string;
}

export interface Project {
  slug: string;
  index: string;
  name: string;
  jp: string;
  discipline: string;
  category: string;
  status: string;
  period: string;
  url: string;
  domain: string;
  summary: string;
  statement: string;
  role: string;
  audience: string;
  positioning: string;
  overview: string[];
  objectives: ProjectPoint[];
  designDirection: ProjectPoint[];
  development: ProjectPoint[];
  experience: ProjectPoint[];
  facts: ProjectFact[];
  tech: string[];
  reflection: string;
  cover: string;
  coverAlt: string;
  preview: string;
  accent: string;
  shots: ProjectShot[];
  gallery?: ProjectGalleryItem[];
}

export const projects: Project[] = [
  {
    slug: "caelmont",
    index: "01",
    name: "Caelmont",
    jp: "社",
    discipline: "Venture studio · Brand site",
    category: "Company & Brand",
    status: "Live",
    period: "Ongoing",
    url: "https://caelmont-in.vercel.app",
    domain: "caelmont-in.vercel.app",
    summary:
      "The public face of an independent technology company — one house, several ventures.",
    statement: "Independent software products and ventures.",
    role: "Brand direction, editorial design & build",
    audience:
      "Partners, early users and anyone curious about the companies being built.",
    positioning:
      "An independent technology company building focused software products and ventures — each one shipped as its own brand.",
    overview: [
      "CAELMONT is the parent brand for an independent software company. It presents the company as one house with a small portfolio of ventures, each developed and named separately rather than folded into a single sprawling platform.",
      "The site sets out who the company is, what it is building, the principles every venture is held to, and how to make contact. Three ventures are shown on the homepage — VEYRA, PROSVENTA and PIXORA — alongside a portfolio count of four, with Fovea living on its own product domain.",
    ],
    objectives: [
      {
        title: "One house, many brands",
        text: "Give the portfolio a coherent identity without flattening each venture into a feature of a single platform.",
      },
      {
        title: "State stage honestly",
        text: "In development and early exploration are labelled plainly. Nothing is dressed up as traction it has not earned.",
      },
      {
        title: "Publish the standard",
        text: "Put the principles in public — useful over noisy, focused products, technology with purpose — so every venture is held to the same filter.",
      },
    ],
    designDirection: [
      {
        title: "Warm editorial restraint",
        text: "A warm near-white canvas, a black grotesk and an italic serif voice, thin rules and a numbered section system.",
      },
      {
        title: "Brand architecture made legible",
        text: "Venture cards pair a name, a one-line proposition, a category and a status. The rotated C monogram anchors the company identity.",
      },
      {
        title: "Dark chapters for emphasis",
        text: "The philosophy and contact sections invert to near-black with muted gold accents, giving the long page a clear rhythm.",
      },
    ],
    development: [
      {
        title: "A complete company site",
        text: "Homepage, brands, about, approach, updates, contact and privacy routes are built as one responsive Next.js site.",
      },
      {
        title: "Venture index",
        text: "Each venture card links into its section on the brands page, with a status pill, confirmed capabilities and a current-product note.",
      },
      {
        title: "Quiet interactions",
        text: "A sticky header, a rotating monogram on the wordmark and restrained hover states keep the tone corporate rather than flashy.",
      },
    ],
    experience: [
      {
        title: "Homepage story",
        text: "Hero, who-we-are, the venture portfolio, philosophy, approach and contact in a single editorial scroll.",
      },
      {
        title: "Venture cards",
        text: "VEYRA, PROSVENTA and PIXORA are each framed with audience, proposition, status and an explore link; a portfolio counter lists four ventures in total.",
      },
      {
        title: "Brands & approach pages",
        text: "A deeper portfolio view and a page of the six principles that act as a filter for every product decision.",
      },
    ],
    facts: [
      { label: "Type", value: "Company website" },
      { label: "Status", value: "Live" },
      { label: "Portfolio", value: "Four ventures, one house" },
      { label: "Domain", value: "caelmont-in.vercel.app" },
    ],
    tech: [
      "Next.js",
      "Brands, about, approach, updates, contact & privacy routes",
      "Responsive navigation with mobile menu",
    ],
    reflection:
      "Caelmont is the frame around the rest of the work: a test of whether several independent products can share one standard without diluting their identities. It is where brand architecture, voice and restraint had to work together across a whole company rather than a single page.",
    cover: "/media/work/caelmont.jpg",
    coverAlt: "Minimalist monochrome architecture with clean geometric lines",
    preview: "/media/work/preview-caelmont.jpg",
    accent: "#1b8a99",
    shots: [
      {
        src: "/media/work/preview-caelmont.jpg",
        alt: "The Caelmont homepage showing the wordmark over a teal architectural photograph",
        caption: "Homepage — the CAELMONT wordmark over its architectural hero.",
        label: "Homepage",
      },
      {
        src: "/media/work/caelmont/brands.jpg",
        alt: "Caelmont brands page headed 'Four ventures. One standard.'",
        caption: "The brands page — four ventures, one standard.",
        label: "Brands",
      },
      {
        src: "/media/work/caelmont/venture.jpg",
        alt: "Caelmont homepage section 'What we're building' with the Veyra venture card",
        caption: "The venture index on the homepage.",
        label: "Ventures",
      },
      {
        src: "/media/work/caelmont/philosophy.jpg",
        alt: "Caelmont philosophy section in near-black with the line 'Software should solve a real problem for a real person.'",
        caption: "The philosophy chapter inverts to near-black.",
        label: "Philosophy",
      },
      {
        src: "/media/work/caelmont/approach.jpg",
        alt: "Caelmont approach page headed 'How CAELMONT builds' with three counters",
        caption: "The approach page — six principles, one filter, zero hype features.",
        label: "Approach",
      },
    ],
  },
  {
    slug: "clientflow",
    index: "02",
    name: "ClientFlow",
    jp: "流",
    discipline: "Digital product · Storefront",
    category: "Digital Product",
    status: "Live product",
    period: "Ongoing",
    url: "https://client-flow-inky.vercel.app",
    domain: "client-flow-inky.vercel.app",
    summary:
      "An outreach kit that hands an Indian freelancer the exact words, in six ready-to-use files.",
    statement: "Steady clients, not another cold month.",
    role: "Product direction, copy, interface design & build",
    audience:
      "Indian freelancers and small studios who do client work for local businesses.",
    positioning:
      "A practical client-acquisition toolkit — six ready-to-use files for ₹299, with a free sample to read first.",
    overview: [
      "ClientFlow is a digital product for Indian freelancers and small studios: a complete client-acquisition kit delivered as six files in one download — a 66-page handbook with 20 cold email templates, 10 WhatsApp and LinkedIn scripts, a four-step follow-up system, four editable proposals, a 15-column lead tracker and a quick-start guide.",
      "The storefront is built around a single purchase. A free sample PDF is offered without a signup, pricing is a one-time ₹299, and checkout is handled by Razorpay with a 30-day download window and a recovery page for lost links.",
    ],
    objectives: [
      {
        title: "Make outreach usable today",
        text: "Every file is written to be opened, edited and sent — no theory chapters, no filler.",
      },
      {
        title: "Sell one product clearly",
        text: "One price, one job and one repeated path to checkout, with a persistent purchase bar that never shouts.",
      },
      {
        title: "Remove the risk of buying blind",
        text: "The free sample shows a complete template, a WhatsApp script, the follow-up system in brief and the week-one plan.",
      },
    ],
    designDirection: [
      {
        title: "Warm editorial storefront",
        text: "A cream and clay palette, a serif headline voice, generous whitespace and a persistent purchase bar that keeps the offer visible.",
      },
      {
        title: "The product is the hero",
        text: "A dark file carousel and stacked cards show the actual six files — handbook, emails, proposals, tracker — so the buyer can see what they get.",
      },
      {
        title: "Copy as interface",
        text: "The page answers objections in order: what's inside, the route, who it's for, the free sample, the FAQ and the price.",
      },
    ],
    development: [
      {
        title: "Built for a single transaction",
        text: "A header CTA and a bottom purchase bar keep the ₹299 offer one click away from any scroll position.",
      },
      {
        title: "Checkout & delivery",
        text: "Payments are handled by Razorpay for UPI and cards. The confirmation page shows a download link that stays active for 30 days, with support and a recovery page if the link is lost.",
      },
      {
        title: "Supporting routes",
        text: "Free sample, guides, support, contact, recovery, refund policy, FAQ, privacy and terms pages round out the storefront.",
      },
    ],
    experience: [
      {
        title: "20 cold email templates",
        text: "Each template carries an audience, use case, checklist and filled example — plus when not to send it.",
      },
      {
        title: "10 DM scripts",
        text: "Five WhatsApp and five LinkedIn first-touch scripts, with reply handling and a one-follow-up rule.",
      },
      {
        title: "Four-step follow-up system",
        text: "Word-for-word messages for the initial touch, a useful nudge at +3 business days, an easy exit and a close-the-loop goodbye.",
      },
      {
        title: "Four editable proposals & a lead tracker",
        text: "Website, SEO, social and Shopify proposals with ten fixed sections; a 15-column tracker with status dropdowns, overdue flags and a dashboard.",
      },
      {
        title: "Free sample",
        text: "One designed PDF with a full template, a WhatsApp script and the follow-up system in brief — no email gate.",
      },
    ],
    facts: [
      { label: "Type", value: "Digital product storefront" },
      { label: "Status", value: "Live product" },
      { label: "Price", value: "₹299 one-time" },
      { label: "Delivery", value: "Six files · instant download" },
    ],
    tech: [
      "Next.js",
      "Razorpay checkout — UPI and cards",
      "PDF, DOCX, XLSX and Markdown deliverables",
      "30-day download link with a recovery page",
    ],
    reflection:
      "ClientFlow is the most commercially framed project in the archive: a product built to be bought, not just admired. It pushed the writing, the offer and the checkout to carry the same weight as the visual design.",
    cover: "/media/work/clientflow.jpg",
    coverAlt: "A dimly lit desk with a laptop, notebook and pen",
    preview: "/media/work/preview-clientflow.jpg",
    accent: "#c1502e",
    shots: [
      {
        src: "/media/work/preview-clientflow.jpg",
        alt: "The ClientFlow homepage with the headline 'Steady clients, not another cold month.'",
        caption: "Homepage — the offer, the proof and the price in one scroll.",
        label: "Homepage",
      },
      {
        src: "/media/work/clientflow/inside.jpg",
        alt: "ClientFlow 'What's inside' section listing the six kit files",
        caption: "What's inside — six files, one job.",
        label: "The kit",
      },
      {
        src: "/media/work/clientflow/files.jpg",
        alt: "Dark carousel showing the ClientFlow handbook, template, proposal and tracker files",
        caption: "Every file shown as it actually arrives.",
        label: "Files",
      },
      {
        src: "/media/work/clientflow/sample.jpg",
        alt: "ClientFlow free sample page with a download button and 'Inside the sample' panel",
        caption: "The free sample — one full template, no signup.",
        label: "Free sample",
      },
    ],
  },
  {
    slug: "abibas",
    index: "03",
    name: "Abibas",
    jp: "香",
    discipline: "Brand & commerce · Prototype",
    category: "Brand & E-commerce",
    status: "Prototype · demo content",
    period: "Concept",
    url: "https://abibas-trail.vercel.app",
    domain: "abibas-trail.vercel.app",
    summary:
      "A contemporary Indian spice house, built as a full editorial storefront prototype.",
    statement: "Make every curry a masterpiece.",
    role: "Brand concept, identity, art direction & build",
    audience:
      "A design prototype for a contemporary Indian spice house and the home cooks it would serve.",
    positioning:
      "A contemporary Indian spice house built as a full editorial storefront prototype — eight fictional chicken masalas, labelled honestly as demo content.",
    overview: [
      "ABIBAS is a brand and e-commerce design prototype for a small Indian spice house: eight chicken masala blends in 100 g pouches from ₹149, presented as a complete contemporary brand.",
      "The build goes well beyond a landing page — a shop with collections, product pages with packaging and ingredient imagery, recipes, a spice journal, a flavour map, an about page and a working bag flow. Product names, prices and ratings are fictional demo content, and the food photography is licensed stock styled for the prototype.",
    ],
    objectives: [
      {
        title: "Give the brand a complete world",
        text: "Shop, product pages, recipes, journal, flavour map and story all share one voice and one visual language.",
      },
      {
        title: "Make product pages feel editorial",
        text: "Story, ingredients, heat and serving advice sit alongside the buy action rather than behind it.",
      },
      {
        title: "Be transparent about the prototype",
        text: "Fictional products, illustrative ratings and demo forms are labelled openly inside the interface.",
      },
    ],
    designDirection: [
      {
        title: "Deep maroon and warm cream",
        text: "A paper-toned canvas, a deep masala-maroon accent, large serif headlines and narrow uppercase labels drawn from packaging.",
      },
      {
        title: "Packaging as identity",
        text: "A circular seal, a serif wordmark and a pouch design with barcode and batch lines give the fictional blends a believable shelf presence.",
      },
      {
        title: "Editorial food photography",
        text: "Full-bleed food imagery and generous white space carry the storytelling; marquee bands echo the printed strip on the packaging.",
      },
    ],
    development: [
      {
        title: "A multi-route storefront prototype",
        text: "Shop, product, recipes, journal, account, contact and policy routes are built as a working front end in Next.js.",
      },
      {
        title: "Commerce interactions",
        text: "Add-to-bag, quantity controls, quick-add, wishlist toggles and a bag panel are present as demo interactions; no real orders or payments are taken.",
      },
      {
        title: "Demo data, stated in the interface",
        text: "Product details, ratings and testimonials are marked as fictional demo content within the UI, and the footer states that nothing is for sale.",
      },
    ],
    experience: [
      {
        title: "Shop & collections",
        text: "Eight blends with collection filters, search, sort and quick-add on the shelf.",
      },
      {
        title: "Product pages",
        text: "Packaging, serving and ingredient imagery alongside price, heat, blend notes and an add-to-bag control.",
      },
      {
        title: "Recipes & journal",
        text: "Recipe cards, a flavour map and journal essays extend the brand well beyond the shelf.",
      },
      {
        title: "Brand story",
        text: "About, house rules and flavour-map sections explain the point of view in the brand's own voice.",
      },
    ],
    facts: [
      { label: "Type", value: "Brand & commerce prototype" },
      { label: "Status", value: "Prototype · demo content" },
      { label: "Collection", value: "Eight blends · 100 g" },
      { label: "Origin", value: "Mumbai · fictional" },
    ],
    tech: [
      "Next.js",
      "Multi-route storefront prototype",
      "Demo bag & quick-add interactions",
      "No live orders or payments",
    ],
    reflection:
      "ABIBAS is a study in building a world, not a webpage — packaging, story, recipes and commerce sharing a single accent and voice. It also shows where a prototype should draw the line: everything can feel real without claiming to be.",
    cover: "/media/work/abibas.jpg",
    coverAlt: "Signature chicken masala finished with cream and coriander",
    preview: "/media/work/preview-abibas.jpg",
    accent: "#7d1f1a",
    shots: [
      {
        src: "/media/work/preview-abibas.jpg",
        alt: "The Abibas homepage with the headline 'Make every curry a masterpiece.' beside a masala photograph and pouch",
        caption: "Homepage — the brand promise, a pouch and the hero dish.",
        label: "Homepage",
      },
      {
        src: "/media/work/abibas/product.jpg",
        alt: "Abibas product page for Signature Chicken Masala with pouch imagery, price and add-to-bag button",
        caption: "Product page — packaging, story and buy action in one spread.",
        label: "Product",
      },
      {
        src: "/media/work/abibas/shelf.jpg",
        alt: "Abibas shop page headed 'Eight blends. One honest shelf.' with collection filters",
        caption: "The shelf — collections, search and quick add.",
        label: "Shop",
      },
      {
        src: "/media/work/abibas/featured.jpg",
        alt: "Abibas homepage collection section 'A short shelf, carefully.' featuring the Signature Chicken Masala",
        caption: "The homepage collection feature.",
        label: "Collection",
      },
      {
        src: "/media/work/abibas/story.jpg",
        alt: "Abibas story page headed 'A small house for big flavour.' with a spice market photograph",
        caption: "The story page — a house, not a heritage claim.",
        label: "Story",
      },
      {
        src: "/media/work/abibas/food-curry.jpg",
        alt: "Chicken curry served with naan — demo food photography for the Abibas prototype",
        caption: "Demo recipe photography — licensed stock styled for the prototype.",
        label: "Demo imagery",
      },
    ],
  },
  {
    slug: "prosventa",
    index: "04",
    name: "Prosventa",
    jp: "先",
    discipline: "SaaS concept · Product design",
    category: "SaaS Concept",
    status: "Concept prototype · illustrative data",
    period: "Ongoing",
    url: "https://prosventa.vercel.app",
    domain: "prosventa.vercel.app",
    summary:
      "A prospect-intelligence workspace that turns scattered company data into a clear next step.",
    statement: "Find the prospects worth pursuing.",
    role: "Product concept, interface design & build",
    audience:
      "B2B sales teams and founders exploring how prospect intelligence could work.",
    positioning:
      "A prospect-intelligence product concept — discovery, enrichment, ICP scoring and next-step recommendations, shown through an illustrative sample workspace.",
    overview: [
      "Prosventa is a product concept for B2B sales teams: find prospects, enrich them with company and role data, detect buying signals, score them against an ideal customer profile, and surface a recommended next action.",
      "The site presents the journey as a product story — a five-step workflow, four feature groups, an illustrative sample workspace and a four-tier pricing ladder. Everything shown uses sample company data, and the pages say so.",
    ],
    objectives: [
      {
        title: "Make the workflow legible",
        text: "Find → Enrich → Understand → Prioritise → Act is both the product spine and the site's narrative.",
      },
      {
        title: "Show the product, don't just promise it",
        text: "A sample workspace with companies like Meridian Labs demonstrates the interface directly on the page.",
      },
      {
        title: "Keep the commercial model simple",
        text: "Four plans with credit allowances — Free, Starter, Growth and Pro — are visible from the homepage and a dedicated pricing page.",
      },
    ],
    designDirection: [
      {
        title: "Light, technical, precise",
        text: "A near-white canvas with a faint grid, a deep navy wordmark, an electric blue accent and tight sans-serif type.",
      },
      {
        title: "Interface as illustration",
        text: "Prospect lists, fit scores, status dots and signal chips are built as UI components on the page rather than stock screenshots.",
      },
      {
        title: "A name with a story",
        text: "A small detail block explains the etymology: PROSPECT + VENTURE → PROSVENTA.",
      },
    ],
    development: [
      {
        title: "Built as a product presentation",
        text: "The homepage carries the whole story — journey, features, sample workspace, pricing and a detail block; a dedicated pricing route extends it.",
      },
      {
        title: "All data is illustrative",
        text: "Sample companies, scores and signals are fictional and labelled as examples, not real company data.",
      },
      {
        title: "Honest stage",
        text: "The Explore route currently shows an under-construction notice — the interactive product experience is not live yet.",
      },
    ],
    experience: [
      {
        title: "Find & organise",
        text: "Prospect search and discovery, saved lists, CSV import and data export.",
      },
      {
        title: "Enrich & understand",
        text: "Company and prospect enrichment, plus company and prospect research briefs.",
      },
      {
        title: "Prioritise & act",
        text: "ICP scoring against an ideal customer profile, buying-intent signal detection and evidence-based next-step recommendations.",
      },
      {
        title: "Sample workspace",
        text: "A demo prospect list with fit scores, signal status and a recommended next step.",
      },
    ],
    facts: [
      { label: "Type", value: "SaaS concept site" },
      { label: "Status", value: "Concept · illustrative data" },
      { label: "Journey", value: "Find → Enrich → Understand → Prioritise → Act" },
      { label: "Pricing", value: "Free · $19 · $49 · $99 per month" },
    ],
    tech: [
      "Next.js",
      "Product site with illustrative UI components",
      "Dedicated pricing route",
      "Sample workspace with fictional data",
    ],
    reflection:
      "Prosventa is about making a dense B2B workflow feel calm and obvious. Building the interface as live components on the marketing page forced the product story and the product design to agree with each other.",
    cover: "/media/work/prosventa.jpg",
    coverAlt: "Geometric modern facade in black and white",
    preview: "/media/work/preview-prosventa.jpg",
    accent: "#2f5bd3",
    shots: [
      {
        src: "/media/work/preview-prosventa.jpg",
        alt: "The Prosventa homepage with the headline 'Find the prospects worth pursuing.'",
        caption: "Homepage — a product concept presented as a clear workflow.",
        label: "Homepage",
      },
      {
        src: "/media/work/prosventa/journey.jpg",
        alt: "Prosventa 'From prospect to opportunity' five-step journey diagram",
        caption: "The five-step journey: find, enrich, understand, prioritise, act.",
        label: "Journey",
      },
      {
        src: "/media/work/prosventa/features.jpg",
        alt: "Prosventa features section with four feature groups",
        caption: "Features grouped around one goal.",
        label: "Features",
      },
      {
        src: "/media/work/prosventa/workspace.jpg",
        alt: "Prosventa sample workspace showing a Meridian Labs prospect with ICP fit and next step",
        caption: "The sample workspace — illustrative data, labelled in the interface.",
        label: "Workspace",
      },
      {
        src: "/media/work/prosventa/pricing.jpg",
        alt: "Prosventa pricing page with Free, Starter, Growth and Pro tiers",
        caption: "Pricing — four plans with monthly credit allowances.",
        label: "Pricing",
      },
    ],
  },
  {
    slug: "fovea",
    index: "05",
    name: "Fovea",
    jp: "眼",
    discipline: "Desktop application · Local AI",
    category: "Desktop Application",
    status: "Live · Windows 10 & 11",
    period: "Ongoing",
    url: "https://fovea.caelmont.in",
    domain: "fovea.caelmont.in",
    summary:
      "A Windows app that upscales and restores photos with a real AI model, entirely on your own machine.",
    statement: "Enhance and upscale images on your own computer.",
    role: "Product identity, interface design, product site & build",
    audience:
      "Photographers, designers and anyone who needs larger, sharper images without uploading them.",
    positioning:
      "A Windows desktop app that rebuilds photo detail locally with Real-ESRGAN — no uploads, no accounts, no subscription.",
    overview: [
      "Fovea is a Windows 10 and 11 desktop application that enhances and upscales photographs using Real-ESRGAN bundled inside the app. It offers real 2× and 4× output in three modes — Standard, Natural and Detail — running on the GPU through DirectML or on the CPU.",
      "The product site explains the model in plain terms: local reconstruction, a privacy-by-architecture claim (no upload path), a free tier that runs the same engine, and one-time Pro and Studio licences. Every showcase is a genuine output from the app.",
    ],
    objectives: [
      {
        title: "Privacy as architecture",
        text: "No upload path, no account, no analytics beacon; images, history and exports never leave the machine.",
      },
      {
        title: "Prove the claim on the page",
        text: "Before/after comparisons are real 4× outputs from the bundled model, shown with a drag slider.",
      },
      {
        title: "Keep the pricing honest",
        text: "The free build runs the full engine with a monthly count; a paid key lifts limits offline rather than locking features.",
      },
    ],
    designDirection: [
      {
        title: "Dark, technical, editorial",
        text: "A deep navy-black canvas, a serif headline voice, teal accents and large comparisons create a serious tool aesthetic.",
      },
      {
        title: "Comparison-first",
        text: "The site is built around evidence: before/after sliders, a three-mode explanation and real output imagery.",
      },
      {
        title: "Mark as aperture",
        text: "A rounded-square lens mark and the name Fovea — the part of the eye that sees detail — carry the identity.",
      },
    ],
    development: [
      {
        title: "The desktop application",
        text: "Windows 10 & 11, Real-ESRGAN bundled locally, 2× and 4× output, three modes, DirectML GPU acceleration with automatic CPU fallback.",
      },
      {
        title: "The local workflow",
        text: "Import JPEG, PNG or WebP, choose a scale and mode, enhance locally, compare before committing, and export to PNG, JPEG or WebP.",
      },
      {
        title: "Licensing & delivery",
        text: "Signed offline keys verified on the machine: Pro covers one machine, Studio up to five; the free tier includes ten enhancements a month.",
      },
    ],
    experience: [
      {
        title: "Real results gallery",
        text: "Coastal, portrait and foliage comparisons — each a genuine 4× output from Fovea's model.",
      },
      {
        title: "Five-step workflow",
        text: "Import → choose enhancement → enhance locally → compare → export.",
      },
      {
        title: "Privacy by design",
        text: "The site states zero image bytes are sent; the free plan reports only a monthly count under a hashed install id.",
      },
      {
        title: "Simple licences",
        text: "Free ($0), Pro ($49 one-time) and Studio ($129 one-time, up to five machines) — noted on the site as introductory prices.",
      },
    ],
    facts: [
      { label: "Type", value: "Desktop application · Windows" },
      { label: "Status", value: "Live · free & paid tiers" },
      { label: "Model", value: "Real-ESRGAN · runs locally" },
      { label: "Licence", value: "$49 Pro · $129 Studio one-time" },
    ],
    tech: [
      "Windows 10 & 11 desktop application",
      "Real-ESRGAN model bundled locally",
      "DirectML GPU acceleration with CPU fallback",
      "Offline signed licence keys",
      "Next.js product site with product, docs & download routes",
    ],
    reflection:
      "Fovea is where the studio's product thinking meets a technical claim that has to survive scrutiny. The site earns trust by showing the model's real output instead of decorating the idea — proof over promise.",
    cover: "/media/work/fovea.jpg",
    coverAlt: "Silhouetted figure against modern architectural curves in black and white",
    preview: "/media/work/preview-fovea.jpg",
    accent: "#0f8a6a",
    shots: [
      {
        src: "/media/work/preview-fovea.jpg",
        alt: "The Fovea homepage with the headline 'Enhance and upscale images on your own computer.' and a before/after comparison",
        caption: "Homepage — the promise and a real before/after comparison.",
        label: "Homepage",
      },
      {
        src: "/media/work/fovea/results.jpg",
        alt: "Fovea results section 'Judge it with your own eyes.' showing a portrait comparison slider",
        caption: "Real results — genuine outputs from the bundled model.",
        label: "Results",
      },
      {
        src: "/media/work/fovea/privacy.jpg",
        alt: "Fovea privacy section on a dark landscape: 'Your images never leave your computer.'",
        caption: "Privacy by design — zero image bytes sent.",
        label: "Privacy",
      },
      {
        src: "/media/work/fovea/product.jpg",
        alt: "Fovea product page headed 'Everything about Fovea, plainly stated.'",
        caption: "The product page — features, privacy, plans and limits.",
        label: "Product",
      },
      {
        src: "/media/work/fovea/pricing.jpg",
        alt: "Fovea pricing cards for Pro, Studio and Free",
        caption: "One-time pricing — Free, Pro and Studio.",
        label: "Pricing",
      },
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getNextProject(slug: string): Project {
  const index = projects.findIndex((project) => project.slug === slug);
  return projects[(index + 1) % projects.length];
}

export function getAdjacentProjects(slug: string): {
  previous: Project;
  next: Project;
} {
  const index = projects.findIndex((project) => project.slug === slug);
  const total = projects.length;
  return {
    previous: projects[(index - 1 + total) % total],
    next: projects[(index + 1) % total],
  };
}
