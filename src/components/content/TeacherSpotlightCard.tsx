import Image from "next/image";
import type { TeacherProfile } from "@/lib/content/types";
import styles from "./TeacherSpotlightCard.module.css";

interface TeacherSpotlightCardProps {
  teacher: TeacherProfile;
}

export function TeacherSpotlightCard({ teacher }: TeacherSpotlightCardProps) {
  return (
    <article className={styles.card}>
      <div className={styles.imageWrap}>
        <Image
          src={teacher.image}
          alt={`${teacher.name}, ${teacher.role}`}
          width={280}
          height={230}
          loading="lazy"
        />
      </div>
      <div className={styles.content}>
        <h3>{teacher.name}</h3>
        <p className={styles.role}>{teacher.role}</p>
        <p className={styles.credentials}>{teacher.credentials}</p>
        <p>{teacher.summary}</p>
      </div>
    </article>
  );
}
