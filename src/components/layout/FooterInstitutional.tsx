import Link from "next/link";
import styles from "./FooterInstitutional.module.css";
import { siteSettings } from "@/lib/content/site";

export function FooterInstitutional() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <section>
          <h2 className={styles.heading}>Archie International School</h2>
          <p>{siteSettings.descriptor}</p>
          <p>{siteSettings.address}</p>
          <p>{siteSettings.postal}</p>
        </section>
        <section>
          <h2 className={styles.heading}>Explore</h2>
          <ul className={styles.links}>
            <li>
              <Link href="/our-learning-world">Our Learning World</Link>
            </li>
            <li>
              <Link href="/admissions-pathway">Admissions Pathway</Link>
            </li>
            <li>
              <Link href="/news-and-calendar">News & Calendar</Link>
            </li>
            <li>
              <Link href="/connect-with-us">Connect With Us</Link>
            </li>
          </ul>
        </section>
        <section>
          <h2 className={styles.heading}>Quick Actions</h2>
          <div className={styles.actions}>
            <a href={`tel:${siteSettings.phoneIntl}`} className="button-secondary">
              Call School
            </a>
            <a href={siteSettings.whatsappUrl} target="_blank" rel="noreferrer" className="button-primary">
              WhatsApp
            </a>
          </div>
        </section>
      </div>
      <div className={styles.bottom}>
        <div className="container">
          <small>
            {new Date().getFullYear()} Archie International School. Structured learning, safe growth.
          </small>
        </div>
      </div>
    </footer>
  );
}
