import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";
import shellStyles from "../page-shell.module.css";

export const metadata: Metadata = buildPageMetadata(
  "Academic Philosophy",
  "Explore Archie International School's curriculum, values, and child-centered teaching approach.",
  "/academic-philosophy"
);

const pillars = [
  {
    title: "Curriculum Integrity",
    summary: "Clear outcomes in literacy, numeracy, inquiry, arts, and physical development."
  },
  {
    title: "Character and Values",
    summary: "Discipline, respect, responsibility, and service are built into daily routines."
  },
  {
    title: "Teaching Approach",
    summary: "Guided instruction, activity-based reinforcement, and reflective assessment cycles."
  }
];

export default function AcademicPhilosophyPage() {
  return (
    <>
      <section className={shellStyles.hero}>
        <div className="container">
          <div className={shellStyles.heroCard}>
            <p className="eyebrow">Academic Foundation</p>
            <h1>Academic Philosophy</h1>
            <p>
              Archie combines rigorous foundations with child-centered delivery so learners build mastery, confidence,
              and positive character.
            </p>
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="container">
          <div className="grid-3">
            {pillars.map((pillar) => (
              <article key={pillar.title} className="card">
                <h2>{pillar.title}</h2>
                <p>{pillar.summary}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
