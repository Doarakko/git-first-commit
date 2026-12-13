import type { Metadata } from "next";

// The production origin. canonical, og:image, robots.txt and sitemap.xml are
// built from it. git-first-commit.pages.dev is only a redirect now, so pointing
// metadataBase there sent every og:image and relative URL through a 301.
export const SITE_URL = "https://git-first-commit.1o6.workers.dev";

export const DEFAULT_METADATA: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Git First Commit",
  description: "Find the first commit of any GitHub repository",
  authors: {
    name: "Doarakko",
    url: "https://github.com/Doarakko",
  },
  openGraph: {
    title: "Git First Commit",
    description: "Find the first commit of any GitHub repository",
    siteName: "Git First Commit",
    type: "website",
    images: [
      {
        url: "og.png",
        width: 1200,
        height: 630,
        alt: "Git First Commit",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
  },
  // Pages are indexable by default. The 404 and the privacy page opt out on
  // their own, and preview Workers are kept out by robots.ts.
};

export const GITHUB_REPOSITORY_NAME_REGEX =
  /^(?!.*[.-]{2})(?!.*[.-]$)(?!.*[.-]{2})[a-zA-Z0-9._-]{1,100}$/;

export const GITHUB_REPOSITORY_PATH_REGEX =
  /^([a-zA-Z0-9_-]+)\/([a-zA-Z0-9._-]+)$/;
