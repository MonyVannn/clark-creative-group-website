/**
 * The three pillars, in their one order: Space, Story, System (Roger, Dec 22, 2026: "we're going space first actually").
 * Names, promises, paragraphs and service lists are the approved copy (v10, Apr 15), word for word.
 */

/**
 * The plain-language line that shows when a visitor points at (or taps) a service name.
 * These sixteen lines are DRAFTS waiting on Roger and Hattie. Set this to false to hide them all.
 */
export const SHOW_MEANINGS = true;

export type PillarId = "story" | "space" | "system";

export type Pillar = {
  id: PillarId;
  name: string;
  how: string;
  /** The one-line description (Roger, Dec 21, 2026). */
  line: string;
  /** The question on the Home door. DRAFT, waiting on Roger and Hattie. */
  ask: string;
  promise: string;
  body: string[];
  services: { name: string; meaning: string }[];
};

export const PILLARS: Pillar[] = [
  {
    id: "space",
    name: "Space",
    how: "how your business feels",
    line: "The places and experiences you create.",
    ask: "Designing a place?",
    promise: "A space that knows what it's for.",
    body: [
      "Your environment shapes everything. The spaces surrounding your business, physical, digital, and experiential, all influence how people perceive your brand, trust your work, and engage with what you offer.",
      "We help bring intentionality to those environments so they reflect the level of what you're building.",
    ],
    services: [
      { name: "Architectural Design and Consulting", meaning: "Drawings and guidance for a building or a remodel, from an architect." },
      { name: "Spatial Brand Strategy", meaning: "How your brand shows up in a room: what people see, touch and remember." },
      { name: "Workspace and Studio Design Direction", meaning: "A plan for your office or studio, so it works for the people in it." },
      { name: "Experience Concepting", meaning: "The idea for an event, a visit or a stay, sketched before you spend on it." },
      { name: "Physical Experience Alignment", meaning: "A walk through your place as a guest would take it, and a list of what to fix." },
    ],
  },
  {
    id: "story",
    name: "Story",
    how: "how your business communicates",
    line: "How you express who you are and what you do.",
    ask: "Finding the words for what you do?",
    promise: "A brand that knows what it is, and what it isn't.",
    body: [
      "The story you tell about your business is the business. If your message is unclear, your value gets missed. We help founders articulate what they do, why it matters, and how to communicate it in a way that builds trust.",
      "From brand positioning to investor-facing narrative, we shape the story that helps your business resonate.",
    ],
    services: [
      { name: "Founder Narrative Development", meaning: "Your own story, written so people understand why you started this." },
      { name: "Pitch Deck Storytelling", meaning: "An investor deck that tells one clear story, from the first slide to the ask." },
      { name: "Brand Positioning", meaning: "One sentence on who you are for and why you, that your whole team can say." },
      { name: "Offer Clarity and Market Framing", meaning: "What you sell, for whom and at what price, said so a stranger understands it." },
      { name: "Website Copy and Creative Direction", meaning: "The words on your website, and a clear brief for how it should look and feel." },
      { name: "Content Strategy and Messaging Frameworks", meaning: "What to say and post each month, so all of it sounds like you." },
    ],
  },
  {
    id: "system",
    name: "System",
    how: "how your business functions",
    line: "The tools and processes behind your work.",
    ask: "Want the work to run smoother?",
    promise: "A business that knows what to do without you.",
    body: [
      "A strong voice can create attention but systems create persistent momentum. We build operations that support growth, reduce friction, and create a more functional business behind the scenes.",
      "This is where strategy becomes execution.",
    ],
    services: [
      { name: "Business “Second Brain” Design", meaning: "One place where the business keeps what it knows, so less of it lives in your head." },
      { name: "Client Journey Design", meaning: "Every step a client takes with you, from the first hello to the thank-you, drawn out and smoothed." },
      { name: "Lead Capture and Follow-Up Systems", meaning: "Forms and follow-up messages, so no inquiry sits unanswered." },
      { name: "CRM and Workflow Strategy", meaning: "Your contacts and your to-dos in one tool your team will use." },
      { name: "Internal Process Design", meaning: "How the work gets done, written down so someone new can do it." },
    ],
  },
];

/**
 * The paragraph for each discipline on the Services page (Roger, Dec 21, 2026).
 * Home's pillar cards keep the v10 paragraphs in PILLARS above.
 */
export const SERVICES_BODY: Record<PillarId, { body: string[]; link?: { text: string; href: string } }> = {
  story: {
    body: [
      "We help businesses find the language and visual identity that best express their work. That can take the form of a brand, a website, a film, or an experience that brings people together.",
    ],
  },
  space: {
    body: [
      "We design places around the people who will use them. Our work includes architectural concepts, site planning, interiors, and the experiences that unfold within them.",
    ],
  },
  system: {
    body: [
      "We design and build the tools that support day-to-day operations. Our work ranges from connected workflows and client management systems to custom software developed for a particular business.",
    ],
    link: { text: "Explore our systems practice at CCG Automation", href: "https://ccg-automation.com" },
  },
};

/** The fourth door on Home: all three together. The question is a DRAFT. */
export const ALL_THREE = {
  name: "All three",
  line: "A shared direction across your business.",
  ask: "Need it all pulling one way?",
};
