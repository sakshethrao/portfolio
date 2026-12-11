import type { Role } from "@/lib/types";

/**
 * Professional background. Kept short on purpose — this is a builder's site,
 * not a career timeline. The full detail lives in the CV on /resume, and every
 * number here has to match it.
 */

export const roles: Role[] = [
  {
    company: "QuantumSight",
    title: "Founder",
    period: "2025 to now",
    location: "Remote",
    highlight: "Putting AI on the CCTV cameras a building already has, so someone hears about a fire while it's happening.",
    summary: "The prototype works on live camera feeds, and we're running early pilots now.",
  },
  {
    company: "KPMG",
    title: "Consultant",
    period: "2022 to 2026",
    location: "Gurugram",
    highlight: "Found $8M in unreported licence fees for Iraq's telecom regulator.",
    summary:
      "Almost four years with telecom, automotive and quick commerce clients. Most of the job was finding what was leaking or broken and getting people to fix it. I joined as an Analyst and left as a Consultant.",
    points: [
      "Found $8M in unreported licence fees for Iraq's telecom regulator.",
      "Worked with Blinkit after its acquisition, tightening who could get into customer data and pushing through the fixes it needed for the DPDP Act.",
      "Closed access gaps across 10 critical systems, which cut ₹1Cr+ of financial risk.",
      "Worked out how Lyca Mobile could enter mobile money in South Africa.",
      "Wrote 40+ client proposals, which helped win work including a ₹50L contract with Blinkit.",
      "Taught advanced Excel to 50+ colleagues.",
    ],
  },
  {
    company: "Nicho",
    title: "Co-Founder",
    period: "2020 to 2022",
    location: "Pune",
    highlight: "Signed 18 streetwear brands after 250+ conversations with their founders.",
    summary:
      "A marketplace for Made-in-India streetwear that I co-founded in college. I found the brands, ran the ads, talked to customers and chased orders, with a team of nine.",
    points: [
      "Had 250+ conversations with brand founders and signed 18 of them.",
      "Got to 1,000+ customers at under ₹250 each, and 20 to 25% came back to buy again.",
      "Ran 25+ campaigns and launches, with ads returning 3 to 4× what we spent.",
      "Cut the time it took to onboard a brand by 40%.",
    ],
  },
];

/** rendered as a lighter tier on /resume */
export const earlier: Role[] = [
  {
    company: "KPMG Risk Advisory",
    title: "Intern",
    period: "Jan to Jul 2022",
    location: "Gurugram",
    summary:
      "Helped an automotive plant get 20% more use out of its vehicles, and found ₹15L+ of finished stock its records had lost track of.",
  },
  {
    company: "AIESEC",
    title: "Business Development Lead",
    period: "2019 to 2020",
    location: "Manipal",
    summary:
      "Brought in ₹45K, got OnePlus India on board as a sponsor, and had 40+ volunteers out on 25+ community projects.",
  },
];

export const education = [
  {
    school: "Masters' Union",
    program: "PG Program in Technology & Business Management",
    period: "2026 to now",
    location: "Gurugram",
    notes: ["Recommended for the Manoj Kohli merit scholarship", "₹1L+ in revenue from dropshipping", "Built TwoCents while here"],
  },
  {
    school: "Manipal Institute of Technology",
    program: "B.Tech in Computer & Communication Engineering, with a minor in Big Data",
    period: "2018 to 2022",
    location: "Manipal",
  },
];

export const certifications = [
  { name: "Lean Six Sigma Green Belt", issuer: "KPMG", year: "2023" },
  { name: "Machine Learning with Big Data", issuer: "UC San Diego", year: "2021" },
  { name: "Big Data Modeling & Management Systems", issuer: "UC San Diego", year: "2021" },
];

/** short list rendered near About */
export const about = {
  lead: "I've sold streetwear, gone through telecom licences for Iraq's regulator and built an app for finding nannies. The part I like is working out how each one runs.",
  body: [
    "I've never really stuck to one thing. I'll try most new tools, and I usually start building before I fully know how. A lot of what's on this site started that way.",
    "Outside work I play a lot of cricket (I captained my school's U14 and U16 teams), a fair bit of pickleball, and travel when I can. I take a lot of photos too, some of which are actually decent.",
  ],
  /** shown on /resume */
  toolkit: [
    "GTM & business development",
    "Advanced Excel",
    "Figma",
    "Premiere / Illustrator / Photoshop",
    "Google Analytics",
    "Meta Ads",
    "Jira",
    "Supabase",
    "Vercel",
    "Make.com",
  ],
};
