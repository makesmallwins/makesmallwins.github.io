import Link from "next/link";
import styles from "./ConceptBadge.module.css";

export default function ConceptBadge() {
  return (
    <Link href="/#work" className={styles.badge}>
      <span className={styles.dot} aria-hidden="true" />
      <span>
        Concept project by <strong>Make Small Wins</strong>
      </span>
      <span className={styles.back}>← Back</span>
    </Link>
  );
}
