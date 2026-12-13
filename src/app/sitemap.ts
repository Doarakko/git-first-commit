import type { MetadataRoute } from "next";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { SITE_URL } from "@/constants";
import { GitHubRepository } from "@/db";

// Read from D1 at request time, not at build time: the build has no binding.
export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { env } = await getCloudflareContext({ async: true });
  const repositories = await new GitHubRepository(env.DB).ListRepositoryPaths();
  return [
    { url: `${SITE_URL}/` },
    ...repositories.map((r) => ({
      url: `${SITE_URL}/${encodeURIComponent(r.username)}/${encodeURIComponent(r.name)}`,
      lastModified: r.updatedAt ? new Date(r.updatedAt) : undefined,
    })),
  ];
}
