import type { MetadataRoute } from "next";
import { getAllDocs } from "@/lib/docs";
import { getAllSpecs } from "@/lib/specs";
import { getProviders } from "./providers/providers";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const providers = await getProviders();
  const paths = [
    "/", "/docs", "/specs", "/providers",
    ...getAllDocs().map(({ slug }) => `/docs/${slug}`),
    ...getAllSpecs().map(({ slug }) => `/specs/${slug}`),
    ...providers.flatMap(({ slug }) =>
      ["", "/installation", "/configuration", "/documentation"].map(
        suffix => `/providers/${slug}${suffix}`
      )
    ),
  ];
  return paths.map(path => ({ url: new URL(path, "https://shippercli.com").href }));
}
