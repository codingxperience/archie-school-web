import Link from "next/link";
import type { ProgramStage } from "@/lib/content/types";
import styles from "./ProgramStageCard.module.css";

interface ProgramStageCardProps {
  stage: ProgramStage;
}

export function ProgramStageCard({ stage }: ProgramStageCardProps) {
  return (
    <article className={styles.card}>
      <p className={styles.age}>{stage.ageRange}</p>
      <h3>{stage.name}</h3>
      <p>{stage.focus}</p>
      <ul>
        {stage.outcomes.map((outcome) => (
          <li key={outcome}>{outcome}</li>
        ))}
      </ul>
      <Link href={`/our-learning-world/${stage.key}`} className={styles.link}>
        View {stage.name}
      </Link>
    </article>
  );
}
