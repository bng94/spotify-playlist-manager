import type { ReactNode } from "react";
import type {
  MusicPersonality as Personality,
  Slice,
} from "../../lib/musicPersonality";
import styles from "./MusicPersonality.module.css";

interface MusicPersonalityProps {
  personality: Personality | null;
  loading: boolean;
}

const EraList = ({ slices }: { slices: Slice[] }) => (
  <div className={styles.block}>
    <div className={styles.blockLabel}>Eras</div>
    {slices.map((s) => (
      <div key={s.label} className={styles.row}>
        <span className={`${styles.name} pm-truncate`}>{s.label}</span>
        <div className={styles.bar}>
          <div className={styles.barFill} style={{ width: `${s.percent}%` }} />
        </div>
        <span className={styles.pct}>{s.percent}%</span>
      </div>
    ))}
  </div>
);

// Renders as a single grid-column card so it can sit beside Recently Played.
const Shell = ({ children }: { children: ReactNode }) => (
  <div className={`pm-surface-card ${styles.card}`}>
    <div className={styles.head}>
      <span className={styles.headLabel}>Music personality</span>
    </div>
    {children}
  </div>
);

const MusicPersonality = ({ personality, loading }: MusicPersonalityProps) => {
  if (loading) {
    return (
      <Shell>
        <div className={`${styles.statementSkeleton} pm-skeleton`} />
        {Array.from({ length: 4 }, (_, i) => (
          <div key={i} className={`${styles.rowSkeleton} pm-skeleton`} />
        ))}
      </Shell>
    );
  }

  // Not enough data to analyze (no artists and no release years).
  if (!personality) {
    return (
      <Shell>
        <p className={styles.empty}>Not enough listening data yet</p>
      </Shell>
    );
  }

  return (
    <Shell>
      <p className={styles.statement}>{personality.statement}</p>

      {personality.eras.length > 0 && <EraList slices={personality.eras} />}

      <div className={styles.footnote}>
        From your top {personality.artistCount} artists and{" "}
        {personality.trackCount} tracks
      </div>
    </Shell>
  );
};

export default MusicPersonality;
