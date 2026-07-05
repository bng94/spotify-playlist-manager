import { useEffect } from "react";
import type { SpotifyTrack } from "../../types";
import Icon from "../../components/Icon/Icon";
import styles from "./TopItemsModal.module.css";

interface RecentlyPlayedModalProps {
  /** Already de-duplicated, newest first (up to 10). */
  tracks: SpotifyTrack[];
  onClose: () => void;
}

function RecentlyPlayedModal({ tracks, onClose }: RecentlyPlayedModalProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div
      className={styles.overlay}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div className={styles.box} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <h2 className={styles.title}>Recently Played</h2>
          <button
            className={styles.closeBtn}
            onClick={onClose}
            aria-label="Close"
          >
            <Icon name="x" size={16} />
          </button>
        </div>

        <div className={styles.body}>
          {tracks.length === 0 ? (
            <p className={styles.empty}>Nothing played recently.</p>
          ) : (
            tracks.map((t, i) => {
              const img = t.album.images.at(-1)?.url;
              return (
                <div key={`${t.id}-${i}`} className={styles.item}>
                  <span className={styles.rank}>{i + 1}</span>
                  {img ? (
                    <img
                      className={`${styles.img} ${styles.imgSquare}`}
                      src={img}
                      alt={t.name}
                    />
                  ) : (
                    <div
                      className={`${styles.img} ${styles.imgSquare} ${styles.imgFallback}`}
                    />
                  )}
                  <div className={styles.info}>
                    <div className={`${styles.name} pm-truncate`}>{t.name}</div>
                    <div className={`${styles.sub} pm-truncate`}>
                      {t.artists[0]?.name} · {t.album.name}
                    </div>
                  </div>
                  <a
                    href={`https://open.spotify.com/track/${t.id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.openBtn}
                    onClick={(e) => e.stopPropagation()}
                    aria-label={`Play ${t.name} on Spotify`}
                  >
                    Play on Spotify
                  </a>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}

export default RecentlyPlayedModal;
