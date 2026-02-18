import Link from "next/link";
import styles from "./SiteHeader.module.css";

const navItems = [
  { href: "/", label: "Welcome" },
  { href: "/our-learning-world", label: "Our Learning World" },
  { href: "/life-at-archie", label: "Life at Archie" },
  { href: "/academic-philosophy", label: "Academic Philosophy" },
  { href: "/admissions-pathway", label: "Admissions Pathway" },
  { href: "/parent-portal", label: "Parent Portal" },
  { href: "/news-and-calendar", label: "News & Calendar" },
  { href: "/connect-with-us", label: "Connect With Us" }
];

export function SiteHeader() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link href="/" className={styles.brand} aria-label="Archie International School home">
          <span className={styles.brandMain}>ARCHIE</span>
          <span className={styles.brandSub}>International School</span>
        </Link>
        <nav aria-label="Primary">
          <ul className={styles.navList}>
            {navItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
