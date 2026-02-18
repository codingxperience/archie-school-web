import type { EventItem } from "@/lib/content/types";
import styles from "./EventHighlightCard.module.css";
import { formatDateLong } from "@/lib/utils/date";

interface EventHighlightCardProps {
  event: EventItem;
}

export function EventHighlightCard({ event }: EventHighlightCardProps) {
  return (
    <article className={styles.card}>
      <p className={styles.category}>{event.category}</p>
      <h3>{event.title}</h3>
      <p className={styles.date}>{formatDateLong(event.dateISO)}</p>
      <p>{event.summary}</p>
    </article>
  );
}
