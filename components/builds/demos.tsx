import { ParchiDemo } from "@/components/parchi/ParchiDemo";
import { MakeFlow } from "@/components/make/MakeFlow";
import { TwoCentsDemo } from "@/components/twocents/TwoCentsDemo";

/** the live demo for each web-app build, with the honest label that goes under it */
export const DEMOS: Record<string, { node: React.ReactNode; caption: string }> = {
  twocents: {
    node: <TwoCentsDemo />,
    caption: "CLICK THE COMMENT BOX AND THE REPLY WRITES ITSELF. THIS IS A RECREATION, AND THE FEED ISN'T LINKEDIN'S REAL SCREEN",
  },
  parchi: {
    node: <ParchiDemo />,
    caption: "TRY IT. PROCESS THE SCREENSHOT, THEN OPEN THE DASHBOARD. IT'S A DEMO WITH MADE-UP PAYMENTS",
  },
  "influencer-payment-os": {
    node: <MakeFlow />,
    caption: "HIT RUN ONCE AND WATCH IT GO STEP BY STEP. IT'S A REPLAY OF MY TEST RUN ON SAMPLE DATA",
  },
};

/** the word set in the serif italic, per build */
export const EMPHASIS: Record<string, string> = {
  quantumsight: "a lot more",
  nurture: "trust",
  twocents: "your voice",
  parchi: "logs itself",
  "influencer-payment-os": "chasing",
};

/** each build sits on its own product's ground */
export const TONE: Record<string, { bg: string; dark?: boolean }> = {
  twocents: { bg: "#eaf2fd" },
  quantumsight: { bg: "#0d0f10", dark: true },
  nurture: { bg: "#fbf9f1" },
  parchi: { bg: "#eaf6ef" },
  "influencer-payment-os": { bg: "#f1eafc" },
};
