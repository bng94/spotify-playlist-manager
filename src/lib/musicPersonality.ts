import type { SpotifyTrack, TopArtist } from "../types";

// ===========================================================================
// Music personality — a factual, client-side "listening analysis".
// Everything is derived straight from the data: your top artists (from
// /me/top/artists), and your tracks' release years for the era breakdown.
// (Spotify's artist genres are increasingly empty and its /artists batch +
// audio-features endpoints are blocked for dev-mode apps, so we don't use them.)
// ===========================================================================

export interface Slice {
  /** Decade label, e.g. "2000s". */
  label: string;
  count: number;
  /** Share of the total, 0–100. */
  percent: number;
}

export interface MusicPersonality {
  /** Plain-language summary — names top artist, dominant era, and the %s. */
  statement: string;
  eras: Slice[];
  /** Avg popularity of your top artists, 0–100. */
  mainstream: number;
  /** Share of tracks older than 10 years, 0–100. */
  nostalgic: number;
  artistCount: number;
  trackCount: number;
}

const THIS_YEAR = 2026;

const clamp = (n: number) => Math.max(0, Math.min(100, Math.round(n)));

const releaseYears = (tracks: SpotifyTrack[]): number[] =>
  tracks
    .map((t) => Number(t.album?.release_date?.slice(0, 4)))
    .filter((y) => y > 1900 && y <= THIS_YEAR);

const aggregateEras = (years: number[]): Slice[] => {
  const counts = new Map<string, number>();
  for (const y of years) {
    const decade = `${Math.floor(y / 10) * 10}s`;
    counts.set(decade, (counts.get(decade) ?? 0) + 1);
  }
  const total = years.length || 1;
  return [...counts.entries()]
    .map(([label, count]) => ({ label, count, percent: clamp((count / total) * 100) }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);
};

const buildStatement = (
  topArtists: string[],
  eras: Slice[],
  mainstream: number,
  nostalgic: number,
): string => {
  const sentences: string[] = [];

  if (topArtists.length > 0) {
    let lead = `You listen to ${topArtists[0]} most`;
    if (eras.length > 0) lead += `, with most tracks from the ${eras[0].label}`;
    sentences.push(`${lead}.`);
  } else if (eras.length > 0) {
    sentences.push(`Most of what you play comes from the ${eras[0].label}.`);
  }

  const stats: string[] = [];
  if (mainstream > 0) stats.push(`${mainstream}% mainstream`);
  if (nostalgic > 0) stats.push(`${nostalgic}% nostalgic`);
  if (stats.length > 0) sentences.push(`Your taste skews ${stats.join(" and ")}.`);

  return sentences.join(" ");
};

/**
 * @param artists Your top artists (from /me/top/artists), most-played first.
 * @param tracks  Top + recently-played tracks, for the era/nostalgia signal.
 * Returns null only when there's genuinely nothing to show.
 */
export const analyzePersonality = (
  artists: TopArtist[],
  tracks: SpotifyTrack[],
): MusicPersonality | null => {
  const names = artists
    .map((a) => a?.name)
    .filter((n): n is string => typeof n === "string" && n.length > 0);
  const years = releaseYears(tracks);
  const eras = aggregateEras(years);

  if (names.length === 0 && eras.length === 0) return null;

  const pops = artists
    .map((a) => a?.popularity)
    .filter((p): p is number => typeof p === "number");
  const mainstream = pops.length
    ? clamp(pops.reduce((s, p) => s + p, 0) / pops.length)
    : 0;

  const nostalgic = years.length
    ? clamp((years.filter((y) => y <= THIS_YEAR - 10).length / years.length) * 100)
    : 0;

  return {
    statement: buildStatement(names, eras, mainstream, nostalgic),
    eras,
    mainstream,
    nostalgic,
    artistCount: artists.length,
    trackCount: tracks.length,
  };
};

// Precomputed sample for demo mode (playlist-derived demo artists carry no
// popularity/order, so we hand-set a representative result). Same shape as live.
export const DEMO_MUSIC_PERSONALITY: MusicPersonality = {
  statement:
    "You listen to *NSYNC most, with most tracks from the 2000s. Your taste skews 84% mainstream and 58% nostalgic.",
  eras: [
    { label: "2000s", count: 12, percent: 40 },
    { label: "2010s", count: 9, percent: 30 },
    { label: "1990s", count: 6, percent: 20 },
    { label: "2020s", count: 3, percent: 10 },
  ],
  mainstream: 84,
  nostalgic: 58,
  artistCount: 29,
  trackCount: 30,
};
