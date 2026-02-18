import styles from "./MapEmbedLazy.module.css";

interface MapEmbedLazyProps {
  embedUrl: string;
}

export function MapEmbedLazy({ embedUrl }: MapEmbedLazyProps) {
  return (
    <div className={styles.frame}>
      <iframe
        title="Archie International School Location"
        src={embedUrl}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    </div>
  );
}
