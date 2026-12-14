"use client";

import { useState } from "react";
import styles from "./provider-example.module.css";

const fields = {
  project: ["api", "Project", "Both commands target this project."],
  profile: ["production", "Profile", "The --profile flag selects this environment."],
  branch: ["main", "Branch", "Shipper deploys this Git branch."],
  domain: ["api.example.com", "Domain", "The site uses this hostname."],
  database: ["api_prod", "Database", "This example reuses an existing database."],
  source: ["dist", "Local path", "Shipper uploads files from this directory."],
  target: ["/site", "Remote path", "Files go to this directory on the FTP server."],
};

type Field = keyof typeof fields | "provider";

export default function ProviderExample({ slug, description }: { slug: string; description: string }) {
  const values = {
    ...fields,
    provider: [slug, "Provider", description],
  };
  const [selected, setSelected] = useState<Field>("provider");
  const [hovered, setHovered] = useState<Field | null>(null);
  const [previousSlug, setPreviousSlug] = useState(slug);

  // Reset the trace without remounting the live status message.
  if (previousSlug !== slug) {
    setPreviousSlug(slug);
    setSelected("provider");
    setHovered(null);
  }

  const current = hovered ?? selected;
  const ftp = slug === "ftp";
  const hasDatabase = !ftp && slug !== "easypanel";

  function mark(field: Field) {
    const [value, label] = values[field];
    return (
      <button type="button" className={styles.mark} data-field={field}
        data-active={current === field} aria-pressed={selected === field}
        aria-label={`${label} ${value}`}
        onPointerEnter={event => {
          if (event.pointerType === "mouse") setHovered(field);
        }}
        onPointerLeave={() => setHovered(null)}
        onFocus={event => {
          if (event.currentTarget.matches(":focus-visible")) {
            setHovered(null);
            setSelected(field);
          }
        }}
        onClick={() => setSelected(field)}>
        {value}
      </button>
    );
  }

  function command(action: "plan" | "apply") {
    return <><b>$</b> shipper {action} {mark("project")} <span className={styles.flag}>--profile={mark("profile")}</span></>;
  }

  return (
    <div className={styles.example} id="yaml">
      <div key={`paper-${slug}`} className={styles.paper}>
        <div className={styles.title}>shipper.yml <span>Project excerpt</span></div>
        <pre><code>projects:{"\n"}
          {"  "}{mark("project")}:{"\n"}
          {"    provider: "}{mark("provider")}{"\n"}
          {hasDatabase && <>{"    databases:\n      primary:\n        name: "}{mark("database")}{"\n"}</>}
          {"    profiles:\n      "}{mark("profile")}:{"\n"}
          {ftp ? <>
            {"        ftp:\n          local_path: "}{mark("source")}{"\n"}
            {"          remote_path: "}{mark("target")}
          </> : <>
            {"        branch: "}{mark("branch")}{"\n"}
            {"        domain: "}{mark("domain")}
          </>}
        </code></pre>
      </div>
      <div key={`terminal-${slug}`} className={styles.terminal}>
        <div className={styles.title}>Terminal <span>Example output</span></div>
        <code>
          {command("plan")}
          <span className={styles.output}>
            Provider: {mark("provider")}<br />
            {ftp ? <>
              + Upload from {mark("source")}<br />
              + Publish to {mark("target")}
            </> : <>
              + Set domain {mark("domain")}<br />
              {hasDatabase && <>= Reuse database {mark("database")}<br /></>}
              + Deploy branch {mark("branch")}
            </>}
          </span>
          {command("apply")}
          <span className={styles.success}>✓ Deployment complete</span>
        </code>
      </div>
      <div className={styles.note} role="status" aria-atomic="true">
        <strong data-field={current}>{values[current][1]}</strong>
        <span>{values[current][2]}</span>
      </div>
    </div>
  );
}
