import type { Project } from "@/lib/types";
import { DetectionViz } from "@/components/DetectionViz";
import { MakeFlow } from "@/components/make/MakeFlow";
import { ParchiDemo } from "@/components/parchi/ParchiDemo";
import { TwoCentsDemo } from "@/components/twocents/TwoCentsDemo";
import { ProjectPhone } from "@/components/work/ProjectPhone";

type Build = {
  /** the colour the room takes while this app is on */
  room: string;
  /** the one dark room; the rest are pale and get dark text (.lit) */
  dark?: boolean;
  /** what to press, and what is and isn't real */
  hint: string;
  /** the width the demo is drawn at before it is scaled to fit the stage */
  width: number;
  /** needs the full width, with its words above it */
  wide?: boolean;
  demo: (project: Project, play: boolean) => React.ReactNode;
};

export const BUILDS: Record<string, Build> = {
  twocents: {
    room: "#eaf2fd",
    hint: "Click the comment box and the reply writes itself. It's a recreation, so that isn't LinkedIn's real screen.",
    width: 900,
    demo: () => <TwoCentsDemo />,
  },
  quantumsight: {
    room: "#15171b",
    dark: true,
    hint: "I don't have real fire footage, so this one's drawn. It shows what happens when it spots one.",
    width: 900,
    demo: (_, play) => <DetectionViz play={play} />,
  },
  nurture: {
    room: "#fbf9f1",
    hint: "Tap Get started, then move around with the bar at the bottom.",
    width: 340,
    demo: (project) => <ProjectPhone project={project} maxScale={0.95} />,
  },
  parchi: {
    room: "#eaf6ef",
    hint: "Process the screenshot, log it, then look at the dashboard. The payments are made up.",
    width: 900,
    demo: () => <ParchiDemo />,
  },
  "influencer-payment-os": {
    room: "#f1eafc",
    hint: "Hit Run once and watch it go step by step. It's a replay of my test run on sample data.",
    width: 1040,
    wide: true,
    demo: () => <MakeFlow />,
  },
};
