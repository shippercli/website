import { getAllDocs, getDocsNavigation } from "@/lib/docs";
import { KnowledgeIndex } from "@/components/knowledge-base";

export const dynamic = "force-static";

export const metadata = {
  title: "Documentation — Shipper CLI",
  description: "Set up Shipper, configure a provider, and deploy your first Laravel project.",
};

export default function DocsPage() {
  const navigation = getDocsNavigation();
  const docs = getAllDocs().map((doc) => ({ ...doc, label: doc.section }));

  return (
    <KnowledgeIndex
      kind="docs"
      eyebrow="Documentation"
      title="The Shipper manual."
      description="Set up Shipper, configure a provider, and deploy your first Laravel project."
      entries={docs}
      navigation={navigation}
      startSlug="getting-started"
    />
  );
}
