import type { Metadata } from "next";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { DEFAULT_METADATA } from "@/constants";
import { GitHubRepository } from "@/db";

type Params = Promise<{ username: string; repositoryName: string }>;

// The page itself is a client component that fetches after load, so without
// this every repository page went out with the site's generic title and no
// canonical: to a crawler, 375 identical pages. The title and description are
// rendered on the server from D1 instead.
export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { username, repositoryName } = await params;
  const path = `/${username}/${repositoryName}`;
  const fullName = `${decodeURIComponent(username)}/${decodeURIComponent(repositoryName)}`;

  let data: Awaited<ReturnType<GitHubRepository["GetRepositoryWithCommits"]>> =
    null;
  try {
    const { env } = await getCloudflareContext({ async: true });
    data = await new GitHubRepository(env.DB).GetRepositoryWithCommits(
      decodeURIComponent(username),
      decodeURIComponent(repositoryName),
    );
  } catch (error) {
    console.error("generateMetadata:", error);
  }

  const title = `First commit of ${fullName}`;
  const commit = data?.commits?.[0];
  const date = commit?.commitDate ? new Date(commit.commitDate) : null;
  const when =
    date && !Number.isNaN(date.getTime())
      ? ` on ${date.toISOString().slice(0, 10)}`
      : "";
  const message = commit?.message?.split("\n")[0]?.slice(0, 120);
  const description = data
    ? `The first commit of ${fullName}${commit?.authorName ? ` by ${commit.authorName}` : ""}${when}${message ? `: "${message}"` : "."}`
    : `Find the first commit of ${fullName} on GitHub.`;

  return {
    ...DEFAULT_METADATA,
    title,
    description,
    alternates: { canonical: path },
    openGraph: { ...DEFAULT_METADATA.openGraph, title, description, url: path },
    // Unknown repositories render a "not found" screen with a 200; keep those out.
    ...(data ? {} : { robots: { index: false, follow: true } }),
  };
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
