"use client";

import Link from "next/link";
import page from "@/app/page.module.css";
import { useState } from "react";
import styles from "./launch-cubes.module.css";

const symbols = [
  "M4 12l5 5L20 6",
  "M2 8l10-5 10 5-10 5z M2 13l10 5 10-5 M2 18l10 5 10-5",
  "M6 3l14 9-14 9z",
];

type Props = {
  stages: readonly string[];
  onChoose: (index: number) => void;
};

export default function LaunchHero(props: Props) {
  return (
    <section className={page.hero}>
      <svg width="0" height="0" aria-hidden="true" className="absolute">
        <defs>
          {/* Map the daylight photograph to navy shadows and icy paper highlights. */}
          <filter id="night-sky" colorInterpolationFilters="sRGB">
            <feColorMatrix type="saturate" values="0" />
            <feComponentTransfer>
              <feFuncR type="table" tableValues="0 0 0 .01 .02 .03 .05 .14 .66" />
              <feFuncG type="table" tableValues=".02 .03 .04 .05 .07 .09 .14 .27 .78" />
              <feFuncB type="table" tableValues=".05 .07 .09 .11 .15 .19 .27 .48 .98" />
            </feComponentTransfer>
          </filter>
        </defs>
      </svg>
      <div className="wrap">
        <h1>The shape<br />of a deploy.</h1>
        <p>One YAML file for your Laravel deployments.</p>
        <div className={page.actions}>
          <Link href="/docs/getting-started">Get started <span aria-hidden="true">→</span></Link>
          <a href="#demo">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <circle cx="10" cy="10" r="8.5" stroke="currentColor" strokeWidth="1.5" />
              <path d="M8 6.4 14 10 8 13.6Z" fill="currentColor" />
            </svg>
            See the demo
          </a>
        </div>
      </div>
      <LaunchCubes {...props} />
    </section>
  );
}

function LaunchCubes({ stages, onChoose }: Props) {
  const [paused, setPaused] = useState(false);
  const motionLabel = paused ? "Resume looping animations" : "Pause looping animations";

  return (
    <div className={styles.flight} data-paused={paused}>
      <svg className={styles.route} aria-hidden="true" viewBox="0 0 1000 500" preserveAspectRatio="none">
        <defs><path id="launch-route" pathLength="100" d="M701 324 C658 301 657 256 699 253 S835 264 802 187 S905 181 913 100 Q918 56 969 46" /></defs>
        <use href="#launch-route" />
        <use href="#launch-route" className={styles.spark} />
      </svg>
      {stages.map((stage, index) => (
        <button key={stage} type="button" className={styles.stop}
          onPointerMove={event => {
            if (event.pointerType !== "mouse" || paused) return;
            const button = event.currentTarget;
            const rect = button.getBoundingClientRect();
            const x = (event.clientX - rect.left) / rect.width - .5;
            const y = (event.clientY - rect.top) / rect.height - .5;
            button.style.setProperty("--turn", (x * 24).toFixed(1) + "deg");
            button.style.setProperty("--tilt", (-y * 18).toFixed(1) + "deg");
          }}
          onClick={() => onChoose(index)} aria-controls="demo"
          aria-label={`Show ${stage} in the deployment demo`}>
          <span className={styles.label}>{stage} ↓</span>
          <span className={styles.float} aria-hidden="true">
            <span className={styles.cube}>
              <span className={styles.top} />
              <span className={styles.side} />
              <span className={styles.front}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                  strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
                  <path d={symbols[index]} />
                </svg>
              </span>
            </span>
          </span>
        </button>
      ))}
      <button type="button" className={styles.pause}
        aria-label={motionLabel} title={motionLabel}
        onClick={() => setPaused(!paused)}>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
          <path d={paused ? "M4 2L14 8 4 14Z" : "M3 2H6V14H3Z M10 2H13V14H10Z"} />
        </svg>
      </button>
    </div>
  );
}
