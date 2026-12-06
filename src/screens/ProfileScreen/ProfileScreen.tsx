import { useCallback, useEffect, useState } from "react";
import Button from "@/components/Button/Button";
import DemoNotice from "@/components/DemoNotice/DemoNotice";
import type { DemoReason } from "@/components/DemoNotice/DemoNotice";
import PageHeader from "@/components/PageHeader/PageHeader";
import UserAvatar from "@/components/UserAvatar/UserAvatar";
import { useUser } from "@/contexts/UserContext/UserContext";
import {
  getTopArtists,
  getTopTracks,
  getRecentlyPlayed,
  spotifyFetch,
} from "@/lib/spotifyApi";
import {
  DEMO_USER,
  DEMO_TOP_ARTISTS,
  DEMO_TOP_TRACKS,
  DEMO_RECENT_TRACKS,
  DEMO_FOLLOWING_COUNT,
  DEMO_PLAYLISTS_COUNT,
} from "@/lib/demoData";
import type { TopArtist, SpotifyTrack, RecentlyPlayedItem } from "@/types";
import TopItemsModal from "./TopItemsModal";
import RecentlyPlayedModal from "./RecentlyPlayedModal";
import MusicPersonality from "./MusicPersonality";
import {
  analyzePersonality,
  DEMO_MUSIC_PERSONALITY,
} from "@/lib/musicPersonality";
import styles from "./ProfileScreen.module.css";
import BackPlaylistButton from "@/components/Button/BackPlaylistButton";

interface ProfileScreenProps {
  onBack: () => void;
  onLogout: () => void;
  /** Set when live data is unavailable (403); null when the API works. */
  demoReason: DemoReason | null;
  demoMode: boolean;
  onLoadDemo: () => void;
}

// Collapse replays (keeping the most recent occurrence) into up to 10 distinct
// tracks, preserving the API's newest-first order.
const dedupeRecent = (items: RecentlyPlayedItem[]): SpotifyTrack[] => {
  const seen = new Set<string>();
  const out: SpotifyTrack[] = [];
  for (const { track } of items) {
    if (!track || seen.has(track.id)) continue;
    seen.add(track.id);
    out.push(track);
    if (out.length === 10) break;
  }
  return out;
};

// Merge track lists, keeping the first occurrence of each id.
const dedupeById = (tracks: SpotifyTrack[]): SpotifyTrack[] => {
  const seen = new Set<string>();
  const out: SpotifyTrack[] = [];
  for (const t of tracks) {
    if (seen.has(t.id)) continue;
    seen.add(t.id);
    out.push(t);
  }
  return out;
};

const Stat = ({
  value,
  label,
}: {
  value: string | number | null;
  label: string;
}) => (
  <div className={styles.stat}>
    <span className={styles.statValue}>{value ?? "—"}</span>
    <span className={styles.statLabel}>{label}</span>
  </div>
);

