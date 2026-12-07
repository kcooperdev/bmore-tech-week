import type { Metadata } from "next";

/**
 * Editable content for Bmore Tech Week 2027.
 * Add confirmed sessions, exhibitors, sponsors, and partner events here.
 * Do not add a partner event until the partnership, time, and capacity are confirmed.
 * Bmore Tech Week runs Tuesday, April 27 through Thursday, April 29, 2027.
 * Set phase to "live" during the week to turn the homepage into the attendee view.
 */

export const sponsorCallUrl = "https://calendar.app.google/C69vNmaccTAaAgbf7";

/** All-access pass checkout. Set NEXT_PUBLIC_TICKET_URL (Luma / Eventbrite / Stripe) before launch. */
export const ticketUrl = process.env.NEXT_PUBLIC_TICKET_URL?.trim() || "";

/** Primary nav CTA while checkout is closed (disabled). */
export const ticketsSoonLabel = "Tickets on sale soon";
export const ticketsSoonHint = "Bmore Build Summit · $75–$109";
export const speakDeadlineLabel = "Speaker applications close December 30, 2026";

/** Community “Fund a seat” sponsorship is currently hidden. */
export const communitySponsorLive = false;

/** Grassroots community sponsor amounts. Every $50 funds one student or laid-off pass. */
export const communitySponsorAmounts = [25, 50, 75, 100, 150, 200, 250] as const;
export const communitySponsorSeatCost = 50;

export const communitySponsorCopy = {
  kicker: "Community Sponsor",
  title: "Fund a seat",
  lede: "Every $50 puts a student or a laid-off neighbor in the room at Bmore Tech Week.",
  belief:
    "Not everyone has $500, $1,000, or $5,000+ to give a conference. We’re building this for Baltimore, so give what you can, from $25 up. The community starts with us first. Opportunities get made when we pull resources together, little by little.",
  cta: "Checkout coming soon",
  note: "Checkout will be added soon. You can still pick an amount to see how many seats it funds.",
};

export const sponsorPaths = [
  {
    href: "/corporate",
    title: "Sponsor as a company",
    text: "Packages from $500. Logos, tables, and brand in the room.",
    tone: "corporate" as const,
  },
] as const;

export const site = {
  name: "Bmore Tech Week",
  year: 2027,
  url: "https://bmoretechweek.com",
  email: "hello@bmoretechweek.com",
  instagram: "https://www.instagram.com/bmoretechfest",
  linkedin: "https://www.linkedin.com/company/bmore-tech-fest",
  phase: "preview" as "preview" | "live",
  liveDay: "tuesday" as DayId,
  dates: "April 27–29, 2027",
  when: "",
  where: "Baltimore, Maryland",
  tagline: "Where technology’s next chapter gets built.",
  promise: "Where technology’s next chapter gets built.",
  headline: "Where Technology’s Next Chapter Gets Built.",
  sell: "Three days bringing together the people building, securing, and transforming the future of technology.",
  ticketLine: "Bmore Build Summit · $75–$109 · April 28, 2027 · Baltimore, MD",
  idea: "More than a conference. A gathering of builders.",
  positioning: "A citywide technology experience for Baltimore’s builders and community.",
  room: "Technology professionals, founders, entrepreneurs, creatives, students, and community leaders come together to learn, build, connect, and celebrate.",
  roomHeadline: "The people shaping what’s next.",
  roomKicker: "Who you’ll meet",
  identityTitle: "More than a conference. A gathering of builders.",
  identityLede:
    "A three-day technology experience bringing together technology professionals, founders, entrepreneurs, creatives, students, and community leaders to learn, build, connect, and celebrate. One flagship conference anchors community events and partner-led programming.",
  passes: "Get the pass",
  whyHeadline: "A citywide technology experience.",
  whyLede:
    "Three days of learning, building, connection, and celebration—with one flagship summit and accessible community programming.",
  venueShort: "Stem & Vine, Baltimore",
};
/** Founder story. Lives on About. Keep the homepage short. */
export const founderStory = {
  title: "Why Bmore Tech Week Exists",
  name: "Khalif Cooper",
  linkedin: "https://www.linkedin.com/in/kcooperdev/",
  paragraphs: [
    "Khalif Cooper founded Bmore Tech Week after growing up in Philadelphia and living in Atlanta, where he watched the city transform into a tech powerhouse over more than fifteen years.",
    "He discovered technology as a career while working as a food server at a tech conference. A theater grad with no formal background in the field, he taught himself from a laptop, showed up at events, and put his work in front of people. When there wasn’t a path, he built one.",
    "Having spent nearly every summer in Baltimore growing up, he had long been drawn to the city’s culture. More than five years ago, a job brought him here for good. While living and building locally, he recognized the same potential he had seen in Atlanta: the builders are already here.",
    "That belief shaped everything that followed: helping people break into tech, building community, and growing a Baltimore-rooted network past 1,200 people. Now, that work culminates in gathering the ecosystem for three days each spring.",
    "His motto is simple: It’s never too late to start, and you’re never too old to build. The key is to keep showing up.",
    "Bmore Tech Week exists to make space for Baltimore’s technology community to learn, build, connect, and celebrate together.",
  ],
};

