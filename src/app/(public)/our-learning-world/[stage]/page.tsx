import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { loadProgramStages } from "@/lib/cms/loaders";
import shellStyles from "../../page-shell.module.css";

interface StagePageProps {
  params: Promise<{
    stage: string;
  }>;
}

export async function generateStaticParams() {
  const stages = await loadProgramStages();
  return stages.map((stage) => ({ stage: stage.key }));
}

export async function generateMetadata({ params }: StagePageProps): Promise<Metadata> {
  const { stage } = await params;
  const stages = await loadProgramStages();
  const matched = stages.find((item) => item.key === stage);
  if (!matched) {
    return {};
  }

  return {
    title: matched.name,
    description: matched.focus
  };
}

export default async function StagePage({ params }: StagePageProps) {
  const { stage } = await params;
  const stages = await loadProgramStages();
  const matched = stages.find((item) => item.key === stage);

  if (!matched) {
    notFound();
  }

  return (
    <>
      <section className={shellStyles.hero}>
        <div className="container">
          <div className={shellStyles.heroCard}>
            <p className="eyebrow">{matched.ageRange}</p>
            <h1>{matched.name}</h1>
            <p>{matched.focus}</p>
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="container">
          <div className={shellStyles.split}>
            <article className="card">
              <h2>Learning Outcomes</h2>
              <ul>
                {matched.outcomes.map((outcome) => (
                  <li key={outcome}>{outcome}</li>
                ))}
              </ul>
            </article>
            <article className="card">
              <h2>Typical Day Rhythm</h2>
              <ul>
                {matched.dayRhythm.map((activity) => (
                  <li key={activity}>{activity}</li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
