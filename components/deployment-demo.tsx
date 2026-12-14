"use client";

import { useEffect, useRef, useState } from "react";
import LaunchHero from "./launch-cubes";
import PaperParcel from "./paper-parcel";
import styles from "./deployment-demo.module.css";

const stages = ["Validate", "Plan", "Apply"] as const;
type Stage = typeof stages[number];
type Phase = Stage | "Running" | "Complete" | "Cancelled";

const output = {
  Validate: ["Validating configuration: shipper.yml", "✓ Configuration is valid!"],
  Plan: ["Deployment plan · api / production", "+ Site        Create", "= Server      Reuse", "= Database    Reuse"],
  Apply: ["Deploying api (production)...", "Provider: forge    Branch: main", "Do you want to continue?"],
  Running: ["Executing deployment...", "Waiting for completion..."],
  Complete: ["Deployed api (production)", "✓ Deployment completed successfully!"],
  Cancelled: ["Deployment cancelled.", "No changes made."],
};

export default function DeploymentJourney() {
  const stageButtons = useRef<Array<HTMLButtonElement | null>>([]);
  const action = useRef<HTMLButtonElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  const [run, setRun] = useState(0);
  const [phase, setPhase] = useState<Phase>("Validate");
  const [mode, setMode] = useState<"scroll" | "manual" | "play">("scroll");
  const stage = phase === "Validate" || phase === "Plan" ? phase : "Apply";

  useEffect(() => {
    if (!scene.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < .3) return;
      setRun(current => current || 1);
      observer.disconnect();
    }, { threshold: .3 });
    observer.observe(scene.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (mode !== "scroll") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    function followScroll() {
      if (!scene.current || reduced.matches || scene.current.contains(document.activeElement)) return;
      const { top, height } = scene.current.getBoundingClientRect();
      // On phones the parcel sits above the terminal. Keep both in view
      // as the stages change, even when the scene nearly fills the screen.
      const space = Math.max(window.innerHeight - height, window.innerHeight * .3);
      setPhase(top > space * .8 ? "Validate" : top > space * .2 ? "Plan" : "Apply");
    }
    followScroll();
    window.addEventListener("scroll", followScroll, { passive: true });
    return () => window.removeEventListener("scroll", followScroll);
  }, [mode]);

  useEffect(() => {
    if (phase === "Running") {
      const timer = setTimeout(() => setPhase("Complete"), 1600);
      return () => clearTimeout(timer);
    }
    if (mode !== "play" || phase === "Apply") return;
    const timer = setTimeout(() => setPhase(phase === "Validate" ? "Plan" : "Apply"), 2600);
    return () => clearTimeout(timer);
  }, [mode, phase]);

  function replayDemo() {
    setRun(current => current + 1);
    setPhase("Validate");
    setMode("play");
  }

  function select(next: Phase) {
    setMode("manual");
    setPhase(next);
  }

  const next = phase === "Validate" ? "Plan" : phase === "Plan" ? "Apply" : "Running";
  const finished = phase === "Complete" || phase === "Cancelled";
  const playing = mode === "play" && phase !== "Apply";

  return (
    <>
      <LaunchHero stages={stages} onChoose={index => {
        select(stages[index]);
        stageButtons.current[index]?.focus({ preventScroll: true });
        const demo = scene.current?.closest("section");
        const target = demo && demo.offsetHeight <= window.innerHeight ? demo : scene.current;
        target?.scrollIntoView({ block: "center" });
      }} />
      <section className={styles.demo} id="demo" aria-labelledby="demo-heading">
        <div className="wrap">
          <h2 id="demo-heading">Unfold the plan.</h2>
          <p>Preview changes before you deploy.</p>
          <div className={styles.scene} ref={scene} data-started={run > 0}>
            <PaperParcel key={run} phase={phase} />
            <div className={styles.panel}>
              <div className={styles.terminal} data-phase={phase}>
                <div role="group" aria-label="Demo stage" className={styles.stages}>
                  <i aria-hidden="true" style={{ translate: `${100 * stages.indexOf(stage)}% 0` }} />
                  {stages.map((step, index) => (
                    <button key={step} ref={button => { stageButtons.current[index] = button; }}
                      aria-pressed={stage === step} onClick={() => select(step)}>
                      <span aria-hidden="true">{index < stages.indexOf(stage) || phase === "Complete" ? "✓" : "0" + (index + 1)}</span> {step}
                    </button>
                  ))}
                </div>
                <div className={styles.screen} role="status" aria-atomic="true">
                  <code><b>$</b> vendor/bin/shipper {stage.toLowerCase()}{stage !== "Validate" && <> api <span>--profile=production</span></>}</code>
                  <div key={run + phase} className={styles.lines}>
                    {output[phase].map(line => <div key={line}>{line}</div>)}
                  </div>
                </div>
                <div className={styles.controls}>
                  <button ref={action} aria-disabled={phase === "Running"} onClick={() => {
                    if (phase === "Running") return;
                    if (finished) replayDemo();
                    else select(next);
                  }}>
                    {finished ? "Replay demo" : phase === "Running" ? "Deploying…" :
                      phase === "Apply" ? "Confirm demo" : "Next: " + next + " →"}
                  </button>
                  {phase === "Apply" && <button onClick={() => {
                    select("Cancelled");
                    action.current?.focus();
                  }}>Cancel</button>}
                </div>
              </div>
              <div className={styles.caption}>
                <span>Simulation only</span>
                {!finished && phase !== "Running" && (
                  <button onClick={playing ? () => setMode("manual") : replayDemo}>
                    {playing ? "Ⅱ Pause" : "↻ Replay demo"}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