export const festTargets = [
  "300+ attendees",
  "30 sessions",
  "3 days",
  "Three technology pillars",
  "Bmore Build Summit",
  "Hands-on workshops",
];

export const speakExamples = [
  "Modernizing legacy systems in government",
  "Shipping generative AI into production",
  "Threat intelligence for critical infrastructure",
  "Cloud security patterns that actually hold",
  "Building a GovTech company that sells",
  "AI engineering beyond the demo",
  "Zero-trust architecture for public systems",
  "What VCs look for in AI and cyber founders",
];

export type DayId = "tuesday" | "wednesday" | "thursday";
export type DayPart = "morning" | "afternoon" | "evening";
export type Place = "hq" | "partner";

export type DayStopKind = "hq" | "pause" | "city";

export type DayPlace = {
  name: string;
  line: string;
  href?: string;
};

export type DayStop = {
  id: string;
  when: string;
  where: string;
  title: string;
  text: string;
  kind: DayStopKind;
  pair?: string;
  places?: DayPlace[];
};

export type Pillar = {
  id: DayId;
  day: string;
  date: string;
  name: string;
  night: string;
  question: string;
  tagline: string;
  summary: string;
  purpose: string;
  stops: DayStop[];
};

export const pillars: Pillar[] = [
  {
    id: "tuesday",
    day: "Tuesday",
    date: "April 27",
    name: "Tuesday",
    night: "Kickoff",
    question: "Who should I meet?",
    tagline: "Bmore Tech Week Kickoff · 6–8pm",
    summary: "An evening bringing together Baltimore’s technology community to officially kick off Bmore Tech Week.",
    purpose: "Free with RSVP · Food and beverages available for purchase.",
    stops: [
      {
        id: "tue-arrival", when: "6–6:30pm", where: "Stem & Vine", title: "Arrival & Networking", text: "", kind: "hq",
      },
      {
        id: "tue-welcome", when: "6:30–6:45pm", where: "Stem & Vine", title: "Welcome Remarks & Sponsor Recognition", text: "", kind: "hq",
      },
      {
        id: "tue-open", when: "6:45–8pm", where: "Stem & Vine", title: "Open Networking", text: "Food and beverages available for purchase.", kind: "hq",
      },
    ],
  },
  {
    id: "wednesday",
    day: "Wednesday",
    date: "April 28",
    name: "Wednesday",
    night: "Bmore Build Summit",
    question: "What can we build?",
    tagline: "Bmore Build Summit · 9am–7pm",
    summary: "The flagship conference: 12 technology talks across three stages, interactive breakouts, a roundtable, and a featured panel.",
    purpose: "Stem & Vine · $75–$109 · Breakfast and lunch included subject to sponsorship funding.",
    stops: [
      { id: "wed-registration", when: "9–11:30am", where: "Stem & Vine", title: "Registration, Coffee & Breakfast", text: "", kind: "hq" },
      { id: "wed-opening", when: "11:30am–12pm", where: "Stem & Vine", title: "Opening Remarks", text: "", kind: "hq" },
      { id: "wed-talks1", when: "12–1pm", where: "Stem & Vine", title: "Technology Talks · Session 1", text: "", kind: "hq" },
      { id: "wed-lunch", when: "1–2pm", where: "Stem & Vine", title: "Lunch & Networking", text: "", kind: "pause" },
      { id: "wed-talks2", when: "2–3pm", where: "Stem & Vine", title: "Technology Talks · Session 2", text: "", kind: "hq" },
      { id: "wed-break1", when: "3–3:30pm", where: "Stem & Vine", title: "Networking Break", text: "", kind: "pause" },
      { id: "wed-breakout", when: "3:30–4pm", where: "Stem & Vine", title: "Interactive Breakout Sessions", text: "", kind: "hq" },
      { id: "wed-roundtable", when: "4–5pm", where: "Stem & Vine", title: "Roundtable Session", text: "", kind: "hq" },
      { id: "wed-break2", when: "5–5:30pm", where: "Stem & Vine", title: "Networking Break", text: "", kind: "pause" },
      { id: "wed-panel", when: "5:30–6:45pm", where: "Stem & Vine", title: "Featured Panel", text: "", kind: "hq" },
      { id: "wed-closing", when: "6:45–7pm", where: "Stem & Vine", title: "Summit Closing Remarks", text: "", kind: "hq" },
      { id: "wed-reception", when: "6–10pm", where: "The Garden Restaurant", title: "Bmore Build Networking Reception", text: "$25 or included with a Summit pass. Food and beverages available for purchase.", kind: "city" },
    ],
  },
  {
    id: "thursday",
    day: "Thursday",
    date: "April 29",
    name: "Thursday",
    night: "Community Day",
    question: "What comes next?",
    tagline: "Community Day · Official Closing Reception · Partner Events",
    summary: "Free coworking and networking by day, followed by Bmore Tech Week’s official closing reception and partner events in the evening.",
    purpose: "Community coworking · 9am–4pm · Coworking venue to be announced.",
    stops: [
      { id: "thu-cowork", when: "9am–4pm", where: "Coworking venue (TBA)", title: "Community Coworking", text: "Free open coworking and networking for tech professionals, founders, entrepreneurs, creatives, and remote workers.", kind: "hq" },
      { id: "thu-closing", when: "4:30–6pm", where: "Venue to be announced", title: "Official Bmore Tech Week Closing Reception", text: "Celebrate the week and connect with the Baltimore tech community.", kind: "hq" },
      { id: "thu-activations", when: "After 6pm", where: "Partner venues (TBA)", title: "Partner Events", text: "Partner-hosted events and activations; details to be announced.", kind: "city" },
    ],
  },
];

