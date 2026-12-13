import type { MetadataRoute } from "next";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { SITE_URL } from "@/constants";

// Preview Workers (git-first-commit-pr-N) serve the same pages on public URLs
// that get pasted into pull requests. Only production (ENV=production in
// wrangler.jsonc) invites crawlers; everything else answers Disallow: /.
export const dynamic = "force-dynamic";

export default async function robots(): Promise<MetadataRoute.Robots> {
  const { env } = await getCloudflareContext({ async: true });
  if (env.ENV !== "production") {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
