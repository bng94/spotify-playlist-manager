import type { NowPlayingTrack } from "../../types";
import { formatDuration } from "../../lib/playlistOperations";
import { useImageFallback } from "../../hooks/useImageFallback";
import Icon from "../Icon/Icon";
import IconButton from "../IconButton/IconButton";
import styles from "./NowPlayingBar.module.css";

interface NowPlayingBarProps {
  track: NowPlayingTrack | undefined;
  playlistName: string | undefined;
  isPlaying: boolean;
  position: number;
  volume: number;
  hasError: boolean;
  /** Sample-preview mode: playback can't run, so show a link to Spotify. */
  demoMode?: boolean;
  onTogglePlay: () => void;
  onPrev: () => void;
  onNext: () => void;
  onSeek: (positionMs: number) => void;
  onVolumeChange: (volume: number) => void;
}

const volumeIcon = (v: number) => {
  if (v === 0) return "volume-off";
  if (v < 0.35) return "volume";
  if (v < 0.7) return "volume-2";
  return "volume-3";
};

const NowPlayingBar = ({
  track,
  playlistName,
  isPlaying,
  position,
  volume,
  hasError,
  demoMode,
  onTogglePlay,
  onPrev,
  onNext,
  onSeek,
  onVolumeChange,
}: NowPlayingBarProps) => {
  const { failed: artFailed, onError: handleArtError } = useImageFallback(
    track?.id,
  );

  if (!track) return null;

  const albumArt = track.album.images.at(-1)?.url;
  const duration = track.duration_ms;
  const clampedPosition = Math.min(position, duration);
  const progress = duration > 0 ? (clampedPosition / duration) * 100 : 0;
  const artists = track.artists.map((a) => a.name).join(", ");
  const trackUrl = `https://open.spotify.com/track/${track.id}`;
  const secondaryLine = playlistName
    ? `${track.album.name} • ${playlistName}`
    : track.album.name;

  // Sample preview: no real playback is possible, so instead of the transport
  // bar show the selected song with a single "Play song on Spotify" link.
  if (demoMode) {
    return (
      <div className={styles.dock}>
        <div className={styles.demoBar}>
          <div className={styles.trackInfo}>
            {albumArt && !artFailed && (
              <img
                src={albumArt}
                alt=""
                className={styles.albumArt}
                onError={handleArtError}
              />
            )}
            <div className={styles.trackMeta}>
              <div className={`${styles.trackTitle} pm-truncate`}>
                {track.name} <span className={styles.sep}>•</span> {artists}
              </div>
              <div className={`${styles.trackArtist} pm-truncate`}>
                {secondaryLine}
              </div>
            </div>
          </div>
          <a
            href={trackUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`pm-btn pm-btn--primary pm-btn--pill ${styles.demoPlayBtn}`}
          >
            <Icon name="brand-spotify" size={15} />
            Play song on Spotify
          </a>
        </div>
      </div>
    );
  }

  // Try the native app first (spotify: URI opens the installed desktop or
  // mobile app). On phones/tablets, if nothing takes over within ~1.2s, fall
  // back to the web page (which prompts to open/install the app or the store).
  // On desktop we deliberately skip that redirect: launching the desktop app
  // doesn't reliably background the tab, so a timeout there would wrongly yank
  // an installed-app user to the web player. The browser's own "Open Spotify?"
  // prompt handles the desktop case instead.
  const launchSpotifyApp = () => {
    const appUri = `spotify:track:${track.id}`;
    const isMobile =
      /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) ||
      (navigator.maxTouchPoints > 1 && /Macintosh/.test(navigator.userAgent));

    let handled = false;
    const onLeave = (e: Event) => {
      // Ignore the "returned to page" half of visibilitychange.
      if (e.type === "visibilitychange" && !document.hidden) return;
      // Tab backgrounded / unloaded → the native app took over.
      handled = true;
      cleanup();
    };
    const cleanup = () => {
      document.removeEventListener("visibilitychange", onLeave);
      window.removeEventListener("pagehide", onLeave);
    };
    document.addEventListener("visibilitychange", onLeave);
    window.addEventListener("pagehide", onLeave);

    if (isMobile) {
      window.setTimeout(() => {
        cleanup();
        if (!handled) window.location.href = trackUrl;
      }, 1200);
    }

    window.location.href = appUri;
  };

  return (
    <div className={styles.dock}>
      {/* Mobile-only: hand off to the native Spotify app for the current track */}
      <a
        href={trackUrl}
        onClick={(e) => {
          e.preventDefault();
          launchSpotifyApp();
        }}
        className={styles.openInAppBtn}
      >
        Play on Spotify App
      </a>

      <div className={styles.bar}>
        <div className={styles.trackInfo}>
          {albumArt && !artFailed && (
            <img
              src={albumArt}
              alt=""
              className={styles.albumArt}
              onError={handleArtError}
            />
          )}
          <div className={styles.trackMeta}>
            <div className={`${styles.trackTitle} pm-truncate`}>
              {track.name} <span className={styles.sep}>•</span> {artists}
            </div>
            <div className={`${styles.trackArtist} pm-truncate`}>
              {secondaryLine}
            </div>
          </div>
        </div>

        <div className={styles.center}>
          {hasError ? (
            <a
              href={trackUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`pm-btn pm-btn--primary pm-btn--pill ${styles.spotifyFallbackBtn}`}
            >
              Play song on Spotify
            </a>
          ) : (
            <div className={styles.transport}>
              <IconButton
                icon="player-skip-back"
                size={18}
                label="Previous"
                onClick={onPrev}
              />
              <button
                type="button"
                aria-label={isPlaying ? "Pause" : "Play"}
                onClick={onTogglePlay}
                className={styles.playBtn}
              >
                <Icon
                  name={isPlaying ? "player-pause" : "player-play"}
                  size={17}
                  color="var(--ink-on-accent)"
                />
              </button>
              <IconButton
                icon="player-skip-forward"
                size={18}
                label="Next"
                onClick={onNext}
              />
            </div>
          )}

          <div className={styles.progressRow}>
            <span className={styles.timeLabel}>
              {formatDuration(clampedPosition)}
            </span>
            <div
              className={`${styles.progressTrack} ${hasError ? styles.disabledTrack : ""}`}
            >
              <div
                className={styles.progressFill}
                style={{ width: `${progress}%` }}
              />
              <input
                type="range"
                className={styles.progressInput}
                min={0}
                max={duration}
                value={clampedPosition}
                onChange={(e) => onSeek(Number(e.target.value))}
                aria-label="Seek"
                disabled={hasError}
              />
            </div>
            <span className={styles.timeLabel}>{formatDuration(duration)}</span>
          </div>
        </div>

        <div className={styles.secondaryControls}>
          <div className={styles.volumeControl}>
            <Icon name={volumeIcon(volume)} size={16} color="var(--ink-3)" />
            <div
              className={`${styles.volumeTrack} ${hasError ? styles.disabledTrack : ""}`}
            >
              <div
                className={styles.volumeFill}
                style={{ width: `${volume * 100}%` }}
              />
              <input
                type="range"
                className={styles.volumeInput}
                min={0}
                max={1}
                step={0.01}
                value={volume}
                onChange={(e) => onVolumeChange(Number(e.target.value))}
                aria-label="Volume"
                disabled={hasError}
              />
            </div>
          </div>
        </div>

        {/* Mobile-only: slim non-interactive progress line, like Spotify's mini player */}
        <div className={styles.mobileProgress} aria-hidden="true">
          <div
            className={styles.mobileProgressFill}
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
};

export default NowPlayingBar;
