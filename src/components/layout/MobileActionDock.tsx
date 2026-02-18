import styles from "./MobileActionDock.module.css";
import { siteSettings } from "@/lib/content/site";

export function MobileActionDock() {
  return (
    <div className={styles.dock} aria-label="Mobile quick actions">
      <a href={`tel:${siteSettings.phoneIntl}`}>Call</a>
      <a href={siteSettings.whatsappUrl} target="_blank" rel="noreferrer">
        WhatsApp
      </a>
    </div>
  );
}
