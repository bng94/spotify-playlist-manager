import type { PlaylistItem } from "../../../types";
import { formatDuration } from "../../../lib/playlistOperations";
import { useImageFallback } from "../../../hooks/useImageFallback";
import Checkbox from "../../../components/Checkbox/Checkbox";
import Icon from "../../../components/Icon/Icon";
import SpotifyLink from "../../../components/SpotifyLink/SpotifyLink";
import styles from "./TrackRow.module.css";

interface TrackRowProps {
  track: PlaylistItem;
  index: number;
  selected: boolean;
  isCurrent: boolean;
  isPaused: boolean;
  onSelect: (id: string) => void;
  onPlay: (index: number) => void;
  position: number;
  dragEnabled: boolean;
  isDragging: boolean;
  dropEdge: "above" | "below" | undefined;
  onDragStart: (position: number) => void;
  onDragOverRow: (position: number, edge: "above" | "below") => void;
  onDrop: () => void;
  onDragEnd: () => void;
  onGrabToggle: (position: number) => void;
  onKeyMove: (delta: number) => void;
  onKeyCancel: () => void;
}

const formatAddedAt = (iso: string): string =>
  new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

// Dragging is triggered from anywhere on the row, but nested controls
// (checkbox, the #-column play button, the Spotify link) need their own
// clicks/keypresses to keep working instead of the row hijacking the gesture.
const isInteractiveTarget = (el: HTMLElement) =>
  el.closest("button, a, input") !== null;

const TrackRow = ({
  track,
  index,
  selected,
  isCurrent,
  isPaused,
  onSelect,
  onPlay,
  position,
  dragEnabled,
  isDragging,
  dropEdge,
  onDragStart,
  onDragOverRow,
  onDrop,
  onDragEnd,
  onGrabToggle,
  onKeyMove,
  onKeyCancel,
}: TrackRowProps) => {
  const id = track.item?.id ?? "";
  const title = track.item?.name ?? "";
  const artist = track.item?.artists.map((a) => a.name).join(", ") ?? "";
  const album = track.item?.album.name;
  const albumThumb = track.item?.album.images.at(-1)?.url;
  const { failed: thumbFailed, onError: handleThumbError } =
    useImageFallback(albumThumb);
  const duration = track.item ? formatDuration(track.item.duration_ms) : "—";
  const addedAt = track.added_at ? formatAddedAt(track.added_at) : "—";

  return (
    <div
      className={[
        styles.row,
        selected && styles.selected,
        isDragging && styles.dragging,
        dropEdge === "above" && styles.dropAbove,
        dropEdge === "below" && styles.dropBelow,
      ]
        .filter(Boolean)
        .join(" ")}
      draggable={dragEnabled}
      tabIndex={dragEnabled ? 0 : undefined}
      aria-roledescription={dragEnabled ? "draggable song" : undefined}
      aria-describedby={dragEnabled ? "trackReorderInstructions" : undefined}
      onDragStart={(e) => {
        if (isInteractiveTarget(e.target as HTMLElement)) {
          e.preventDefault();
          return;
        }
        e.dataTransfer.effectAllowed = "move";
        e.dataTransfer.setData("text/plain", String(position));
        onDragStart(position);
      }}
      onDragOver={(e) => {
        e.preventDefault();
        const rect = e.currentTarget.getBoundingClientRect();
        const edge = e.clientY - rect.top < rect.height / 2 ? "above" : "below";
        onDragOverRow(position, edge);
      }}
      onDrop={(e) => {
        e.preventDefault();
        onDrop();
      }}
      onDragEnd={onDragEnd}
      onKeyDown={(e) => {
        if (!dragEnabled || isInteractiveTarget(e.target as HTMLElement)) return;
        if (e.key === " " || e.key === "Enter") {
          e.preventDefault();
          onGrabToggle(position);
        } else if (isDragging) {
          if (e.key === "ArrowUp") {
            e.preventDefault();
            onKeyMove(-1);
          } else if (e.key === "ArrowDown") {
            e.preventDefault();
            onKeyMove(1);
          } else if (e.key === "Escape") {
            e.preventDefault();
            onKeyCancel();
          }
        }
      }}
    >
      <Checkbox
        checked={selected}
        onChange={() => onSelect(id)}
        label={`Select ${title}`}
      />

      <div className={`${styles.indexCell} ${isCurrent ? styles.current : ""}`}>
        {isCurrent ? (
          <button
            type="button"
            className={styles.indexPlayBtn}
            aria-label={isPaused ? `Play ${title}` : `Pause ${title}`}
            onClick={() => onPlay(index)}
          >
            <Icon
              name={isPaused ? "player-play" : "player-pause"}
              size={14}
              color="var(--pm-green)"
            />
          </button>
        ) : (
          <>
            <span className={styles.indexNum}>{index + 1}</span>
            <button
              type="button"
              className={styles.indexHoverPlayBtn}
              aria-label={`Play ${title}`}
              onClick={() => onPlay(index)}
            >
              <Icon name="player-play" size={14} color="var(--ink-1)" />
            </button>
          </>
        )}
      </div>

      <div className={styles.titleCell}>
        <div className={styles.thumbWrap}>
          {albumThumb && !thumbFailed ? (
            <img
              src={albumThumb}
              alt=""
              className={styles.albumThumb}
              onError={handleThumbError}
            />
          ) : (
            <div className={styles.albumThumb} />
          )}
        </div>
        <div className={styles.titleMeta}>
          <div className={`${styles.titleRow} pm-truncate`}>
            <span
              className={`${styles.title} ${isCurrent ? styles.current : ""}`}
            >
              {title}
            </span>
            {track.item?.explicit && (
              <span className={styles.explicit} aria-label="Explicit">
                E
              </span>
            )}
          </div>
          <div className={`${styles.artist} pm-truncate`}>{artist}</div>
        </div>
      </div>

      <div className={`${styles.album} pm-truncate`}>{album ?? "—"}</div>

      <div className={styles.addedAt}>{addedAt}</div>

      <div className={styles.duration}>{duration}</div>

      {track.item?.external_urls.spotify ? (
        <SpotifyLink
          url={track.item?.external_urls.spotify}
          label={`Open ${title} on Spotify`}
          className={styles.openBtn}
        />
      ) : (
        <div />
      )}
    </div>
  );
};

export default TrackRow;
