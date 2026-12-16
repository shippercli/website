"use client";

import { useLayoutEffect, useRef, useState } from "react";
import styles from "./provider-example.module.css";

const fields = {
  project: ["api", "Project", "Both commands target this project."],
  profile: ["production", "Profile", "The --profile flag selects this environment."],
  branch: ["main", "Branch", "Shipper deploys this Git branch."],
  domain: ["api.example.com", "Domain", "The site uses this hostname."],
  vitoProject: ["1", "VitoDeploy project", "The project contains the target server."],
  server: ["2", "Server", "The server must belong to this project."],
  site: ["3", "Site", "Shipper runs the deployment script on this existing site."],
  database: ["api_prod", "Database", "This example reuses an existing database."],
  source: ["dist", "Local path", "Shipper uploads files from this directory."],
  target: ["/site", "Remote path", "Files go to this directory on the FTP server."],
};

type Field = keyof typeof fields | "provider";

// Connect the selected YAML token to the start of its output line. Measure
// layout coordinates so the paper entrance doesn't distort the curve.
function Trace() {
  const ref = useRef<SVGSVGElement>(null);

  useLayoutEffect(() => {
    const svg = ref.current!;
    const example = svg.parentElement!;
    const [from, to] = example.querySelectorAll<HTMLButtonElement>('button[data-active="true"]');
    const paper = example.querySelector<HTMLElement>(`.${styles.paper}`)!;
    const terminal = example.querySelector<HTMLElement>(`.${styles.terminal}`)!;
    const path = svg.querySelector("path")!;

    function draw() {
      if (!svg.clientWidth) return;
      const x = paper.offsetLeft + from.offsetLeft + from.offsetWidth + 8;
      const y = paper.offsetTop + from.offsetTop + from.offsetHeight / 2;
      const end = terminal.offsetLeft + parseFloat(getComputedStyle(terminal).paddingLeft) - 7;
      const line = terminal.offsetTop + to.offsetTop + to.offsetHeight / 2;
      const mid = (paper.offsetLeft + paper.offsetWidth + terminal.offsetLeft) / 2;
      path.setAttribute("d", `M${x} ${y} H${Math.max(x, mid - 42)} C${mid + 12} ${y} ${mid - 12} ${line} ${end} ${line}`);
    }

    draw();
    const observer = new ResizeObserver(draw);
    for (const el of [svg, paper, terminal, from, to]) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <svg ref={ref} aria-hidden="true" className={styles.trace}>
      <defs><path id="config-route" pathLength="100" /></defs>
      <use href="#config-route" />
      <use href="#config-route" />
    </svg>
  );
}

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
  const vito = slug === "vitodeploy";
  const hasDatabase = !vito && !ftp && slug !== "easypanel";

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
            {vito && <>
              {"        project_id: "}{mark("vitoProject")}{"\n"}
              {"        server_id: "}{mark("server")}{"\n"}
              {"        site_id: "}{mark("site")}{"\n"}
            </>}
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
            </> : vito ? <>
              = Check project {mark("vitoProject")} / server {mark("server")}<br />
              = Verify {mark("domain")} on {mark("branch")}<br />
              + Run script on site {mark("site")}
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
      <Trace key={`${slug}-${current}`} />
      <div className={styles.note} role="status" aria-atomic="true">
        <strong key={current} data-field={current}>{values[current][1]}</strong>
        <span>{values[current][2]}</span>
      </div>
    </div>
  );
}
