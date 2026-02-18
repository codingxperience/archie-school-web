import Link from "next/link";
import { loadEvents, loadNews, loadProgramStages, loadTeachers } from "@/lib/cms/loaders";
import { trustSignals } from "@/lib/content/site";
import { ProgramStageCard } from "@/components/content/ProgramStageCard";
import { SnapshotPanel } from "@/components/content/SnapshotPanel";
import { TeacherSpotlightCard } from "@/components/content/TeacherSpotlightCard";
import { EventHighlightCard } from "@/components/content/EventHighlightCard";
import { NewsCard } from "@/components/content/NewsCard";
import { ProspectusDownloadCard } from "@/features/prospectus/ProspectusDownloadCard";
import styles from "./welcome.module.css";

export default async function WelcomeExperiencePage() {
  const [stages, teachers, events, news] = await Promise.all([
    loadProgramStages(),
    loadTeachers(),
    loadEvents(),
    loadNews()
  ]);

  const spotlight = teachers.find((teacher) => teacher.spotlight) ?? teachers[0];
  const featuredEvents = events.filter((event) => event.featured).slice(0, 2);

  return (
    <>
      <section className={styles.entranceSection}>
        <div className={`container ${styles.entranceGrid}`}>
          <aside className={styles.leftFrame}>
            <p className="eyebrow">Institutional Confidence</p>
            <h1>Structured learning. Safe growth. Lasting foundations.</h1>
            <p>
              Archie International School is designed to nurture confident learners through deliberate routines,
              qualified teaching, and joyful engagement.
            </p>
            <div className={styles.actions}>
              <Link href="/admissions-pathway" className="button-primary">
                Begin Your Child&apos;s Journey
              </Link>
              <Link href="/connect-with-us" className="button-secondary">
                Schedule a Visit
              </Link>
            </div>
          </aside>

          <div className={styles.middleStatement}>
            <p className={styles.statementBadge}>Welcome Experience</p>
            <h2>Every school day balances care, discipline, and discovery.</h2>
            <p>
              Parents see safety and structure. Children feel belonging and activity. Administrators gain a clear,
              scalable system.
            </p>
            <ul>
              {trustSignals.map((signal) => (
                <li key={signal}>{signal}</li>
              ))}
            </ul>
          </div>

          <SnapshotPanel />
        </div>
        <div className={styles.accentLineA} aria-hidden />
        <div className={styles.accentLineB} aria-hidden />
      </section>

      <section className="section-space">
        <div className="container">
          <p className="eyebrow">Our Learning World</p>
          <h2 className="section-title">A developmental journey from foundation to mastery.</h2>
          <p className="section-description">
            Each stage is intentionally structured for cognitive growth, character formation, and academic readiness.
          </p>
          <div className="grid-3" style={{ marginTop: "1.4rem" }}>
            {stages.map((stage) => (
              <ProgramStageCard key={stage.key} stage={stage} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="container">
          <p className="eyebrow">Teacher Spotlight</p>
          <h2 className="section-title">Qualified educators shaping confident learners.</h2>
          <div style={{ marginTop: "1.2rem" }}>
            {spotlight ? <TeacherSpotlightCard teacher={spotlight} /> : null}
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="container">
          <div className={styles.splitSection}>
            <div>
              <p className="eyebrow">Event Highlights</p>
              <h2 className="section-title">Upcoming moments in school life.</h2>
              <div className={styles.eventStack}>
                {featuredEvents.map((event) => (
                  <EventHighlightCard key={event.id} event={event} />
                ))}
              </div>
            </div>
            <div>
              <p className="eyebrow">Latest News</p>
              <h2 className="section-title">Academic updates and community communication.</h2>
              <div className={styles.newsStack}>
                {news.slice(0, 2).map((post) => (
                  <NewsCard key={post.id} post={post} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="container">
          <ProspectusDownloadCard sourcePage="/" />
        </div>
      </section>
    </>
  );
}