/** Broad programming areas featured across the Bmore Build Summit. */
export const techPillars = [
  {
    id: "tuesday",
    label: "Build",
    name: "Engineering & Artificial Intelligence",
    text: "Explore how technology gets built, from software engineering and AI to product management and entrepreneurship.",
    focus: [
      "Software engineering",
      "Artificial intelligence",
      "Product management",
      "Entrepreneurship",
    ],
  },
  {
    id: "wednesday",
    label: "Design & Deliver",
    name: "Product, UX & Public Interest Tech",
    text: "Shape useful, accessible experiences across digital products, government technology, and healthcare.",
    focus: [
      "Product management",
      "UX and design",
      "GovTech",
      "HealthTech",
    ],
  },
  {
    id: "thursday",
    label: "Secure & Discover",
    name: "Cybersecurity & Life Sciences",
    text: "Examine how technology protects critical systems and advances discovery in life sciences.",
    focus: [
      "Cybersecurity",
      "Life sciences",
      "Security engineering",
      "Emerging technologies",
    ],
  },
] as const;

/** @deprecated Use techPillars. Kept for any leftover imports. */
export const tracks = techPillars.map((pillar) => ({
  name: pillar.name,
  text: pillar.text,
}));

export const buildSummit = {
  name: "Bmore Build Summit",
  kicker: "The flagship conference · Wednesday, April 28",
  promise: "12 talks. Three stages. One summit.",
  lede: "April 28 at Stem & Vine. The flagship technology conference: 12 talks across three stages, interactive breakouts, a roundtable, and a featured panel.",
  venue: "Stem & Vine · Baltimore, MD",
  dates: "April 28, 2027",
  price: "$75–$109",
  included: "Included with your Bmore Tech Week pass",
  taglinePair: ["Build", "Secure", "Transform"],
  /** Alias so existing maps keep working; these are pillars, not parallel tracks. */
  tracks: techPillars.map((pillar) => ({
    id: pillar.id,
    label: pillar.label,
    name: pillar.name,
    text: pillar.text,
    focus: [...pillar.focus],
  })),
};

