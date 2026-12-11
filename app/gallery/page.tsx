import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { FilmStrip } from "@/components/gallery/FilmStrip";
import { photos, galleryIntro } from "@/content/gallery";

export const metadata: Metadata = {
  title: "Photos",
  description: "Photos from trips, weekends and random places Saksheth Rao found interesting.",
};

export default function GalleryPage() {
  return (
    <div data-section="travel" style={{ paddingBottom: "clamp(48px, 8vw, 120px)" }}>
      <PageIntro title="Photos" lead={galleryIntro} />
      <FilmStrip photos={photos} />
    </div>
  );
}
