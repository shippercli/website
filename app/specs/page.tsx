import { getAllSpecs, getSpecsNavigation } from "@/lib/specs";
import { KnowledgeIndex } from "@/components/knowledge-base";

export const dynamic = "force-static";

export const metadata = {
  title: "Specifications — Shipper CLI",
  description: "Explore the design of the CLI, provider interfaces, and deployment lifecycle.",
};

export default function SpecsPage() {
  const navigation = getSpecsNavigation();
  const specs = getAllSpecs();

  return (
    <KnowledgeIndex
      kind="specs"
      eyebrow="Specifications"
      title="How Shipper works."
      description="Explore the design of the CLI, provider interfaces, and deployment lifecycle."
      entries={specs}
      navigation={navigation}
    />
  );
}
