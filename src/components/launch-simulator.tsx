"use client";

import { useState } from "react";

import styles from "./launch-simulator.module.css";

type LaunchType = "feature" | "pricing" | "agent" | "brand";

type LaunchSimulatorProps = {
  compact?: boolean;
};

type ForecastCard = {
  channel: string;
  score: number;
  mood: string;
  quote: string;
  action: string;
};

type LaunchScenario = {
  id: string;
  title: string;
  description: string;
  launchName: string;
  type: LaunchType;
  audienceSensitivity: number;
  novelty: number;
  readiness: number;
  clarity: number;
};

type CopyState = "idle" | "copied" | "error";

const launchTypeLabels: Record<LaunchType, string> = {
  feature: "New feature release",
  pricing: "Pricing change",
  agent: "AI agent rollout",
  brand: "Brand reposition",
};

const launchTypeBias: Record<LaunchType, number> = {
  feature: 4,
  pricing: 12,
  agent: 16,
  brand: 10,
};

const scenarioPresets: LaunchScenario[] = [
  {
    id: "agent-pilot",
    title: "Agent Assist Pilot",
    description: "A trust-sensitive AI workflow launch with adoption upside and support risk.",
    launchName: "Agent Inbox Copilot",
    type: "agent",
    audienceSensitivity: 4,
    novelty: 5,
    readiness: 3,
    clarity: 3,
  },
  {
    id: "pricing-reset",
    title: "Pricing Reset",
    description: "A packaging change that affects revenue, support, and customer confidence at once.",
    launchName: "Pro Plan Packaging Reset",
    type: "pricing",
    audienceSensitivity: 5,
    novelty: 3,
    readiness: 2,
    clarity: 3,
  },
  {
    id: "feature-ga",
    title: "Feature GA",
    description: "A broad release with good readiness but a risk of overpromising the workflow value.",
    launchName: "Workflow Canvas GA",
    type: "feature",
    audienceSensitivity: 3,
    novelty: 4,
    readiness: 4,
    clarity: 4,
  },
  {
    id: "brand-shift",
    title: "Narrative Shift",
    description: "A strategic reposition that needs every team telling the same story on day one.",
    launchName: "Platform Narrative Refresh",
    type: "brand",
    audienceSensitivity: 4,
    novelty: 4,
    readiness: 3,
    clarity: 2,
  },
];

const defaultScenario = scenarioPresets[0];

function getPressureIndex({
  type,
  audienceSensitivity,
  novelty,
  readiness,
  clarity,
}: {
  type: LaunchType;
  audienceSensitivity: number;
  novelty: number;
  readiness: number;
  clarity: number;
}) {
  return Math.min(
    99,
    Math.round(
      audienceSensitivity * 12 +
        novelty * 11 +
        (6 - readiness) * 10 +
        (6 - clarity) * 9 +
        launchTypeBias[type],
    ),
  );
}

function getTemperatureLabel(pressureIndex: number) {
  if (pressureIndex >= 78) {
    return "Volatile";
  }

  if (pressureIndex >= 56) {
    return "Tense";
  }

  return "Stable";
}

function getTemperatureNote(pressureIndex: number) {
  if (pressureIndex >= 78) {
    return "The story feels exposed. Tighten the promise and stage the rollout before launch day.";
  }

  if (pressureIndex >= 56) {
    return "The launch can work, but it needs sharper positioning and clearer operational prep.";
  }

  return "The launch reads as credible. Stay narrow and keep the monitoring plan visible.";
}

function getScaleNote(kind: "audience" | "novelty" | "readiness" | "clarity", value: number) {
  if (kind === "audience") {
    if (value >= 4) {
      return "Trust and positioning mistakes will travel quickly if the message lands poorly.";
    }

    if (value === 3) {
      return "The audience will notice inconsistencies, but they are still coachable with good messaging.";
    }

    return "The audience is relatively forgiving if the launch story stays useful and concrete.";
  }

  if (kind === "novelty") {
    if (value >= 4) {
      return "This asks people to learn a new behavior, which raises confusion risk on announcement day.";
    }

    if (value === 3) {
      return "The change is noticeable, so examples and framing still matter.";
    }

    return "The launch fits existing habits, which lowers the amount of explanation required.";
  }

  if (kind === "readiness") {
    if (value >= 4) {
      return "Operationally strong. The team can absorb questions without the launch wobbling.";
    }

    if (value === 3) {
      return "The basics are in place, but one rough edge could still turn into ticket pressure.";
    }

    return "Readiness is fragile. Day-one demand could outrun the current support and rollout plan.";
  }

  if (value >= 4) {
    return "The story is crisp enough for product, sales, and support to stay aligned.";
  }

  if (value === 3) {
    return "The message is understandable, but parts of the team may still retell it differently.";
  }

  return "Clarity is low. People will fill in the gaps with their own assumptions after launch.";
}

