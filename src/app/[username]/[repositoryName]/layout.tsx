import type { Metadata } from "next";
import { DEFAULT_METADATA } from "@/constants";
import { loadRepository } from "./data";

type Params = Promise<{ username: string; repositoryName: string }>;

// Before the page was rendered on the server, every repository page went out
// with the site's generic title and no canonical: to a crawler, 375 identical
// pages. The title and description come from D1 (loadRepository, shared with
// page.tsx and deduplicated per request).
export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { username, repositoryName } = await params;
  const path = `/${username}/${repositoryName}`;
  const fullName = `${decodeURIComponent(username)}/${decodeURIComponent(repositoryName)}`;

  const data = await loadRepository(
    decodeURIComponent(username),
    decodeURIComponent(repositoryName),
  );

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
