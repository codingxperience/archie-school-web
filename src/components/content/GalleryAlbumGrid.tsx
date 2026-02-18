import Image from "next/image";
import type { GalleryAlbum } from "@/lib/content/types";
import styles from "./GalleryAlbumGrid.module.css";

interface GalleryAlbumGridProps {
  albums: GalleryAlbum[];
}

export function GalleryAlbumGrid({ albums }: GalleryAlbumGridProps) {
  return (
    <div className={styles.grid}>
      {albums.map((album) => (
        <article key={album.id} className={styles.card}>
          <div className={styles.imageWrap}>
            <Image
              src={album.coverImage}
              alt={`${album.title} album cover`}
              width={360}
              height={230}
              loading="lazy"
            />
          </div>
          <div className={styles.content}>
            <p className={styles.category}>{album.category}</p>
            <h3>{album.title}</h3>
            <p>{album.photoCount} photos</p>
          </div>
        </article>
      ))}
    </div>
  );
}
