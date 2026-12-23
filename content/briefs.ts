/**
 * One-day challenges at Masters' Union. Each brief came from the company, each
 * answer was a team's, and each took one day. Every number here is from the
 * team's deck (public/briefs/<slug>.pdf); nothing is added.
 */
export interface Brief {
  slug: string;
  company: string;
  /** the brief, as a question */
  question: string;
  /** our answer, in a sentence or two */
  answer: string;
  /** what the thing on the right lets you do */
  hint: string;
  pdf: string;
  pdfSize: string;
  pages: number;
  /** the deck's own colours: ground, words, the one accent */
  room: { ground: string; ink: string; accent: string };
  /** the deck's argument, in order, for the brief's own page */
  steps: { title: string; body: string; slide: string; alt: string }[];
  note?: string;
}

export const briefs: Brief[] = [
  {
    slug: "pepperfry",
    company: "Pepperfry",
    question: "What is a Pepperfry store actually for?",
    answer:
      "We scored 13 furniture brands on 45 benchmarks. Pepperfry's website came first and its stores came last, so the plan is about the stores.",
    hint: "Drag the store score up and watch the ranking change. The other 12 brands stay where we scored them.",
    pdf: "/briefs/pepperfry.pdf",
    pdfSize: "1.4 MB",
    pages: 14,
    room: { ground: "#f2eee5", ink: "#2a241f", accent: "#e15c1e" },
    steps: [
      {
        title: "We built an index first",
        body: "13 brands, 7 dimensions, 45 benchmarks. Behind it are 46 store listings and 38,021 Google reviews in Delhi NCR, plus 230 store reviews we coded by hand.",
        slide: "/briefs/pepperfry/s17.webp",
        alt: "Slide: 13 brands, 7 dimensions, 45 benchmarks, with the list of brands and how each dimension is weighted.",
      },
      {
        title: "First online, last in the store",
        body: "Pepperfry came 4th overall, 2.7 points behind Durian. Its website scored best of all 13 brands. Its stores scored worst.",
        slide: "/briefs/pepperfry/s16.webp",
        alt: "Slide: Pepperfry is #1 for website experience at 4.59 out of 5 and #13 for store experience at 2.47 out of 5.",
      },
      {
        title: "The staff aren't the problem",
        body: "82% of the reviews we sampled praise the salespeople. Only 5% say anything good about the display, and none of the 55 we checked mention trying a product.",
        slide: "/briefs/pepperfry/s22.webp",
        alt: "Slide: what Pepperfry's studios do today next to what the leading brands do in theirs.",
      },
      {
        title: "Half the gap is enough",
        body: "Pepperfry's stores score 2.12 points below the best. Closing half of that adds about 3 points to the index, which is enough to challenge for first.",
        slide: "/briefs/pepperfry/s19.webp",
        alt: "Slide: Pepperfry's score in each of the 7 categories against the market median and the best brand.",
      },
      {
        title: "Let people build their room",
        body: "A QR code on each piece opens a room builder. Upload your room, place the furniture, change the wall colour, send it to WhatsApp. The studio is laid out as rooms, each with one bundle price.",
        slide: "/briefs/pepperfry/s24.webp",
        alt: "Slide: the QR room builder in five steps, and the studio split into room zones.",
      },
      {
        title: "Nine moves in 180 days",
        body: "Fix the basics in the first month: a host for every family, product training, chai, clean Google listings. Build the experience by day 90, then make it the format for all 11 studios.",
        slide: "/briefs/pepperfry/s26.webp",
        alt: "Slide: the nine moves on a 180-day timeline, and an impact against ease chart.",
      },
    ],
  },
  {
    slug: "perfora",
    company: "Perfora",
    question: "Perfora spends ₹2 Cr a month on marketing. Why is revenue stuck?",
    answer:
      "Perfora buys plenty of customers and loses too many after checkout. The plan fixes delivery and repeat orders before it spends more.",
    hint: "Move the two levers. Same arithmetic as the deck, and like the deck says, the two results can't be added up.",
    pdf: "/briefs/perfora.pdf",
    pdfSize: "0.5 MB",
    pages: 3,
    room: { ground: "#7352d5", ink: "#ffffff", accent: "#e4f2ff" },
    steps: [
      {
        title: "The money goes in, the orders leak out",
        body: "₹2 Cr a month on marketing, 30,000 orders and about ₹3 Cr of website revenue. 60% of orders are cash on delivery, 20% come back undelivered, and 4.5% of customers buy again within a month.",
        slide: "/briefs/perfora/s01.webp",
        alt: "Slide: ₹2 Cr spent every month, 30,000 orders, 20% returned, 4.5% one-month retention, ₹3 Cr revenue.",
      },
      {
        title: "The next channel is already in the bathroom",
        body: "Four moves. Pay for delivered orders, not clicks. Confirm risky cash orders on WhatsApp. Put a \"Never run out again\" QR on the pack. Sell for everyone who uses the bathroom, not one person.",
        slide: "/briefs/perfora/s02.webp",
        alt: "Slide: buy better, deliver better, bring them back and grow the basket, around a Perfora bottle.",
      },
      {
        title: "Earn the right to spend more",
        body: "Find the leak in month one. Build repeat orders in months two and three, grow the basket in four and five, then move money to whatever worked. ₹6 Cr a month is the target, and the deck says plainly that it's a target, not a forecast.",
        slide: "/briefs/perfora/s03.webp",
        alt: "Slide: the six-month plan, two illustrative figures of ₹13.5 lakh and ₹36 lakh a month, and the ₹6 Cr north star.",
      },
    ],
    note: "The brief and the research gave different revenue numbers (₹3 Cr against ₹2.7 Cr). The deck flags it, and so do we.",
  },
  {
    slug: "cha-cha",
    company: "Cha Cha",
    question: "What does a new kind of drinking look like in India?",
    answer:
      "Cha Cha: an Indian agave spirit at ₹2,500, launched first to people who already drink tequila and can't find enough of it.",
    hint: "Four questions from our survey, then which of our two groups you'd land in.",
    pdf: "/briefs/cha-cha.pdf",
    pdfSize: "3.1 MB",
    pages: 31,
    room: { ground: "#273661", ink: "#f4ece1", accent: "#ef8a57" },
    steps: [
      {
        title: "So we asked people",
        body: "A 12-question survey. 82% drink most often at house parties, 40% already drink tequila or agave, and 87% are open to premium Indian brands.",
        slide: "/briefs/cha-cha/s02.webp",
        alt: "Slide: 82% drink most often at house parties, 40% already drink tequila or agave, 87% are open to premium Indian brands.",
      },
      {
        title: "Two groups, two problems",
        body: "People who drink tequila can't find enough of it: 75% hit at least one problem getting it. Everyone else isn't sure they'd like it or how to drink it. Only 14% said price.",
        slide: "/briefs/cha-cha/s03.webp",
        alt: "Slide: \"I can't find it\" next to \"I don't know if I'll like it\".",
      },
      {
        title: "The same names everywhere",
        body: "Cuervo, Patrón, Camino Real. Imported, familiar, expensive. With DesmondJi gone, Maya Pistola was the only Indian brand left in the bar top 10.",
        slide: "/briefs/cha-cha/s05.webp",
        alt: "Slide: the same imported tequila names repeated, and a question mark where an Indian bottle should be.",
      },
      {
        title: "The right people first",
        body: "We clustered the answers into two groups. Premium Agave Explorers are 45% of the sample: 62% drink tequila and 73% will pay ₹2,500 or more. They come first.",
        slide: "/briefs/cha-cha/s22.webp",
        alt: "Slide: Premium Agave Explorers at 45% and Casual Social Sippers at 55%, with how the clusters were chosen.",
      },
      {
        title: "₹2,500",
        body: "Above Cuervo, below El Goonda and Pistola. Special enough, easy enough to bring home. No discounts: the extra value comes from kits and packs.",
        slide: "/briefs/cha-cha/s09.webp",
        alt: "Slide: ₹2,500 with the price ladder from Camino at ₹1,800 to Pistola at ₹3,000 to 3,500.",
      },
      {
        title: "From mystery to community",
        body: "Teasers and a waitlist, then creator kits, tastings and bar nights, then the shelf. The targets: 1,500 on the waitlist in month one and 1,000 first-time drinkers by month eight.",
        slide: "/briefs/cha-cha/s12.webp",
        alt: "Slide: five launch stages, mystery, access, trial, launch and community.",
      },
    ],
  },
];

export const getBrief = (slug: string) => briefs.find((b) => b.slug === slug);
