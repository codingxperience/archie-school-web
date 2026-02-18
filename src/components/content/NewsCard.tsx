import Link from "next/link";
import type { NewsPost } from "@/lib/content/types";
import { formatDateLong } from "@/lib/utils/date";
import styles from "./NewsCard.module.css";

interface NewsCardProps {
  post: NewsPost;
}

export function NewsCard({ post }: NewsCardProps) {
  return (
    <article className={styles.card}>
      <p className={styles.date}>{formatDateLong(post.dateISO)}</p>
      <h3>{post.title}</h3>
      <p>{post.summary}</p>
      <Link href={`/news-and-calendar#${post.slug}`} className={styles.link}>
        Read update
      </Link>
    </article>
  );
}
