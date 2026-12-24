import { notFound } from "next/navigation";
import ProviderDetailShell from "@/components/provider-detail-shell";
import { providerConfigYaml } from "@/lib/provider-config";
import { getProvider, getProviders } from "../../providers";

export const dynamic = "force-static";

export async function generateStaticParams() {
  const providers = await getProviders();
  return providers.map((provider) => ({ slug: provider.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const provider = await getProvider(slug);

  if (!provider) return {};

  return {
    title: provider.name + " Configuration — Shipper",
    description: "Configuration reference for the " + provider.name + " provider.",
  };
}

export default async function ProviderConfigurationPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const provider = await getProvider(slug);

  if (!provider) notFound();

  return (
    <ProviderDetailShell provider={provider} active="configuration">
      <div className="provider-content-stack">
        <section className="provider-content-section">
          <div className="provider-section-heading">
            <div><span>Example configuration</span><h2>The provider block</h2></div>
          </div>
          <pre className="provider-code-block">
            <code>{providerConfigYaml(provider.slug, provider.config)}</code>
          </pre>
        </section>

        {provider.slug === "vitodeploy" && (
          <section className="provider-content-section">
            <div className="provider-panel">
              <h3>Match the existing site</h3>
              <p>Set the HTTPS origin and API key under providers.vitodeploy. Each profile needs project_id, server_id, site_id, domain and branch. Shipper checks the domain and branch before deploying.</p>
              <a href="/docs/vitodeploy">Read the VitoDeploy setup guide</a>
            </div>
          </section>
        )}

        {provider.slug === "ftp" ? (
          <section className="provider-content-section">
            <div className="provider-panel">
              <h3>Choose the artifact and destination</h3>
              <p>
                Set the project provider to ftp. Under each profile, configure ftp.local_path and
                ftp.remote_path; the destination must be a dedicated non-root directory. The initial
                deployment requires an empty directory. Configure ftp.exclude for additional exact
                relative paths or directory prefixes.
              </p>
              <a href="/docs/ftp">See the complete shipper.yml example and TLS options</a>
            </div>
          </section>
        ) : null}

        <section className="provider-content-section">
          <div className="provider-section-heading">
            <div><span>Configuration guidance</span><h2>What belongs where</h2></div>
          </div>
          <div className="provider-panel-grid">
            <div className="provider-panel">
              <h3>Provider block</h3>
              <p>
                Define credentials and connection settings in the provider block. Keep secrets outside version
                control and inject them through environment variables where possible.
              </p>
            </div>
            <div className="provider-panel">
              <h3>Project mapping</h3>
              <p>
                Set <code>provider: {provider.slug}</code> on the project. All of its profiles use this provider.
              </p>
            </div>
          </div>
        </section>
      </div>
    </ProviderDetailShell>
  );
}
