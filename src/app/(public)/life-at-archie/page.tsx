import type { Metadata } from "next";
import { loadEvents, loadGallery } from "@/lib/cms/loaders";
import { EventHighlightCard } from "@/components/content/EventHighlightCard";
import { GalleryAlbumGrid } from "@/components/content/GalleryAlbumGrid";
import { buildPageMetadata } from "@/lib/seo/metadata";
import shellStyles from "../page-shell.module.css";
import styles from "./life.module.css";

export const metadata: Metadata = buildPageMetadata(
  "Life at Archie",
  "Discover clubs, arts, sports, classroom activities, and community life at Archie International School.",
  "/life-at-archie"
);

const lifeFilters = ["Clubs", "Arts", "Sports", "Classroom Activities", "Community"];

export default async function LifeAtArchiePage() {
  const [events, albums] = await Promise.all([loadEvents(), loadGallery()]);

  return (
    <>
      <section className={shellStyles.hero}>
        <div className="container">
          <div className={shellStyles.heroCard}>
            <p className="eyebrow">Student Experience</p>
            <h1>Life at Archie</h1>
            <p>
              Learning extends beyond lessons through clubs, arts, sport, collaborative activities, and community
              experiences.
            </p>
            <div className={styles.filterRow} aria-label="Activity categories">
              {lifeFilters.map((filter) => (
                <span key={filter} className={styles.filterPill}>
                  {filter}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="container">
          <p className="eyebrow">Event Highlights</p>
          <h2 className="section-title">Upcoming student life moments</h2>
          <div className={styles.eventGrid}>
            {events.map((event) => (
              <EventHighlightCard key={event.id} event={event} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="container">
          <p className="eyebrow">Photo Gallery</p>
          <h2 className="section-title">Structured, active, and engaging school days</h2>
          <div style={{ marginTop: "1.4rem" }}>
            <GalleryAlbumGrid albums={albums} />
          </div>
        </div>
      </section>
    </>
  );
}
