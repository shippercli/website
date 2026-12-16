"use client";

import Link from "next/link";
import { useState } from "react";
import BookmarkRibbon from "./bookmark-ribbon";
import ProviderExample from "./provider-example";
import styles from "@/app/page.module.css";

const providers = [
  ["coolify", "Coolify", "Deploy to a self-hosted Coolify instance."],
  ["ploi", "Ploi", "Manage sites on Ploi servers."],
  ["forge", "Forge", "Deploy Laravel apps with Forge."],
  ["easypanel", "EasyPanel", "Publish to an EasyPanel instance."],
  ["cpanel", "cPanel", "Deploy to a cPanel hosting account."],
  ["vitodeploy", "VitoDeploy", "Run an existing site’s deployment script."],
  ["ftp", "FTP/FTPS", "Transfer files over FTP or FTPS."],
];

export function ProviderPicker() {
  const [selected, setSelected] = useState(0);
  const [slug, name, description] = providers[selected];

  return (
    <section className={styles.providers}>
      <div className="wrap">
        <h2>One file, many providers.</h2>
        <p>Pick a provider, then select a highlighted value to trace it from YAML to the terminal.</p>
        <div className={styles.list} role="group" aria-label="Preview a provider">
          {providers.map(([key, label], index) => (
            <div key={key} className={styles.row}>
              <button aria-label={label} aria-pressed={index === selected} aria-controls="yaml"
                onClick={() => setSelected(index)}>
                <strong>{label}</strong>
              </button>
              <Link href={"/providers/" + key} aria-label={label + " overview"}>↗</Link>
            </div>
          ))}
        </div>
        <ProviderExample slug={slug} description={description} />
        <div className={styles.providerLinks}>
          <Link className={styles.compare} href={`/providers/${slug}/configuration`}>
            Configure {name} →
          </Link>
          <Link className={styles.compare} href="/providers">Compare providers →</Link>
        </div>
      </div>
    </section>
  );
}

export function DocsBookmark() {
  const [open, setOpen] = useState(false);

  return (
    <section className={styles.docs}>
      <BookmarkRibbon />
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
