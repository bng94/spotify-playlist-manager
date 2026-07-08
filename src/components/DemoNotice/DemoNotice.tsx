import Button from "@/components/Button/Button";
import styles from "./DemoNotice.module.css";

interface DemoNoticeProps {
  /** What the sample data will fill in, e.g. "playlists" or "profile". */
  context: string;
  onLoadDemo: () => void;
}
export const NOT_REGISTERED_MESSAGE =
  "The user is not registered for this application. Please request access from the developer or use a different account.";

const DemoNotice = ({ context, onLoadDemo }: DemoNoticeProps) => (
  <div className={`pm-surface-card ${styles.notice}`}>
    <div className={styles.badge}>Error 403</div>
    <p className={styles.message}>{NOT_REGISTERED_MESSAGE}</p>
    <p className={styles.hint}>
      This app is in Spotify's Development Mode, so it can only load real data
      for accounts the developer has added to the allowlist. You can still
      explore the interface with sample {context}.
    </p>
    <Button
      variant="primary"
      onClick={onLoadDemo}
      style={{
        width: "100%",
        justifyContent: "center",
      }}
    >
      Preview with demo data
    </Button>
  </div>
);

export default DemoNotice;
