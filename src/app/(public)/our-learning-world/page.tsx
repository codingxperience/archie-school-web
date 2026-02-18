import type { Metadata } from "next";
import { loadProgramStages } from "@/lib/cms/loaders";
import { ProgramStageCard } from "@/components/content/ProgramStageCard";
import { buildPageMetadata } from "@/lib/seo/metadata";
import shellStyles from "../page-shell.module.css";

export const metadata: Metadata = buildPageMetadata(
  "Our Learning World",
  "Explore Archie International School's Early Years, Lower Primary, and Upper Primary developmental journey.",
  "/our-learning-world"
);

export default async function OurLearningWorldPage() {
  const stages = await loadProgramStages();

  return (
    <>
      <section className={shellStyles.hero}>
        <div className="container">
          <div className={shellStyles.heroCard}>
            <p className="eyebrow">Developmental Journey</p>
            <h1>Our Learning World</h1>
            <p>
              Learners move through carefully designed stages that strengthen foundations first, then build academic
              confidence and leadership.
            </p>
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="container">
          <div className="grid-3">
            {stages.map((stage) => (
              <ProgramStageCard key={stage.key} stage={stage} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