function getPressureDrivers({
  type,
  audienceSensitivity,
  novelty,
  readiness,
  clarity,
}: {
  type: LaunchType;
  audienceSensitivity: number;
  novelty: number;
  readiness: number;
  clarity: number;
}) {
  return [
    {
      impact: audienceSensitivity * 12,
      text:
        audienceSensitivity >= 4
          ? "Audience sensitivity is high, so unclear promises will get challenged fast."
          : "Audience sensitivity is moderate, which gives the story a little room to recover.",
    },
    {
      impact: novelty * 11,
      text:
        novelty >= 4
          ? "Novelty shock is elevated, which means the launch needs examples before ambition."
          : "Novelty is manageable, so the message can lean on adoption proof instead of translation.",
    },
    {
      impact: (6 - readiness) * 10,
      text:
        readiness <= 2
          ? "Operational readiness is the biggest internal risk right now."
          : "Readiness is serviceable, but the launch still needs visible guardrails.",
    },
    {
      impact: (6 - clarity) * 9,
      text:
        clarity <= 2
          ? "Message clarity is weak, so every team could tell a slightly different version of the launch."
          : "Clarity is improving, but the narrative still needs one shared explanation sheet.",
    },
    {
      impact: launchTypeBias[type],
      text:
        type === "pricing"
          ? "Pricing launches carry immediate emotional and revenue risk, so they attract scrutiny early."
          : type === "agent"
            ? "AI agent launches raise expectation and trust questions faster than the average feature release."
            : type === "brand"
              ? "Narrative shifts are judged on internal consistency as much as the idea itself."
              : "Feature releases are easier to place, but still need believable workflow value.",
    },
  ]
    .sort((left, right) => right.impact - left.impact)
    .slice(0, 3)
    .map((item) => item.text);
}

function getLaunchPosture({
  pressureIndex,
  readiness,
  clarity,
}: {
  pressureIndex: number;
  readiness: number;
  clarity: number;
}) {
  if (pressureIndex >= 82 || readiness <= 2 || clarity <= 2) {
    return {
      label: "Stage the rollout",
      note: "Tighten the story, publish guardrails, and launch in a narrower wave before you go broad.",
    };
  }

  if (pressureIndex >= 60) {
    return {
      label: "Launch with support scaffolding",
      note: "The concept is viable, but the launch should ship with setup guidance, FAQ coverage, and a visible response owner.",
    };
  }

  return {
    label: "Launch and monitor",
    note: "The launch reads as credible. Keep the promise narrow, watch the first feedback loop closely, and preserve message discipline.",
  };
}

