import type { Metadata } from "next";

import { LaunchSimulator } from "@/components/launch-simulator";

import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Studio",
  description:
    "Explore the Whisperframe rehearsal studio and simulate the launch reactions your next announcement could trigger.",
  alternates: {
    canonical: "/studio",
  },
  openGraph: {
    title: "Whisperframe Studio",
    description:
      "Run a launch rehearsal with scenario presets, launch temperature scoring, and a generated briefing output.",
    url: "/studio",
  },
  twitter: {
    title: "Whisperframe Studio",
    description:
      "Simulate launch reactions, trace the biggest pressure drivers, and generate a rehearsal brief.",
  },
};

export default function StudioPage() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroCopy}>
          <div>
            <p className="eyebrow">Interactive Studio</p>
            <h1>Rehearse the launch before the launch rehearses you.</h1>
          </div>

          <p>
            This studio models a simple version of the Whisperframe product: you describe the type
            of launch you are planning, start from a realistic preset, tune the risk conditions,
            and see how the backchannel reaction shifts in response.
          </p>

          <p>
            The point is not prediction theater. It is to surface narrative tension early enough
            that product, marketing, and support teams can actually fix it together.
          </p>
        </div>

        <aside className={styles.sidebar}>
          <article className={styles.sidebarCard}>
            <span>What this demo simulates</span>
            <ul>
              <li>Customer curiosity versus confusion</li>
              <li>Support ticket pressure after announcement day</li>
              <li>Leadership confidence in the rollout story</li>
            </ul>
          </article>

          <article className={styles.sidebarCard}>
            <span>What you leave with</span>
            <ul>
              <li>A recommended launch posture based on the current pressure profile</li>
              <li>The top factors creating launch risk right now</li>
              <li>A copyable rehearsal brief for the next planning session</li>
            </ul>
          </article>

          <article className={styles.sidebarCard}>
            <span>Most useful for</span>
            <ul>
              <li>AI feature launches with trust implications</li>
              <li>Pricing or packaging changes with stakeholder risk</li>
              <li>Brand shifts that require every team to retell the same story</li>
            </ul>
          </article>
        </aside>
      </section>

      <section className={styles.simulatorWrap}>
        <LaunchSimulator />
      </section>
    </main>
  );
}
