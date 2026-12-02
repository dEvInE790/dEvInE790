/**
 * Optional real photography. Drop files into /public/media and set the paths
 * here — every slot falls back to the built-in animated artwork when null.
 */
export const MEDIA: {
  heroImage: string | null;
  expect: Record<"drinks" | "music" | "games" | "performances" | "more", string | null>;
  flyer: string | null;
  sponsors: { tribewave: string | null };
} = {
  heroImage: "/media/hero.jpg", // crowd photo from the official flyer
  expect: { drinks: null, music: null, games: null, performances: null, more: null },
  flyer: "/media/flyer.jpg",
  sponsors: { tribewave: null }, // e.g. "/sponsors/tribewave.png"
};
