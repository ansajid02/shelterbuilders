/**
 * Every photograph is a Shelter Group project render or photo, served from /public/images.
 * Three sizes exist for each file: /images/sm (480px), /images/md (1100px) and /images (2400px).
 */
export const IMG = {
  // Shelter One (new launch, Taloja Phase 2)
  evening: "hero-evening.jpg",
  day: "hero-day.jpg",
  aerial: "hero-aerial.jpg",
  aerialRight: "hero-aerial-right.jpg",
  front: "hero-front.jpg",
  ground: "hero-ground.jpg",
  podium: "hero-podium-garden.jpg",
  pool: "hero-swimming.jpg",
  gazebo: "hero-gazebo.jpg",
  oneAerial: "shelter-one-aerial.jpg",
  // Shelter Riverside
  riverside: "riverside-building.jpg",
  riversideAmen: "riverside-amenities.jpg",
  // Delivered portfolio
  park: "shelter-park.jpg",
  empire: "shelter-empire.jpg",
  residency: "shelter-residency.jpg",
  complex: "shelter-complex.jpg",
  paradise: "shelter-paradise.jpg",
  corner: "shelter-corner.jpg",
  pride: "shelter-pride.jpg",
  crest: "shelter-crest.jpg",
  nest: "shelter-nest.jpg",
  arcade: "shelter-arcade.jpg",
  cottage: "shelter-cottage.jpg",
  plaza: "shelter-plaza.jpg",
  chs: "shelter-chs-nerul.jpg",
  avenue: "shelter-avenue.jpg",
  ghansoli: "shelter-ghansoli.jpg",
  placeholder: "shelter-placeholder.jpg",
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