const ProfileScreen = ({
  onBack,
  onLogout,
  demoReason,
  demoMode,
  onLoadDemo,
}: ProfileScreenProps) => {
  const { user } = useUser();
  const effectiveUser = demoMode ? DEMO_USER : user;
  const avatarUrl = effectiveUser?.images?.[0]?.url;
  const showDemoPrompt = demoReason !== null && !demoMode;

  const [topArtists, setTopArtists] = useState<TopArtist[]>([]);
  const [topTracks, setTopTracks] = useState<SpotifyTrack[]>([]);
  const [recentTracks, setRecentTracks] = useState<SpotifyTrack[]>([]);
  const [loadingTopItems, setLoadingTopItems] = useState(true);
  const [followingCount, setFollowingCount] = useState<number | null>(null);
  const [playlistsCount, setPlaylistsCount] = useState<number | null>(null);
  const [personality, setPersonality] =
    useState<ReturnType<typeof analyzePersonality>>(null);
  const [analyzing, setAnalyzing] = useState(true);

  const [showArtistsModal, setShowArtistsModal] = useState(false);
  const [showTracksModal, setShowTracksModal] = useState(false);
  const [showRecentModal, setShowRecentModal] = useState(false);

  useEffect(() => {
    // Demo mode: use placeholder data instead of hitting the API.
    if (demoMode) {
      setTopArtists(DEMO_TOP_ARTISTS);
      setTopTracks(DEMO_TOP_TRACKS);
      setRecentTracks(DEMO_RECENT_TRACKS);
      setFollowingCount(DEMO_FOLLOWING_COUNT);
      setPlaylistsCount(DEMO_PLAYLISTS_COUNT);
      // Report the demo's real, deduped volume rather than the constant's
      // hand-typed numbers, so the footnote can't drift from what's shown.
      setPersonality({
        ...DEMO_MUSIC_PERSONALITY,
        artistCount: DEMO_TOP_ARTISTS.length,
        trackCount: dedupeById([...DEMO_TOP_TRACKS, ...DEMO_RECENT_TRACKS])
          .length,
      });
      setLoadingTopItems(false);
      setAnalyzing(false);
      return;
    }
    let cancelled = false;
    (async () => {
      setLoadingTopItems(true);
      setAnalyzing(true);
      const [artistsRes, tracksRes, recentRes, followingRes, playlistsRes] =
        await Promise.all([
          // Larger samples so the analysis has genre / release-year signal;
          // the Top Picks preview still slices 3.
          getTopArtists("long_term", 50),
          getTopTracks("long_term", 50),
          getRecentlyPlayed(50),
          spotifyFetch<{ artists: { total: number } }>(
            "/me/following?type=artist&limit=1",
          ),
          spotifyFetch<{ total: number }>("/me/playlists?limit=1"),
        ]);
      if (cancelled) return;
      const artists = artistsRes.data?.items ?? [];
      const tracks = tracksRes.data?.items ?? [];
      const recent = dedupeRecent(recentRes.data?.items ?? []);
      setTopArtists(artists);
      setTopTracks(tracks);
      setRecentTracks(recent);
      setFollowingCount(followingRes.data?.artists.total ?? null);
      setPlaylistsCount(playlistsRes.data?.total ?? null);
      setLoadingTopItems(false);

      // Genres come from /me/top/artists (Spotify's batch /artists endpoint is
      // 403 for this app, and artist genres are increasingly empty anyway);
      // eras/stats come from the tracks — so the card degrades to whatever's
      // available rather than disappearing.
      setPersonality(
        analyzePersonality(artists, dedupeById([...tracks, ...recent])),
      );
      setAnalyzing(false);
    })();
    return () => {
      cancelled = true;
    };
  }, [demoMode]);

  const handleCloseArtists = useCallback(() => setShowArtistsModal(false), []);
  const handleCloseTracks = useCallback(() => setShowTracksModal(false), []);
  const handleCloseRecent = useCallback(() => setShowRecentModal(false), []);

  const plan = effectiveUser?.product
    ? effectiveUser.product.charAt(0).toUpperCase() +
      effectiveUser.product.slice(1)
    : null;

  if (showDemoPrompt) {
    return (
      <div>
        <PageHeader overline="Account" title="Profile" />
        <DemoNotice
          context="profile"
          reason={demoReason}
          onLoadDemo={onLoadDemo}
        />
        <div className={styles.actions}>
          <Button variant="secondary" icon="logout" onClick={onLogout}>
            Log out
          </Button>
        </div>
      </div>
    );
  }

  return (
    <>
      <div>
        <BackPlaylistButton onClick={onBack} />
        <PageHeader overline="Account" title="Profile" />

        <div className={`pm-surface-card ${styles.avatarCard}`}>
          <div className={`app-nav__avatar ${styles.avatar}`}>
            <UserAvatar
              imageUrl={avatarUrl}
              displayName={effectiveUser?.display_name}
            />
          </div>
          <div className={styles.info}>
            <div className={`${styles.displayName} pm-truncate`}>
              {effectiveUser?.display_name ?? "—"}
            </div>
            <div className={`${styles.email} pm-truncate`}>
              {effectiveUser?.email ?? "—"}
            </div>
          </div>
        </div>

        <div className={`pm-surface-card ${styles.statsCard}`}>
          <Stat value={plan} label="Plan" />
          <Stat value={playlistsCount} label="Playlists" />
          <Stat
            value={effectiveUser?.followers?.total ?? null}
            label="Followers"
          />
          <Stat value={followingCount} label="Following" />
        </div>

        <div className={styles.topSection}>
          <div className={`pm-overline-section ${styles.topSectionLabel}`}>
            Top Picks · All Time
          </div>

          <div className={styles.topColumns}>
            <div className={`pm-surface-card ${styles.topColumn}`}>
              <div className={styles.topColumnHead}>
                <span className={styles.topColumnLabel}>Artists</span>
                <Button
                  variant="secondary"
                  pill
                  disabled={loadingTopItems || topArtists.length === 0}
                  onClick={() => setShowArtistsModal(true)}
                >
                  See More
                </Button>
              </div>

              {loadingTopItems ? (
                Array.from({ length: 3 }).map((_, i) => (
                  <div
                    key={i}
                    className={`${styles.topSkeletonRow} pm-skeleton`}
                  />
                ))
              ) : topArtists.length === 0 ? (
                <p className={styles.topEmpty}>Not enough data yet</p>
              ) : (
                topArtists.slice(0, 3).map((a, i) => {
                  const img = a.images.at(-1)?.url;
                  return (
                    <div key={a.id} className={styles.topItem}>
                      <span className={styles.topRank}>{i + 1}</span>
                      {img ? (
                        <img
                          className={`${styles.topImg} ${styles.topImgCircle}`}
                          src={img}
                          alt={a.name}
                        />
                      ) : (
                        <div
                          className={`${styles.topImg} ${styles.topImgCircle} ${styles.topImgFallback}`}
                        />
                      )}
                      <span className={`${styles.topName} pm-truncate`}>
                        {a.name}
                      </span>
                    </div>
                  );
                })
              )}
            </div>

            <div className={`pm-surface-card ${styles.topColumn}`}>
              <div className={styles.topColumnHead}>
                <span className={styles.topColumnLabel}>Tracks</span>
                <Button
                  variant="secondary"
                  pill
                  disabled={loadingTopItems || topTracks.length === 0}
                  onClick={() => setShowTracksModal(true)}
                >
                  See More
                </Button>
              </div>

              {loadingTopItems ? (
                Array.from({ length: 3 }).map((_, i) => (
                  <div
                    key={i}
                    className={`${styles.topSkeletonRow} pm-skeleton`}
                  />
                ))
              ) : topTracks.length === 0 ? (
                <p className={styles.topEmpty}>Not enough data yet</p>
              ) : (
                topTracks.slice(0, 3).map((t, i) => {
                  const img = t.album.images.at(-1)?.url;
                  return (
                    <div key={t.id} className={styles.topItem}>
                      <span className={styles.topRank}>{i + 1}</span>
                      {img ? (
                        <img
                          className={`${styles.topImg} ${styles.topImgSquare}`}
                          src={img}
                          alt={t.name}
                        />
                      ) : (
                        <div
                          className={`${styles.topImg} ${styles.topImgSquare} ${styles.topImgFallback}`}
                        />
                      )}
                      <div className={styles.topTrackInfo}>
                        <span className={`${styles.topName} pm-truncate`}>
                          {t.name}
                        </span>
                        <span className={`${styles.topSub} pm-truncate`}>
                          {t.artists[0]?.name}
                        </span>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>

        <div className={styles.topSection}>
          <div className={`pm-overline-section ${styles.topSectionLabel}`}>
            Listening
          </div>

          <div className={styles.topColumns}>
            <MusicPersonality personality={personality} loading={analyzing} />

            <div className={`pm-surface-card ${styles.topColumn}`}>
              <div className={styles.topColumnHead}>
                <span className={styles.topColumnLabel}>Recently played</span>
                <Button
                  variant="secondary"
                  pill
                  disabled={loadingTopItems || recentTracks.length === 0}
                  onClick={() => setShowRecentModal(true)}
                >
                  See More
                </Button>
              </div>

              {loadingTopItems ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <div
                    key={i}
                    className={`${styles.topSkeletonRow} pm-skeleton`}
                  />
                ))
              ) : recentTracks.length === 0 ? (
                <p className={styles.topEmpty}>Nothing played recently</p>
              ) : (
                recentTracks.slice(0, 5).map((t, i) => {
                  const img = t.album.images.at(-1)?.url;
                  return (
                    <div key={`${t.id}-${i}`} className={styles.topItem}>
                      <span className={styles.topRank}>{i + 1}</span>
                      {img ? (
                        <img
                          className={`${styles.topImg} ${styles.topImgSquare}`}
                          src={img}
                          alt={t.name}
                        />
                      ) : (
                        <div
                          className={`${styles.topImg} ${styles.topImgSquare} ${styles.topImgFallback}`}
                        />
                      )}
                      <div className={styles.topTrackInfo}>
                        <span className={`${styles.topName} pm-truncate`}>
                          {t.name}
                        </span>
                        <span className={`${styles.topSub} pm-truncate`}>
                          {t.artists[0]?.name}
                        </span>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>

        <div className={styles.actions}>
          <Button variant="secondary" icon="logout" onClick={onLogout}>
            Log out
          </Button>
        </div>
      </div>

      {showArtistsModal && (
        <TopItemsModal
          type="artists"
          demoMode={demoMode}
          onClose={handleCloseArtists}
        />
      )}
      {showTracksModal && (
        <TopItemsModal
          type="tracks"
          demoMode={demoMode}
          onClose={handleCloseTracks}
        />
      )}
      {showRecentModal && (
        <RecentlyPlayedModal
          tracks={recentTracks}
          onClose={handleCloseRecent}
        />
      )}
    </>
  );
};

export default ProfileScreen;