function getForecast({
  type,
  pressureIndex,
  launchName,
}: {
  type: LaunchType;
  pressureIndex: number;
  launchName: string;
}): ForecastCard[] {
  const riskBand = pressureIndex >= 78 ? "high" : pressureIndex >= 56 ? "medium" : "low";
  const subject = launchName.trim() || launchTypeLabels[type];

  if (riskBand === "high") {
    return [
      {
        channel: "Customers",
        score: Math.min(98, pressureIndex + 6),
        mood: "Excited but skeptical",
        quote: `${subject} sounds powerful, but people will ask what it actually does for them in week one.`,
        action: "Cut the visionary language in half and lead with one immediate, believable win.",
      },
      {
        channel: "Support",
        score: Math.max(70, pressureIndex - 2),
        mood: "Bracing for load",
        quote: "The help queue is likely to fill with questions that should have been answered in the launch message itself.",
        action: "Write a preemptive support note and publish a simple limitations section on day one.",
      },
      {
        channel: "Leadership",
        score: Math.max(68, pressureIndex - 4),
        mood: "Protective",
        quote: "Internal confidence dips when the story sounds bold but the rollout mechanics still feel fuzzy.",
        action: "Add a rollout timeline with explicit guardrails, ownership, and fallback criteria.",
      },
    ];
  }

  if (riskBand === "medium") {
    return [
      {
        channel: "Customers",
        score: pressureIndex + 5,
        mood: "Interested",
        quote: `${subject} will land well if the launch page shows where it fits into current habits, not just the future vision.`,
        action: "Use a before-and-after workflow example instead of feature adjectives alone.",
      },
      {
        channel: "Support",
        score: pressureIndex - 3,
        mood: "Watchful",
        quote: "The team can handle the volume, but unclear setup steps will create avoidable friction.",
        action: "Ship a setup checklist and a short known-issues section with the announcement.",
      },
      {
        channel: "Leadership",
        score: pressureIndex - 6,
        mood: "Encouraged",
        quote: "Leaders will stay aligned if the narrative stays tight and every team tells the same story.",
        action: "Give sales, product, and support a shared narrative sheet before launch day.",
      },
    ];
  }

  return [
    {
      channel: "Customers",
      score: pressureIndex + 4,
      mood: "Reassured",
      quote: `${subject} feels understandable, credible, and easy to place inside the existing product story.`,
      action: "Keep the launch focused on one promised outcome and one proof point.",
    },
    {
      channel: "Support",
      score: Math.max(18, pressureIndex - 8),
      mood: "Ready",
      quote: "Questions stay manageable because expectations are set clearly before people click into the product.",
      action: "Prepare a lightweight FAQ and let support stay in listening mode instead of firefighting.",
    },
    {
      channel: "Leadership",
      score: Math.max(12, pressureIndex - 14),
      mood: "Calm",
      quote: "The launch reads as deliberate, which makes growth signals easier to trust after release.",
      action: "Track the same three success metrics across product, go-to-market, and support.",
    },
  ];
}

function getBrief({
  type,
  pressureIndex,
  clarity,
  readiness,
}: {
  type: LaunchType;
  pressureIndex: number;
  clarity: number;
  readiness: number;
}) {
  const brief = [
    pressureIndex >= 70
      ? "Replace broad claims with one clear user outcome in the hero message."
      : "Keep the launch promise narrow so momentum stays believable.",
    clarity <= 3
      ? "Create a shared narrative sheet for product, sales, and support before launch day."
      : "Reuse the same headline and explanation across every team-facing surface.",
    readiness <= 3
      ? "Publish launch-day guardrails and fallback steps so teams know what happens if adoption spikes."
      : "Pair the public launch with a simple operational checklist so execution stays crisp.",
  ];

  if (type === "pricing") {
    brief.push("Add a comparison table and a why-now explanation before announcing the pricing shift.");
  }

  if (type === "agent") {
    brief.push("State what the AI agent will not do yet, so trust rises instead of getting negotiated in support tickets.");
  }

  if (type === "brand") {
    brief.push("Show the old story next to the new story to make the reposition feel intentional, not abrupt.");
  }

  return brief;
}

function buildBriefText({
  launchName,
  launchType,
  pressureIndex,
  temperature,
  posture,
  drivers,
  forecast,
  brief,
}: {
  launchName: string;
  launchType: LaunchType;
  pressureIndex: number;
  temperature: string;
  posture: { label: string; note: string };
  drivers: string[];
  forecast: ForecastCard[];
  brief: string[];
}) {
  const subject = launchName.trim() || launchTypeLabels[launchType];

  return [
    `Whisperframe rehearsal brief: ${subject}`,
    `Launch type: ${launchTypeLabels[launchType]}`,
    `Pressure index: ${pressureIndex}/99`,
    `Launch temperature: ${temperature}`,
    `Recommended posture: ${posture.label}`,
    "",
    "Why this launch is reading this way:",
    ...drivers.map((driver, index) => `${index + 1}. ${driver}`),
    "",
    "Simulated channel reactions:",
    ...forecast.map(
      (item) => `- ${item.channel}: ${item.mood}. ${item.quote} Action: ${item.action}`,
    ),
    "",
    "Recommended actions:",
    ...brief.map((item, index) => `${index + 1}. ${item}`),
  ].join("\n");
}

