import Button from "@/components/Button/Button";
import styles from "./DemoNotice.module.css";

/** Why live data is unavailable — picks the notice's copy. */
export type DemoReason = "not-registered" | "app-config";

interface DemoNoticeProps {
  /** What the sample data will fill in, e.g. "playlists" or "profile". */
  context: string;
  reason: DemoReason;
  onLoadDemo: () => void;
}
export const NOT_REGISTERED_MESSAGE =
  "The user is not registered for this application. Please request access from the developer or use a different account.";

const APP_CONFIG_MESSAGE =
  "Active premium subscription required for the owner of the app.";

const CONTACT_EMAIL = "brandon.bing.ng@gmail.com";
const EMAIL_SUBJECT = "Interested in Playlist Manager for Spotify";
const EMAIL_BODY = `Hi Brandon,\n\nI came across your Playlist Manager for Spotify app and I'm interested in using it, can you enable it? `;
const contactHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(EMAIL_SUBJECT)}&body=${encodeURIComponent(EMAIL_BODY)}`;

const DemoNotice = ({ context, reason, onLoadDemo }: DemoNoticeProps) => (
  <div className={`pm-surface-card ${styles.notice}`}>
    <div className={styles.badge}>Error 403</div>
    {reason === "app-config" ? (
      <>
        <p className={styles.message}>{APP_CONFIG_MESSAGE}</p>
        <p className={styles.hint}>
          Spotify only serves real data to this app while the developer's
          account has an active Premium subscription. You can still explore the
          interface with sample {context}, or{" "}
          <a href={contactHref} className={styles.link}>
            contact the developer
          </a>
          .
        </p>
      </>
    ) : (
      <>
        <p className={styles.message}>{NOT_REGISTERED_MESSAGE}</p>
        <p className={styles.hint}>
          This app is in Spotify's Development Mode, so it can only load real
          data for accounts the developer has added to the allowlist. You can
          still explore the interface with sample {context}.
        </p>
      </>
    )}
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
