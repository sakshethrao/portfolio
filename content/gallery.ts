import type { Photo } from "@/lib/types";

/**
 * Travel gallery. A curated photo journal, not a feed.
 *
 * Order is a fixed shuffle, not the order the files arrived in — it is
 * deliberately stable so the server and client render the same sequence and
 * the layout never reshuffles under the reader. To reorder, move lines.
 *
 * To add photos: drop files in public/gallery/ and append entries here.
 *   - span: 2  -> a wider, taller feature slot (used sparingly, at irregular
 *     intervals, so a set of same-shaped frames still has rhythm)
 *   - width/height -> real pixel dimensions, so space is reserved up front
 *     and nothing shifts as images load
 *   - alt -> what is in the picture, read out to people who can't see it
 *   - place/location/date -> optional caption, left out for this set
 */

export const photos: Photo[] = [
  { src: "/gallery/img-7869.jpg", alt: "The Petronas Towers lit up under a dark evening sky, Kuala Lumpur", span: 2, width: 1500, height: 2000 },
  { src: "/gallery/img-8004.jpg", alt: "Late sun over the Pacific, with a line of cars along a palm-lined coast road", width: 1500, height: 2000 },
  { src: "/gallery/img-4041.jpg", alt: "Riding a quad bike through muddy water, banana trees behind", span: 2, width: 2000, height: 1122 },
  { src: "/gallery/img-8086.jpg", alt: "The blue Santa Monica pier sign under a cloudy sky", width: 1500, height: 2000 },
  { src: "/gallery/img-5827.jpg", alt: "A half-built drone on a workbench next to a laptop showing a map", width: 1500, height: 2000 },
  { src: "/gallery/img-4396.jpg", alt: "Looking down at the cliffs and beach at Kelingking, Nusa Penida", span: 2, width: 1500, height: 2000 },
  { src: "/gallery/img-0410.jpg", alt: "The Manhattan Bridge rising behind green trees, New York", width: 1500, height: 2000 },
  { src: "/gallery/img-7215.jpg", alt: "A blue and white soft serve cone with a maple leaf biscuit, on a street in Japan", width: 1500, height: 2000 },
  { src: "/gallery/gptempdownload-6.jpg", alt: "Freediving over a coral reef in clear blue water", width: 1750, height: 2000 },
  { src: "/gallery/img-2666.jpg", alt: "Standing by the lake with Mount Fuji above the clouds", width: 1500, height: 2000 },
  { src: "/gallery/img-0262.jpg", alt: "Holding up the Indian flag on a rocky summit at sunrise", width: 1500, height: 2000 },
  { src: "/gallery/img-8460.jpg", alt: "Leaning on a bridge railing above a reservoir, hills behind", span: 2, width: 1500, height: 2000 },
  { src: "/gallery/img-3645.jpg", alt: "Sushi by a window high above Tower Bridge, London, at dusk", width: 1500, height: 2000 },
  { src: "/gallery/img-8338.jpg", alt: "A beach cafe at sunset, strung with lights", width: 1500, height: 2000 },
  { src: "/gallery/img-0915-1.jpg", alt: "Watching a cricket match in a packed stadium, the Indian flag over the shoulders", width: 1500, height: 2000 },
  { src: "/gallery/img-9691.jpg", alt: "People on the grass at Dolores Park, with the San Francisco skyline", width: 1500, height: 2000 },
  { src: "/gallery/img-9142.jpg", alt: "The Bellagio and Caesars Palace lit up at night, Las Vegas", width: 1500, height: 2000 },
  { src: "/gallery/img-2280.jpg", alt: "An orange sunset behind a city skyline across the water", width: 1500, height: 2000 },
  { src: "/gallery/img-7796.jpg", alt: "A bowl of ramen with pork and a soft egg", span: 2, width: 1500, height: 2000 },
  { src: "/gallery/img-2933.jpg", alt: "Shaftesbury Avenue theatres lit up at dusk, London", width: 1500, height: 2000 },
  { src: "/gallery/img-6835.jpg", alt: "A small corner restaurant at night under a row of red and white lanterns, Japan", width: 1500, height: 2000 },
  { src: "/gallery/img-1251.jpg", alt: "In front of the castle at Shanghai Disneyland", width: 1500, height: 2000 },
  { src: "/gallery/img-7027.jpg", alt: "Limestone islands and boats in Ha Long Bay, Vietnam", width: 1500, height: 2000 },
  { src: "/gallery/img-1185.jpg", alt: "The Oriental Pearl Tower and the Shanghai skyline at night", width: 1500, height: 2000 },
  { src: "/gallery/img-1650.jpg", alt: "Crowds between the red-lit old buildings at Yuyuan, Shanghai", span: 2, width: 1500, height: 2000 },
  { src: "/gallery/img-9781.jpg", alt: "Lunch on a dock beside moored boats, under string lights", width: 1500, height: 2000 },
  { src: "/gallery/img-0452.jpg", alt: "Sunset over the Manhattan skyline from across the river", width: 1500, height: 2000 },
];

export const galleryIntro =
  "Photos from trips, weekends and random places I found interesting. Some were planned. Most weren't.";