export function LaunchSimulator({ compact = false }: LaunchSimulatorProps) {
  const [activeScenarioId, setActiveScenarioId] = useState(defaultScenario.id);
  const [launchName, setLaunchName] = useState(defaultScenario.launchName);
  const [launchType, setLaunchType] = useState<LaunchType>(defaultScenario.type);
  const [audienceSensitivity, setAudienceSensitivity] = useState(
    defaultScenario.audienceSensitivity,
  );
  const [novelty, setNovelty] = useState(defaultScenario.novelty);
  const [readiness, setReadiness] = useState(defaultScenario.readiness);
  const [clarity, setClarity] = useState(defaultScenario.clarity);
  const [copyState, setCopyState] = useState<CopyState>("idle");

  const activeScenario =
    scenarioPresets.find((scenario) => scenario.id === activeScenarioId) ?? defaultScenario;
  const pressureIndex = getPressureIndex({
    type: launchType,
    audienceSensitivity,
    novelty,
    readiness,
    clarity,
  });
  const temperature = getTemperatureLabel(pressureIndex);
  const temperatureNote = getTemperatureNote(pressureIndex);
  const posture = getLaunchPosture({
    pressureIndex,
    readiness,
    clarity,
  });
  const pressureDrivers = getPressureDrivers({
    type: launchType,
    audienceSensitivity,
    novelty,
    readiness,
    clarity,
  });
  const forecast = getForecast({
    type: launchType,
    pressureIndex,
    launchName,
  });
  const brief = getBrief({
    type: launchType,
    pressureIndex,
    clarity,
    readiness,
  });
  const briefText = buildBriefText({
    launchName,
    launchType,
    pressureIndex,
    temperature,
    posture,
    drivers: pressureDrivers,
    forecast,
    brief,
  });
  const subject = launchName.trim() || launchTypeLabels[launchType];

  function applyScenario(scenario: LaunchScenario) {
    setActiveScenarioId(scenario.id);
    setLaunchName(scenario.launchName);
    setLaunchType(scenario.type);
    setAudienceSensitivity(scenario.audienceSensitivity);
    setNovelty(scenario.novelty);
    setReadiness(scenario.readiness);
    setClarity(scenario.clarity);
    setCopyState("idle");
  }

  async function handleCopyBrief() {
    try {
      await navigator.clipboard.writeText(briefText);
      setCopyState("copied");
      window.setTimeout(() => setCopyState("idle"), 2400);
    } catch {
      setCopyState("error");
      window.setTimeout(() => setCopyState("idle"), 3000);
    }
  }

  return (
    <section className={`${styles.wrapper} ${compact ? styles.compact : ""}`}>
      <div className={styles.header}>
        <div className={styles.headerCopy}>
          <p className="eyebrow">Whisperframe Studio</p>
          <h2>
            {compact
              ? "Run a miniature launch rehearsal."
              : "Pressure-test the launch before people do."}
          </h2>
          <p>
            {compact
              ? "Choose a preset, tune the risk, and generate a launch brief you can bring into planning."
              : "Pick a launch pattern, adjust the pressure conditions, and turn the simulated reactions into a concrete pre-launch plan."}
          </p>
        </div>

        <div className={styles.scoreCard}>
          <span>Launch temperature</span>
          <strong>{temperature}</strong>
          <small>{pressureIndex}/99 pressure index</small>
          <p>{temperatureNote}</p>
        </div>
      </div>

      <div className={styles.grid}>
        <div className={styles.controls}>
          <div className={styles.presetCard}>
            <div className={styles.cardIntro}>
              <span>Scenario presets</span>
              <strong>Start from a realistic launch pattern</strong>
            </div>

            <div className={styles.presetGrid}>
              {scenarioPresets.map((scenario) => (
                <button
                  key={scenario.id}
                  type="button"
                  className={`${styles.presetButton} ${
                    scenario.id === activeScenarioId ? styles.presetButtonActive : ""
                  }`}
                  onClick={() => applyScenario(scenario)}
                >
                  <strong>{scenario.title}</strong>
                  <span>{scenario.description}</span>
                </button>
              ))}
            </div>
          </div>

          <div className={styles.controlGrid}>
            <label className={styles.control}>
              <span>Launch name</span>
              <input
                value={launchName}
                onChange={(event) => {
                  setLaunchName(event.target.value);
                  setCopyState("idle");
                }}
                placeholder="Name the moment you are about to ship"
              />
            </label>

            <label className={styles.control}>
              <span>Launch type</span>
              <select
                value={launchType}
                onChange={(event) => {
                  setLaunchType(event.target.value as LaunchType);
                  setCopyState("idle");
                }}
              >
                {Object.entries(launchTypeLabels).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label className={styles.control}>
            <div className={styles.rangeHeader}>
              <span>Audience sensitivity</span>
              <strong>{audienceSensitivity}/5</strong>
            </div>
            <input
              type="range"
              min="1"
              max="5"
              value={audienceSensitivity}
              onChange={(event) => {
                setAudienceSensitivity(Number(event.target.value));
                setCopyState("idle");
              }}
            />
            <small className={styles.controlNote}>{getScaleNote("audience", audienceSensitivity)}</small>
          </label>

          <label className={styles.control}>
            <div className={styles.rangeHeader}>
              <span>Novelty shock</span>
              <strong>{novelty}/5</strong>
            </div>
            <input
              type="range"
              min="1"
              max="5"
              value={novelty}
              onChange={(event) => {
                setNovelty(Number(event.target.value));
                setCopyState("idle");
              }}
            />
            <small className={styles.controlNote}>{getScaleNote("novelty", novelty)}</small>
          </label>

          <label className={styles.control}>
            <div className={styles.rangeHeader}>
              <span>Operational readiness</span>
              <strong>{readiness}/5</strong>
            </div>
            <input
              type="range"
              min="1"
              max="5"
              value={readiness}
              onChange={(event) => {
                setReadiness(Number(event.target.value));
                setCopyState("idle");
              }}
            />
            <small className={styles.controlNote}>{getScaleNote("readiness", readiness)}</small>
          </label>

          <label className={styles.control}>
            <div className={styles.rangeHeader}>
              <span>Message clarity</span>
              <strong>{clarity}/5</strong>
            </div>
            <input
              type="range"
              min="1"
              max="5"
              value={clarity}
              onChange={(event) => {
                setClarity(Number(event.target.value));
                setCopyState("idle");
              }}
            />
            <small className={styles.controlNote}>{getScaleNote("clarity", clarity)}</small>
          </label>

          <div className={styles.utilityRow}>
            <button
              type="button"
              className={styles.secondaryButton}
              onClick={() => applyScenario(activeScenario)}
            >
              Reset to preset
            </button>
            <p className={styles.utilityCopy}>
              Active preset: <strong>{activeScenario.title}</strong>
            </p>
          </div>
        </div>

        <div className={styles.output}>
          <div className={styles.summaryGrid}>
            <article className={styles.summaryCard}>
              <div className={styles.cardIntro}>
                <span>Recommended posture</span>
                <strong>{posture.label}</strong>
              </div>
              <p>{posture.note}</p>
            </article>

            <article className={styles.summaryCard}>
              <div className={styles.cardIntro}>
                <span>Top pressure drivers</span>
                <strong>Why this launch feels {temperature.toLowerCase()}</strong>
              </div>
              <ul className={styles.driverList}>
                {pressureDrivers.map((driver) => (
                  <li key={driver}>{driver}</li>
                ))}
              </ul>
            </article>
          </div>

          <div className={styles.channelGrid}>
            {forecast.map((item) => (
              <article key={item.channel} className={styles.channelCard}>
                <div className={styles.channelHeader}>
                  <span>{item.channel}</span>
                  <strong>{item.mood}</strong>
                </div>
                <div className={styles.signalTrack} aria-hidden="true">
                  <i style={{ width: `${item.score}%` }} />
                </div>
                <p>{item.quote}</p>
                <small>{item.action}</small>
              </article>
            ))}
          </div>

          <div className={styles.briefCard}>
            <div className={styles.briefHeader}>
              <div>
                <span>Rehearsal brief</span>
                <strong>{subject}</strong>
              </div>
              <small>{launchTypeLabels[launchType]}</small>
            </div>

            <p className={styles.briefLead}>
              {subject} is currently reading as {temperature.toLowerCase()}. {temperatureNote}
            </p>

            <ul>
              {brief.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <div className={styles.briefActions}>
              <button type="button" className={styles.primaryButton} onClick={handleCopyBrief}>
                {copyState === "copied"
                  ? "Brief copied"
                  : copyState === "error"
                    ? "Clipboard unavailable"
                    : "Copy rehearsal brief"}
              </button>

              <button
                type="button"
                className={styles.secondaryButton}
                onClick={() => applyScenario(activeScenario)}
              >
                Restore preset
              </button>
            </div>

            <p className={styles.copyStatus} aria-live="polite">
              {copyState === "copied"
                ? "The full rehearsal brief has been copied to your clipboard."
                : copyState === "error"
                  ? "Copy failed in this browser session, but the generated brief is still up to date on screen."
                  : "Copy the generated brief to bring the scenario into launch planning, support prep, or messaging review."}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
