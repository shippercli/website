import Link from "next/link";
import DeploymentDemo from "@/components/deployment-demo";
import styles from "./page.module.css";

const providers = [
  ["coolify", "Coolify", "Deploy to a self-hosted Coolify instance."],
  ["ploi", "Ploi", "Manage sites on Ploi servers."],
  ["forge", "Forge", "Deploy Laravel apps with Forge."],
  ["easypanel", "EasyPanel", "Publish to an EasyPanel instance."],
  ["cpanel", "cPanel", "Deploy to a cPanel hosting account."],
  ["ftp", "FTP/FTPS", "Transfer files over FTP or FTPS."],
];

export default function Home() {
  return (
    <main className={styles.home}>
      <section className={styles.hero}>
        <div className="wrap">
          <h1>The shape<br />of a deploy.</h1>
          <p>One YAML file for your Laravel deployments.</p>
          <div className={styles.actions}>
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
      </section>
      <DeploymentDemo />
      <section className={styles.providers}>
        <div className="wrap">
          <h2>One file, many providers.</h2>
          <p>Use a single <code>shipper.yml</code> with your preferred provider.</p>
          <div className={styles.list}>
            <div aria-hidden="true"><span>Provider</span><span>Purpose</span></div>
            {providers.map(([slug, name, description]) => (
              <Link key={slug} href={"/providers/" + slug}>
                <strong>{name}</strong>
                <span>{description}</span>
                <span aria-hidden="true">↗</span>
              </Link>
            ))}
          </div>
          <Link className={styles.compare} href="/providers">Compare providers →</Link>
        </div>
      </section>
      <section className={styles.docs}>
        <div className="wrap">
          <h2>Explore the docs.</h2>
          <p>Learn how to define <code>shipper.yml</code>, preview changes, and deploy with your provider.</p>
          <div className={styles.actions}>
            <Link href="/docs">Open the docs <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>
    </main>
  );
}
