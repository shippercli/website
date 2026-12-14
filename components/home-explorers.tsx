"use client";

import Link from "next/link";
import { useState } from "react";
import styles from "@/app/page.module.css";

const providers = [
  ["coolify", "Coolify", "Deploy to a self-hosted Coolify instance."],
  ["ploi", "Ploi", "Manage sites on Ploi servers."],
  ["forge", "Forge", "Deploy Laravel apps with Forge."],
  ["easypanel", "EasyPanel", "Publish to an EasyPanel instance."],
  ["cpanel", "cPanel", "Deploy to a cPanel hosting account."],
  ["ftp", "FTP/FTPS", "Transfer files over FTP or FTPS."],
];

export function ProviderPicker() {
  const [selected, setSelected] = useState(0);
  const [slug, name] = providers[selected];

  return (
    <section className={styles.providers}>
      <div className="wrap">
        <h2>One file, many providers.</h2>
        <p>Pick a provider to see how your project references it in <code>shipper.yml</code>.</p>
        <div className={styles.picker}>
          <div className={styles.list} role="group" aria-label="Preview a provider">
            {providers.map(([key, label, description], index) => (
              <div key={key} className={styles.row}>
                <button aria-pressed={index === selected} aria-controls="yaml"
                  onClick={() => setSelected(index)}>
                  <strong>{label}</strong>
                  <span>{description}</span>
                </button>
                <Link href={"/providers/" + key} aria-label={label + " overview"}>↗</Link>
              </div>
            ))}
          </div>
          <div className={styles.paper} id="yaml">
            <div className={styles.file}>shipper.yml <span>Project excerpt</span></div>
            <pre><code>{`projects:
  api:
`}<span className={styles.changed}>    provider: <b key={slug}>{slug}</b></span>{`
    profiles:
      production:
        branch: main`}</code></pre>
            <div aria-live="polite" aria-atomic="true">
              <Link className={styles.compare} href={`/providers/${slug}/configuration`}>
                Configure {name} →
              </Link>
            </div>
          </div>
        </div>
        <Link className={styles.compare} href="/providers">Compare providers →</Link>
      </div>
    </section>
  );
}

export function DocsBookmark() {
  const [open, setOpen] = useState(false);

  return (
    <section className={styles.docs} data-open={open}>
      <div className="wrap">
        <h2>Explore the docs.</h2>
        <p>Learn how to define <code>shipper.yml</code>, preview changes, and deploy with your provider.</p>
        <div className={styles.actions}>
          <Link href="/docs">Open the docs <span aria-hidden="true">→</span></Link>
        </div>
      </div>
      <button className={styles.bookmark} aria-expanded={open} aria-controls="guides"
        onClick={() => setOpen(!open)}>
        <span>{open ? "Close guides −" : "Quick guides +"}</span>
      </button>
      <nav className={styles.guides} id="guides" aria-label="Quick guides" hidden={!open}>
        <Link href="/docs/getting-started">Getting started <span>→</span></Link>
        <Link href="/docs/configuration">Configuration <span>→</span></Link>
        <Link href="/docs/plan">Preview a plan <span>→</span></Link>
      </nav>
    </section>
  );
}
