import { preload } from "react-dom";
import { Studio } from "@/components/studio/Studio";
import { Builds } from "@/components/builds/Builds";
import { Briefs } from "@/components/briefs/Briefs";
import { Experience } from "@/components/Experience";
import { Journal } from "@/components/Journal";
import { Contact } from "@/components/Contact";

export default function HomePage() {
  // the desk's wood and room light start downloading with the HTML, but behind the
  // styles, fonts, scripts and desk picture the first screen needs
  for (const href of ["/studio/oak-diff.webp", "/studio/oak-nor.webp", "/studio/oak-rough.webp"]) preload(href, { as: "image", crossOrigin: "anonymous", fetchPriority: "low" });
  preload("/studio/room.hdr", { as: "fetch", crossOrigin: "anonymous", fetchPriority: "low" });
  return (
    <>
      {/* the desk's picture: the first thing on screen, so the first thing fetched.
          The split matches .studio-poster in globals.css. */}
      <link rel="preload" as="image" href="/studio/poster-night-land.webp" media="not all and (max-aspect-ratio: 1049/1000)" fetchPriority="high" />
      <link rel="preload" as="image" href="/studio/poster-night-port.webp" media="(max-aspect-ratio: 1049/1000)" fetchPriority="high" />
      <Studio />
      <Builds />
      <Briefs />
      <Experience />
      <Journal />
      <Contact />
    </>
  );
}