export const passIncludes = [
  "Entry to the Bmore Build Summit on April 28",
  "Access to talks, breakouts, roundtable, and featured panel",
  "Breakfast and lunch, subject to sponsorship funding",
  "Networking reception at The Garden Restaurant",
];

export const sponsorAudience = [
  "Technology professionals",
  "Founders and entrepreneurs",
  "Creatives and students",
  "Community leaders and remote workers",
  "Product, UX, and design practitioners",
  "Technology executives and investors",
];

/** Confirmed founding supporters only. Add a name when the partnership is real. */
export const foundingSupporters: { name: string; role: string }[] = [
  { name: "Stem & Vine", role: "Venue" },
];

export const scheduleExperiences =
  "Tuesday kickoff at Stem & Vine, Wednesday Bmore Build Summit and evening reception, and Thursday community coworking, the official closing reception, and partner events.";

export const hq = {
  name: "Bmore Tech Week HQ",
  venue: "Stem & Vine",
  websiteUrl: "https://www.stemandvinebaltimore.com/",
  street: "326 N Charles St",
  cityLine: "Baltimore, MD 21201",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=326+N+Charles+St%2C+Baltimore%2C+MD+21201",
  holds: [
    "Registration and check-in",
    "Community kickoff and summit",
    "Main programming",
    "Workshops",
    "Talks",
    "Networking",
    "Sponsor experiences",
    "Selected evening programming",
  ],
};

export const waysIn: { href: string; title: string; text: string }[] = [
  { href: "/speak", title: "Give a Talk", text: "Apply by December 30, 2026. Sessions across technology, design, and entrepreneurship." },
  {
    href: "/corporate",
    title: "Sponsor",
    text: communitySponsorLive
      ? "Community gifts from $25, or company packages from $500."
      : "Company packages from $500. Logos, tables, and brand in the room.",
  },
];

export const nav = {
  primary: [
    { href: "/schedule", label: "Schedule" },
    { href: "/speak", label: "Speak" },
    { href: "/corporate", label: "Sponsor" },
    { href: "/host", label: "Host an Event" },
  ],
};

export type ScheduleItem = {
  id: string;
  day: DayId;
  time: string;
  title: string;
  description: string;
  speakers: string[];
  venue: string;
  category: string;
  registration: string;
  place: Place;
  part: DayPart;
};

/** Confirmed sessions only. Leave empty until programming is set. */
export const schedule: ScheduleItem[] = [];

export type Exhibitor = {
  name: string;
  url?: string;
};

/** Confirmed exhibitors only. */
export const exhibitors: Exhibitor[] = [];

export type SponsorPackage = {
  id: string;
  name: string;
  price?: string;
  summary: string;
  includes: string[];
};

/**
 * Approved sponsorship packages.
 * Add a package only after the price and benefits are signed off.
 */
