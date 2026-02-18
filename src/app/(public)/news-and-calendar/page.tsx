import type { Metadata } from "next";
import { loadEvents, loadNews } from "@/lib/cms/loaders";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { CalendarMonthView } from "@/features/calendar/CalendarMonthView";
import { NewsCard } from "@/components/content/NewsCard";
import shellStyles from "../page-shell.module.css";
import styles from "./news.module.css";

export const metadata: Metadata = buildPageMetadata(
  "News & Calendar",
  "Track school announcements, important dates, and event highlights at Archie International School.",
  "/news-and-calendar"
);

export default async function NewsAndCalendarPage() {
  const [events, news] = await Promise.all([loadEvents(), loadNews()]);

  return (
    <>
      <section className={shellStyles.hero}>
        <div className="container">
          <div className={shellStyles.heroCard}>
            <p className="eyebrow">School Communication</p>
            <h1>News & Calendar</h1>
            <p>
              Stay informed with upcoming academic dates, activity schedules, and institution updates for families.
            </p>
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="container">
          <p className="eyebrow">School Calendar</p>
          <h2 className="section-title">Upcoming dates and activities</h2>
          <div style={{ marginTop: "1.2rem" }}>
            <CalendarMonthView events={events} />
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="container">
          <p className="eyebrow">Latest Updates</p>
          <h2 className="section-title">News management stream</h2>
          <div className={styles.newsGrid}>
            {news.map((post) => (
              <div key={post.id} id={post.slug}>
                <NewsCard post={post} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
