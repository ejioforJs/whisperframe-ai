import Link from "next/link";

import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <main className={styles.page}>
      <section className={styles.card}>
        <div className={styles.eyebrowWrap}>
          <p className="eyebrow">Lost Signal</p>
          <h1>This page missed the launch window.</h1>
        </div>

        <p>
          The route you tried to open is not here. Head back to the landing page or jump straight
          into the rehearsal studio to keep the momentum going.
        </p>

        <div className={styles.signalRow}>
          <article className={styles.signalCard}>
            <span>Customer signal</span>
            <strong>Confused</strong>
          </article>
          <article className={styles.signalCard}>
            <span>Support signal</span>
            <strong>Waiting for a clearer link</strong>
          </article>
          <article className={styles.signalCard}>
            <span>Recovery action</span>
            <strong>Reroute to a useful page</strong>
          </article>
        </div>

        <div className={styles.actions}>
          <Link href="/" className="solidButton">
            Go Home
          </Link>
          <Link href="/studio" className="ghostButton">
            Open Studio
          </Link>
        </div>
      </section>
    </main>
  );
}
