import { ProviderPicker, DocsBookmark } from "@/components/home-explorers";
import DeploymentJourney from "@/components/deployment-demo";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.home}>
      <DeploymentJourney />
      <ProviderPicker />
      <DocsBookmark />
    </main>
  );
}
