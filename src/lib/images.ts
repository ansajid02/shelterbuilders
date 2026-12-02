/**
 * Every photograph is a Shelter Group project render or photo, served from /public/images.
 * Three sizes exist for each file: /images/sm (480px), /images/md (1100px) and /images (2400px).
 */
export const IMG = {
  // Shelter One (new launch, Taloja Phase 2)
  evening: "hero-evening.webp",
  day: "hero-day.webp",
  aerial: "hero-aerial.webp",
  aerialRight: "hero-aerial-right.webp",
  front: "hero-front.webp",
  ground: "hero-ground.webp",
  podium: "hero-podium-garden.webp",
  pool: "hero-swimming.webp",
  gazebo: "hero-gazebo.webp",
  oneAerial: "shelter-one-aerial.webp",
  // Shelter Riverside
  riverside: "riverside-building.webp",
  riversideAmen: "riverside-amenities.webp",
  // Delivered portfolio
  park: "shelter-park.webp",
  empire: "shelter-empire.webp",
  residency: "shelter-residency.webp",
  complex: "shelter-complex.webp",
  paradise: "shelter-paradise.webp",
  corner: "shelter-corner.webp",
  pride: "shelter-pride.webp",
  crest: "shelter-crest.webp",
  nest: "shelter-nest.webp",
  arcade: "shelter-arcade.webp",
  cottage: "shelter-cottage.webp",
  plaza: "shelter-plaza.webp",
  chs: "shelter-chs-nerul.webp",
  avenue: "shelter-avenue.webp",
  ghansoli: "shelter-ghansoli.webp",
  placeholder: "shelter-placeholder.webp",
} as const;

export type ImgKey = keyof typeof IMG;

/** Pick the smallest local size that covers the requested width. */
export function u(file: string, w = 1200, _h?: number, _q?: number) {
  void _h;
  void _q;
  const dir = w <= 480 ? "sm/" : w <= 1100 ? "md/" : "";
  return `/images/${dir}${file}`;
}

/** srcSet across the three stored widths. */
export function uSet(file: string, _widths?: number[], _ratio?: number) {
  void _widths;
  void _ratio;
  return `/images/sm/${file} 480w, /images/md/${file} 1100w, /images/${file} 2400w`;
}
