import Image from "next/image";
import Link from "next/link";

import { LaunchSimulator } from "@/components/launch-simulator";
import {
  capabilities,
  forecastSignals,
  founderProfile,
  launchTracks,
  metrics,
  processSteps,
  testimonials,
} from "@/data/site-content";

import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroCopy}>
          <div>
            <p className="eyebrow">AI Launch Rehearsal</p>
            <h1>Hear the conversation your launch will trigger before it goes live.</h1>
          </div>

          <p>
            Whisperframe AI is a startup concept for teams shipping ambitious products, pricing
            changes, and AI agents. Instead of waiting for launch-day confusion to reveal itself,
            it simulates the hidden reactions across customers, support, and leadership first.
          </p>

          <div className={styles.heroActions}>
            <Link href="/studio" className="solidButton">
              Rehearse A Launch
            </Link>
            <Link href="#capabilities" className="ghostButton">
              Explore The Product
            </Link>
          </div>

          <div className={styles.metricGrid}>
            {metrics.map((metric) => (
              <article key={metric.label} className={styles.metricCard}>
                <strong>{metric.value}</strong>
                <span>{metric.label}</span>
              </article>
            ))}
          </div>
        </div>

        <aside className={styles.heroPanel}>
          <div className={styles.panelHead}>
            <span>Backchannel forecast</span>
            <span className={styles.panelBadge}>pre-launch</span>
          </div>

          <div className={styles.signalStack}>
            {forecastSignals.map((signal, index) => (
              <article key={signal.channel} className={styles.signalCard}>
                <div>
                  <div className={styles.signalLabel}>{signal.channel}</div>
                </div>
                <div className={styles.signalBar} aria-hidden="true">
                  <i style={{ width: `${72 - index * 13}%` }} />
                </div>
                <p>{signal.message}</p>
              </article>
            ))}
          </div>

          <div className={styles.panelQuote}>
            <strong>Current rehearsal insight</strong>
            <p>
              Ambition is not the problem. Untranslated ambition is. Launches fail when each team
              tells a slightly different version of the same story.
            </p>
          </div>
        </aside>
      </section>

      <section className={styles.ribbon} aria-label="Whisperframe themes">
        <span>launch anxiety mapping</span>
        <span>narrative drift detection</span>
        <span>support-load forecasting</span>
        <span>AI product storytelling</span>
      </section>

      <section className={styles.section} id="capabilities">
        <div className={styles.sectionIntro}>
          <p className="eyebrow">Core Capabilities</p>
          <h2>A strange startup idea with a very real product problem underneath it.</h2>
          <p>
            Teams rehearse demos, keynotes, investor meetings, and sales calls. Whisperframe
            extends that instinct to launches themselves.
          </p>
        </div>

        <div className={styles.cardGrid}>
          {capabilities.map((item, index) => (
            <article key={item.title} className={styles.card}>
              <span className={styles.cardIndex}>0{index + 1}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.section} id="tracks">
        <div className={styles.sectionIntro}>
          <p className="eyebrow">Launch Tracks</p>
          <h2>Built for the moments that feel exciting in the roadmap and fragile in the real world.</h2>
        </div>

        <div className={styles.trackGrid}>
          {launchTracks.map((track) => (
            <article key={track.title} className={styles.trackCard}>
              <h3>{track.title}</h3>
              <p>{track.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.processPanel}>
        <div className={styles.sectionIntro}>
          <p className="eyebrow">How It Works</p>
          <h2>Frame the launch. Rehearse the pressure. Ship with fewer surprises.</h2>
        </div>

        <div className={styles.processGrid}>
          {processSteps.map((item) => (
            <article key={item.step} className={styles.processCard}>
              <h3>{item.step}</h3>
              <p>{item.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.studioWrap}>
        <div className={styles.sectionIntro}>
          <p className="eyebrow">Mini Studio</p>
          <h2>Try the rehearsal workflow before you open the full studio.</h2>
          <p>
            Start from a launch preset, tune the pressure conditions, and generate a brief that
            captures what the team should fix before launch day.
          </p>
        </div>
        <LaunchSimulator compact />
      </section>

      <section className={styles.section}>
        <div className={styles.sectionIntro}>
          <p className="eyebrow">What Early Teams Say</p>
          <h2>It reads like the launch aftermath, only early enough to act on.</h2>
        </div>

        <div className={styles.testimonialGrid}>
          {testimonials.map((item) => (
            <article key={item.name} className={styles.testimonialCard}>
              <p>{item.quote}</p>
              <strong>{item.name}</strong>
              <span>{item.role}</span>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionIntro}>
          <p className="eyebrow">Founder</p>
          <h2>Meet James Solomon.</h2>
          <p>
            Whisperframe AI is being shaped around one practical question: how do teams spot
            launch confusion early enough to fix it before the market does?
          </p>
        </div>

        <div className={styles.founderCard}>
          <div className={styles.founderImageFrame}>
            <Image
              src="/founder.png"
              alt="James Solomon, founder of Whisperframe AI"
              width={800}
              height={800}
              className={styles.founderImage}
              sizes="(max-width: 1080px) 100vw, 280px"
            />
          </div>

          <div className={styles.founderCopy}>
            <div className={styles.founderMeta}>
              <strong>{founderProfile.name}</strong>
              <span>{founderProfile.role}</span>
            </div>

            <p className={styles.founderBio}>{founderProfile.bio}</p>

            <div className={styles.founderQuote}>
              <p>{founderProfile.quote}</p>
            </div>

            <div className={styles.founderFocus}>
              {founderProfile.focus.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.cta}>
        <div>
          <p className="eyebrow">MVP Direction</p>
          <h2>Turn launch intuition into a concrete rehearsal brief in one session.</h2>
          <p>Use the interactive studio to see how the concept works as a product.</p>
        </div>

        <Link href="/studio" className="solidButton">
          Open Whisperframe Studio
        </Link>
      </section>
    </main>
  );
}
