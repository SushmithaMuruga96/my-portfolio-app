import Image from "next/image";
import styles from "./ProjectCard.module.css";

export default function ProjectCard({ title, description, images, link = "" }) {
  return (
    <article className={styles.card}>
      <div className={styles.imageGrid}>
        {images.map((img, idx) => (
          <div className={styles.imageLink} key={idx}>
            <Image
              src={img}
              alt={`${title} screenshot ${idx + 1}`}
              fill
              sizes="(max-width: 700px) 100vw, 50vw"
              className={styles.image}
            />
          </div>
        ))}
      </div>
      <div className={styles.content}>
        <p className={styles.label}>Selected project</p>
        <h2>{title}</h2>
        <p className={styles.description}>{description}</p>
        {link && (
          <a className={styles.viewLink} href={link}>
            View project <span aria-hidden="true">↗</span>
          </a>
        )}
      </div>
    </article>
  );
}
