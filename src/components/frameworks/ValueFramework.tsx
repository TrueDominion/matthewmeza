"use client";

import type React from "react";
import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import {
  AnimatedBeam,
  type BeamAnchor,
  type BeamRoute,
} from "@/components/ui/animated-beam";
import { cn } from "@/lib/utils";
import {
  DECISIONS,
  EDGE_COLORS,
  EDGE_LABELS,
  EDGES,
  NODES,
  PRINCIPLES,
  type EdgeKind,
  type FrameworkEdge,
  type NodeId,
} from "./valueFramework.data";
import styles from "./ValueFramework.module.scss";

type Geometry = {
  fromAnchor: BeamAnchor;
  toAnchor: BeamAnchor;
  route?: BeamRoute;
  reverse?: boolean;
};

function geometry(edge: FrameworkEdge): Geometry {
  switch (edge.kind) {
    case "lateral":
      return { fromAnchor: "right", toAnchor: "left" };
    case "monitoring":
      return { fromAnchor: "right", toAnchor: "right", route: "gutter-right" };
    case "feedback":
      return { fromAnchor: "left", toAnchor: "left", route: "gutter-left" };
    default:
      return { fromAnchor: "bottom", toAnchor: "top" };
  }
}

const DURATION: Record<EdgeKind, number> = {
  mandate: 3,
  lateral: 2.6,
  decision: 3.2,
  monitoring: 4.2,
  feedback: 5,
};

/*
 * Guided cycle. Borrowed from the ink-orbit features bento: one node lit at a
 * time, a quiet mono status line, a hatched plate with registration brackets.
 * Step 0 is the "how to read it" intro; the rest walk the loop in order.
 */
const TOUR: (NodeId | null)[] = [
  null,
  "goal",
  "analysis",
  "planning",
  "control",
  "investment",
  "financing",
  "distribution",
  "liquidity",
  "risk",
  "valuation",
];

const STAGES: { label: string; ids: NodeId[] }[] = [
  { label: "Objective", ids: ["goal"] },
  { label: "Functions", ids: ["analysis", "planning", "control"] },
  { label: "Decisions", ids: DECISIONS },
  { label: "Outcome", ids: ["risk"] },
  { label: "Score", ids: ["valuation"] },
];

const STEP_MS = 7000;
const TICK_MS = 100;

