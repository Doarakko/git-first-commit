import { cache } from "react";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { GitHubRepository } from "@/db";

/**
 * The repository and its first commit, read from D1.
 *
 * Shared by generateMetadata (layout.tsx) and the page, and wrapped in cache()
 * so one request reads D1 once. Returns null both when the repository is not in
 * D1 yet and when D1 is unreachable (e.g. at build time): the page then falls
 * back to fetching in the browser, which also adds a new repository from GitHub.
 */
export const loadRepository = cache(
  async (username: string, repositoryName: string) => {
    try {
      const { env } = await getCloudflareContext({ async: true });
      return await new GitHubRepository(env.DB).GetRepositoryWithCommits(
        username,
        repositoryName,
      );
    } catch (error) {
      console.error("loadRepository:", error);
      return null;
    }
  },
);

export const loadFeatured = cache(async (limit = 12) => {
  try {
    const { env } = await getCloudflareContext({ async: true });
    return await new GitHubRepository(env.DB).GetRandomRepositories(limit);
  } catch (error) {
    console.error("loadFeatured:", error);
    return [];
  }
});
