import Link from "next/link";
import styles from "./InstitutionalTopbar.module.css";
import { siteSettings } from "@/lib/content/site";

export function InstitutionalTopbar() {
  return (
    <div className={styles.topbar}>
      <div className={`container ${styles.inner}`}>
        <p className={styles.meta}>{siteSettings.descriptor}</p>
        <div className={styles.links}>
          <a href={`tel:${siteSettings.phoneIntl}`} aria-label="Call Archie International School">
            {siteSettings.phoneDisplay}
          </a>
          <a href={siteSettings.whatsappUrl} target="_blank" rel="noreferrer">
            WhatsApp
          </a>
          <Link href="/connect-with-us">Visit Campus</Link>
        </div>
      </div>
    </div>
  );
}