export function ValueFramework() {
  const containerRef = useRef<HTMLDivElement>(null);
  const refs: Record<NodeId, React.RefObject<HTMLButtonElement | null>> = {
    goal: useRef<HTMLButtonElement>(null),
    analysis: useRef<HTMLButtonElement>(null),
    planning: useRef<HTMLButtonElement>(null),
    control: useRef<HTMLButtonElement>(null),
    investment: useRef<HTMLButtonElement>(null),
    financing: useRef<HTMLButtonElement>(null),
    distribution: useRef<HTMLButtonElement>(null),
    liquidity: useRef<HTMLButtonElement>(null),
    risk: useRef<HTMLButtonElement>(null),
    valuation: useRef<HTMLButtonElement>(null),
  };

  const [selected, setSelected] = useState<NodeId | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const autoStarted = useRef(false);

  // Start the walk once, the first time the framework is on screen.
  useEffect(() => {
    const el = rootRef.current;
    if (!el || autoStarted.current) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      (es) => {
        if (es.some((e) => e.isIntersecting) && !autoStarted.current) {
          autoStarted.current = true;
          setPlaying(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const running = playing && !hovering;
  // Reading pauses the walk; the controls themselves do not.
  const pauseOnHover = {
    onMouseEnter: () => setHovering(true),
    onMouseLeave: () => setHovering(false),
  };
  const step = Math.max(0, TOUR.indexOf(selected));

  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => setElapsed((e) => e + TICK_MS), TICK_MS);
    return () => clearInterval(t);
  }, [running]);

  useEffect(() => {
    if (elapsed < STEP_MS) return;
    setElapsed(0);
    setSelected(TOUR[(step + 1) % TOUR.length]);
  }, [elapsed, step]);

  const goTo = (i: number) => {
    setElapsed(0);
    setSelected(TOUR[(i + TOUR.length) % TOUR.length]);
  };

  const neighbours = useMemo(() => {
    if (!selected) return new Set<NodeId>();
    const set = new Set<NodeId>([selected]);
    for (const e of EDGES) {
      if (e.from === selected) set.add(e.to);
      if (e.to === selected) set.add(e.from);
    }
    return set;
  }, [selected]);

  const toggle = (id: NodeId) => {
    setPlaying(false);
    setElapsed(0);
    setSelected((cur) => (cur === id ? null : id));
  };
  const pick = (id: NodeId | null) => {
    setPlaying(false);
    setElapsed(0);
    setSelected(id);
  };

  const nodeProps = (id: NodeId) => ({
    ref: refs[id],
    type: "button" as const,
    "aria-pressed": selected === id,
    "aria-controls": "vf-detail",
    onClick: () => toggle(id),
    "data-state":
      selected === id
        ? "active"
        : selected && !neighbours.has(id)
          ? "muted"
          : "idle",
  });

  const detail = selected ? NODES[selected] : null;
  const inbound = selected ? EDGES.filter((e) => e.to === selected) : [];
  const outbound = selected ? EDGES.filter((e) => e.from === selected) : [];
  const nextId = TOUR[step + 1] ?? null;
  const stepLabel = selected
    ? (NODES[selected].short ?? NODES[selected].title)
    : "how to read it";

  return (
    <div ref={rootRef} className={styles.root}>
      <div className={styles.tour}>
        <div className={styles.controls}>
          <button
            type="button"
            className={styles.iconBtn}
            onClick={() => goTo(step - 1)}
            aria-label="Previous step"
          >
            <ChevronLeft size={16} strokeWidth={1.75} aria-hidden="true" />
          </button>
          <button
            type="button"
            className={cn(styles.iconBtn, styles.playBtn)}
            onClick={() => setPlaying((p) => !p)}
            aria-pressed={playing}
            aria-label={playing ? "Pause the walk-through" : "Walk the cycle"}
          >
            {playing ? (
              <Pause size={14} strokeWidth={2} aria-hidden="true" />
            ) : (
              <Play size={14} strokeWidth={2} aria-hidden="true" />
            )}
            <span>{playing ? "Pause" : "Walk the cycle"}</span>
          </button>
          <button
            type="button"
            className={styles.iconBtn}
            onClick={() => goTo(step + 1)}
            aria-label="Next step"
          >
            <ChevronRight size={16} strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>

        <ol className={styles.rail} aria-label="Steps in the cycle">
          {STAGES.map((stage) => (
            <li key={stage.label} className={styles.stage}>
              <span className={styles.stageLabel}>{stage.label}</span>
              <span className={styles.dots}>
                {stage.ids.map((id) => {
                  const i = TOUR.indexOf(id);
                  return (
                    <button
                      key={id}
                      type="button"
                      className={styles.dot}
                      data-state={
                        i === step ? "current" : i < step ? "done" : "todo"
                      }
                      aria-current={i === step ? "step" : undefined}
                      aria-label={`Step ${i}: ${NODES[id].short ?? NODES[id].title}`}
                      onClick={() => pick(id)}
                    />
                  );
                })}
              </span>
            </li>
          ))}
        </ol>

        <span className={styles.counter}>
          {String(step).padStart(2, "0")} /{" "}
          {String(TOUR.length - 1).padStart(2, "0")}
        </span>

        <span className={styles.progress} aria-hidden="true">
          <span
            className={styles.progressFill}
            style={{
              transform: `scaleX(${playing ? Math.min(1, elapsed / STEP_MS) : 0})`,
            }}
          />
        </span>
      </div>

      <div className={styles.plate} {...pauseOnHover}>
        <div className={styles.frame}>
          <span className={styles.c} data-c="tl" aria-hidden="true" />
          <span className={styles.c} data-c="tr" aria-hidden="true" />
          <span className={styles.c} data-c="bl" aria-hidden="true" />
          <span className={styles.c} data-c="br" aria-hidden="true" />
          <div ref={containerRef} className={styles.diagram}>
            <div className={styles.halo} aria-hidden="true" />
            <p className={styles.status} aria-hidden="true">
              <span className={styles.statusDot} data-live={running} />
              {playing
                ? running
                  ? "tracing"
                  : "paused"
                : selected
                  ? "selected"
                  : "idle"}
              {" · "}
              {stepLabel.toLowerCase()}
            </p>

            {/* Objective */}
            <div className={styles.rowCenter}>
              <button
                {...nodeProps("goal")}
                className={cn(styles.node, styles.goal)}
              >
                <span className={styles.eyebrow}>Objective</span>
                <span className={styles.goalTitle}>
                  Maximize long term shareholder wealth
                </span>
              </button>
            </div>

            {/* Functions */}
            <div className={styles.pillars}>
              {(["analysis", "planning", "control"] as NodeId[]).map((id) => (
                <button
                  key={id}
                  {...nodeProps(id)}
                  className={cn(styles.node, styles.pillar)}
                >
                  <span className={styles.eyebrow}>Function</span>
                  <span className={styles.title}>{NODES[id].short}</span>
                </button>
              ))}
            </div>

            {/* Decision areas */}
            <div className={styles.decisions}>
              {DECISIONS.map((id) => (
                <button
                  key={id}
                  {...nodeProps(id)}
                  className={cn(styles.node, styles.decision)}
                >
                  <span className={styles.eyebrow}>Decision</span>
                  <span className={styles.title}>{NODES[id].short}</span>
                  <span className={styles.sub}>{NODES[id].title}</span>
                </button>
              ))}
            </div>

            {/* Risk and return */}
            <div className={styles.rowCenter}>
              <button
                {...nodeProps("risk")}
                className={cn(styles.node, styles.risk)}
              >
                <span className={styles.eyebrow}>Outcome</span>
                <span className={styles.title}>Risk and return profile</span>
                <span className={styles.chips}>
                  <span className={styles.chip}>Investor perception</span>
                  <span className={styles.chip}>Financial environment</span>
                </span>
              </button>
            </div>

            {/* Scoreboard */}
            <div className={styles.rowCenter}>
              <button
                {...nodeProps("valuation")}
                className={cn(styles.node, styles.valuation)}
              >
                <span className={styles.eyebrow}>Scoreboard</span>
                <span className={styles.title}>
                  Resulting valuation in the market
                </span>
                <span className={styles.sub}>
                  The scoreboard, not the strategy
                </span>
              </button>
            </div>

            {EDGES.map((edge, i) => {
              const g = geometry(edge);
              const [c1, c2] = EDGE_COLORS[edge.kind];
              const touches =
                selected !== null &&
                (edge.from === selected || edge.to === selected);
              return (
                <AnimatedBeam
                  key={`${edge.from}-${edge.to}`}
                  containerRef={containerRef}
                  fromRef={refs[edge.from]}
                  toRef={refs[edge.to]}
                  fromAnchor={g.fromAnchor}
                  toAnchor={g.toAnchor}
                  route={g.route}
                  gutter={18}
                  gradientStartColor={c1}
                  gradientStopColor={c2}
                  duration={DURATION[edge.kind]}
                  delay={(i % 6) * 0.35}
                  dashed={
                    edge.kind === "feedback" || edge.kind === "monitoring"
                  }
                  muted={selected !== null && !touches}
                  emphasized={touches}
                  pathOpacity={0.2}
                />
              );
            })}
          </div>
        </div>
      </div>

      <ul className={styles.legend} aria-label="Connection types">
        {(Object.keys(EDGE_LABELS) as EdgeKind[]).map((k) => (
          <li key={k}>
            <span
              className={styles.swatch}
              style={{
                background: `linear-gradient(90deg, ${EDGE_COLORS[k][0]}, ${EDGE_COLORS[k][1]})`,
              }}
            />
            {EDGE_LABELS[k]}
          </li>
        ))}
      </ul>

      <section
        id="vf-detail"
        className={styles.detail}
        aria-label="Framework detail"
        {...pauseOnHover}
      >
        <span className={styles.c} data-c="tl" aria-hidden="true" />
        <span className={styles.c} data-c="tr" aria-hidden="true" />
        <span className={styles.c} data-c="bl" aria-hidden="true" />
        <span className={styles.c} data-c="br" aria-hidden="true" />

        <div aria-live={playing ? "off" : "polite"}>
          {detail ? (
            <div key={detail.id} className={styles.detailInner}>
              <div className={styles.detailHead}>
                <span className={styles.eyebrow}>{detail.eyebrow}</span>
                {nextId && (
                  <button
                    type="button"
                    className={styles.link}
                    onClick={() => pick(nextId)}
                  >
                    Next: {NODES[nextId].short ?? NODES[nextId].title} →
                  </button>
                )}
              </div>
              <h3 className={styles.detailTitle}>{detail.title}</h3>
              <p className={styles.question}>{detail.question}</p>
              <div className={styles.cols}>
                <div>
                  <h4 className={styles.colHead}>Levers</h4>
                  <ul className={styles.list}>
                    {detail.levers.map((l) => (
                      <li key={l}>{l}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className={styles.colHead}>Measured by</h4>
                  <ul className={styles.list}>
                    {detail.measures.map((m) => (
                      <li key={m}>{m}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className={styles.colHead}>In the hospital</h4>
                  <p className={styles.body}>{detail.hospital}</p>
                </div>
              </div>
              <p className={styles.failure}>
                <span className={styles.failureLabel}>Failure mode</span>
                {detail.failure}
              </p>
              <div className={styles.wiring}>
                {inbound.length > 0 && (
                  <div className={styles.wire}>
                    <span className={styles.colHead}>Fed by</span>
                    {inbound.map((e) => (
                      <button
                        key={e.from}
                        type="button"
                        className={styles.link}
                        onClick={() => pick(e.from)}
                      >
                        <span
                          className={styles.wireSwatch}
                          style={{ background: EDGE_COLORS[e.kind][0] }}
                        />
                        {NODES[e.from].short ?? NODES[e.from].title}
                        <span className={styles.wireVerb}>
                          {EDGE_LABELS[e.kind]}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
                {outbound.length > 0 && (
                  <div className={styles.wire}>
                    <span className={styles.colHead}>Feeds</span>
                    {outbound.map((e) => (
                      <button
                        key={e.to}
                        type="button"
                        className={styles.link}
                        onClick={() => pick(e.to)}
                      >
                        <span
                          className={styles.wireSwatch}
                          style={{ background: EDGE_COLORS[e.kind][0] }}
                        />
                        {NODES[e.to].short ?? NODES[e.to].title}
                        <span className={styles.wireVerb}>
                          {EDGE_LABELS[e.kind]}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className={styles.detailInner}>
              <div className={styles.detailHead}>
                <span className={styles.eyebrow}>How to read it</span>
                <span className={styles.hint}>
                  Select any node, or walk the cycle step by step
                </span>
              </div>
              <div className={styles.principles}>
                {PRINCIPLES.map((p, i) => (
                  <div key={p.title} className={styles.principle}>
                    <span className={styles.num}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className={styles.principleTitle}>{p.title}</h3>
                    <p className={styles.body}>{p.body}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default ValueFramework;