export const sponsorPackages: SponsorPackage[] = [
  {
    id: "badge",
    name: "Attendee Badge Sponsor",
    price: "$500",
    summary: "Put your company in front of every attendee for the week.",
    includes: [
      "Logo on attendee badges",
      "Logo on the sponsor page",
      "1 full conference pass",
    ],
  },
  {
    id: "supporting",
    name: "Supporting Sponsor",
    price: "$1,000",
    summary: "Shared recognition across the summit and the week.",
    includes: [
      "Logo on attendee badges",
      "Logo on the sponsor page",
      "Logo on shared summit signage",
      "Dedicated callout & link in 1 organizer-sent attendee email",
      "2 full conference passes",
    ],
  },
  {
    id: "day",
    name: "Presenting Sponsor",
    price: "$2,500",
    summary: "Featured across both summit days, a dedicated table, and on-site lead capture.",
    includes: [
      "Logo on attendee badges",
      "Logo on the sponsor page",
      "Logo on shared summit signage",
      "Dedicated callout & link in 1 organizer-sent attendee email",
      "Featured logo on both days’ agenda and signage",
      "Recognition during opening remarks",
      "Dedicated table both summit days",
      "On-site lead capture at your table via QR check-in",
      "4 full conference passes",
    ],
  },
];

export const sponsorLeadPrivacyNote =
  "To protect attendee privacy, we never distribute unconsented email lists. On-site lead capture is limited to attendees who voluntarily check in at a sponsor table.";

export const generalAdmission = {
  name: "Bmore Build Summit Pass",
  price: "$75–$109",
};

export const partnerFilters = [
  "All",
  "Networking",
  "GovTech",
  "AI",
  "Cybersecurity",
  "Startups",
  "Community",
] as const;

export type PartnerFilter = (typeof partnerFilters)[number];

export type PartnerEvent = {
  id: string;
  name: string;
  host: string;
  venue: string;
  neighborhood: string;
  date: string;
  time: string;
  description: string;
  category: Exclude<PartnerFilter, "All">;
  capacity: string;
  ticket: string;
  rsvpUrl?: string;
  day?: DayId;
};

/** Confirmed partner events only. */
export const partnerEvents: PartnerEvent[] = [];

export type ExploringVenue = {
  id: string;
  name: string;
  neighborhood: string;
  address: string;
  focus: string;
  categories: Exclude<PartnerFilter, "All">[];
  possible: string[];
};

/**
 * Venues in conversation. These are not confirmed Tech Week events.
 * Move a venue into `partnerEvents` only after details are confirmed.
 */
export const exploringVenues: ExploringVenue[] = [
  {
    id: "spark",
    name: "Spark Baltimore",
    neighborhood: "Downtown",
    address: "8 Market Place, Baltimore, MD 21202",
    focus: "Founders",
    categories: ["Startups", "Networking"],
    possible: [
      "Founders",
      "Entrepreneurship",
      "Startups",
      "Founder networking",
      "Startup ecosystem conversations",
    ],
  },
  {
    id: "gallery",
    name: "1023 W Baltimore St Art Gallery",
    neighborhood: "Poppleton",
    address: "1023 W Baltimore St, Baltimore, MD 21223",
    focus: "Community gathering",
    categories: ["Community", "Networking"],
    possible: [
      "Community gathering",
      "Networking",
      "Creative showcases",
      "After-hours programming",
    ],
  },
  {
    id: "jerk-at-nite",
    name: "Jerk At Nite",
    neighborhood: "Downtown",
    address: "21 N Eutaw St, Baltimore, MD 21201",
    focus: "Social",
    categories: ["Networking", "Community"],
    possible: [
      "Networking",
      "Social gathering",
      "Food",
      "Community",
      "After-hours programming",
      "Closing celebration",
    ],
  },
];

export function formatPrice(amount: number) {
  return `$${amount}`;
}

export function pageMeta(title: string, description: string): Metadata {
  return {
    title,
    description,
    openGraph: {
      title: `${title} · ${site.name} ${site.year}`,
      description,
    },
    twitter: {
      title: `${title} · ${site.name} ${site.year}`,
      description,
    },
  };
}

export const homeDescription =
  "Bmore Tech Week is a three-day technology experience in Baltimore, April 27–29, 2027, with a flagship summit, free community events, and partner-led programming.";
