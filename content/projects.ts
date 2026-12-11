import type { Project } from "@/lib/types";

/**
 * The Work index. Order here = order on the page.
 * Add a build by appending an object — the grid and detail pages pick it up.
 * Keep taglines to one line; keep case-study fields to a sentence or two,
 * written the way you'd say it out loud.
 */

export const projects: Project[] = [
  {
    slug: "twocents",
    title: "TwoCents",
    tagline: "A reply in your voice is already written by the time you click Comment.",
    status: "LIVE",
    category: "Chrome extension",
    period: "2026",
    layout: "browser",
    featured: true,
    tech: ["Next.js", "Chrome Extension", "Claude API", "Supabase", "LinkedIn API"],
    liveUrl: "https://2cents.live",
    caseStudy: {
      problem:
        "Commenting is how people notice you on LinkedIn. Most of us write two, run out of things to say and give up. The AI tools that offer to help all sound like AI.",
      approach:
        "Click into a comment box and a reply starts writing itself in. Change the tone, fix the wording, or post it as it is. It only reads a post when you click on one, and it remembers who you've talked to.",
      outcome:
        "It's live at 2cents.live. You get 2 free comments a day, and paid plans start at ₹299 a month. Claude writes the drafts.",
    },
    // every line here is backed by the repo's history (Oct to Nov 2026)
    story: [
      {
        when: "16 October",
        title: "Version one waited for you to scroll",
        body: "The extension read the posts you scrolled past, and Claude drafted a comment for each one. You approved the good ones and they went out at set times through the day.",
      },
      {
        when: "19 October",
        title: "Three days later I rebuilt it",
        body: "Now nothing gets drafted until you click into a comment box. The reply writes itself in while you're looking at the post, and when you approve it, it goes up right then.",
      },
      {
        when: "20 and 21 October",
        title: "LinkedIn kept finding new ways to break it",
        body: "Posts with no comments yet. Company pages. Search results. Promoted posts. Each one needed its own fix, and I put out five versions of the extension in two days.",
      },
      {
        when: "October to November",
        title: "The free plan took three goes",
        body: "It started at 3 free comments, then became a trial of 7. In November I settled on 2 a day, every day.",
      },
    ],
  },
  {
    slug: "quantumsight",
    title: "QuantumSight",
    tagline: "Your CCTV cameras could be doing a lot more than recording.",
    status: "BUILDING",
    category: "Computer vision",
    period: "2025 to now",
    layout: "feature",
    featured: true,
    tech: ["YOLOv8", "Edge Inference", "Python", "React"],
    caseStudy: {
      problem:
        "Most buildings already have cameras everywhere. Someone still has to watch them, or go through the footage after something has happened.",
      approach:
        "We connect AI to the cameras that are already up. When it spots a fire, or someone in an area they shouldn't be in, it tells a person right then.",
      outcome: "The prototype works on live camera feeds, and we're running early pilots now.",
      stages: [
        { label: "Concept", state: "done" },
        { label: "Prototype", state: "done" },
        { label: "Pilot", state: "current" },
        { label: "Scale", state: "todo" },
      ],
      notes: ["Existing CCTV → QS AI Box on site → cloud check → alerts dashboard."],
    },
  },
  {
    slug: "nurture",
    title: "Nurture",
    tagline: "An app for parents to find a nanny they can actually trust.",
    status: "LIVE",
    category: "Marketplace app",
    period: "2026",
    layout: "device",
    featured: true,
    tech: ["Next.js", "Supabase", "Claude Code"],
    caseStudy: {
      problem:
        "Finding a nanny usually starts with asking friends, family and the apartment group. There's no easy way to check anyone before they're in your home.",
      approach:
        "Parents search by location, compare profiles and book a trial before they decide. Nannies put up their experience and find work nearby. Verification comes first, and nannies get free training courses.",
      outcome: "The preview on this page follows the app screen by screen.",
      notes: ["Built on Next.js and Supabase. I kept the design warm because parents are already nervous about this one."],
    },
  },
  {
    slug: "parchi",
    title: "Parchi",
    tagline: "A shop screenshots a UPI payment and it logs itself.",
    status: "DEMO",
    category: "UPI ledger for shops",
    period: "2026",
    layout: "browser",
    featured: true,
    tech: ["Next.js", "Supabase", "Tesseract OCR", "Recharts"],
    githubUrl: "https://github.com/sakshethrao/QR-payment-dashboard",
    caseStudy: {
      problem:
        "Small shops take UPI payments all day and keep track of them in their heads or on paper chits. Then someone has to tally it all at closing time.",
      approach:
        "You drop in a payment screenshot and it reads the amount, UPI ID, bank and reference number. If it isn't sure about something it asks you to check. Then it files the payment under that customer.",
      outcome:
        "It's a working demo. You can see revenue by day and week, what still needs checking and each customer's history. Nobody is running a shop on it yet.",
    },
  },
  {
    slug: "influencer-payment-os",
    title: "Influencer Payment OS",
    tagline: "Because chasing influencer payments gets old very quickly.",
    status: "EXPERIMENT",
    category: "Make.com automation",
    period: "2026",
    layout: "browser",
    tech: ["Make.com", "Google Sheets", "Gmail", "Google Docs"],
    caseStudy: {
      problem:
        "Once an influencer campaign is done, someone still has to raise the invoices and keep track of every payment date. Usually that's one person and a spreadsheet.",
      approach:
        "It's still a spreadsheet, with two Make.com automations on top. One raises the invoices and emails them. The other checks every payment date, sends a reminder when one is coming up, due or late, and logs what it sent.",
      outcome:
        "It's an experiment on sample data. My test run made two invoices and sent nine emails, and the demo here replays that run.",
    },
  },
  {
    slug: "nicho",
    title: "Nicho",
    tagline: "A streetwear marketplace I started in college, and my first real attempt at a business.",
    status: "ARCHIVED",
    category: "Streetwear marketplace",
    period: "2020 to 2022",
    layout: "compact",
    tech: ["Marketplace ops", "Meta Ads", "GTM"],
    figures: [
      { value: "18", label: "brands" },
      { value: "1,000+", label: "customers" },
      { value: "₹10L+", label: "in sales" },
    ],
    caseStudy: {
      problem:
        "India had plenty of good small streetwear labels, and no one place to find them or buy from them.",
      approach:
        "I co-founded a marketplace that took a commission on each sale, and ran it with a team of nine. I did brand partnerships, ads, customers and operations, so pretty much whatever needed doing.",
      outcome:
        "We did ₹10L+ in sales and got 1,000+ customers, at under ₹250 each. We closed it in 2022. It was the first thing I built where people spent their own money, and that taught me more than the rest of it put together.",
    },
  },

  /*
  // ---- template ----
  {
    slug: "kebab-case-id",
    title: "Project name",
    tagline: "One line on what it is.",
    status: "LIVE",             // LIVE | BUILDING | DEMO | EXPERIMENT | ARCHIVED
    category: "Web app",
    period: "2026",
    layout: "browser",         // feature | device | browser | compact
    tech: ["React", "Supabase"],
    liveUrl: "https://...",
    githubUrl: "https://github.com/...",
    image: "/projects/slug.jpg",
    caseStudy: { problem: "...", approach: "...", outcome: "..." },
  },
  */
];

export const publicProjects = projects.filter((p) => !p.private);

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
