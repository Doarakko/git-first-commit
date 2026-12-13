import RepositoryView from "./RepositoryView";
import { loadFeatured, loadRepository } from "./data";

type Params = Promise<{ username: string; repositoryName: string }>;

// Rendered on the server for repositories already in D1, so the first commit is
// in the HTML. ChatGPT's, Claude's and Perplexity's crawlers do not run
// JavaScript; when this page only fetched after load, they saw a spinner.
export const dynamic = "force-dynamic";

export default async function Page({ params }: { params: Params }) {
  const { username, repositoryName } = await params;
  const data = await loadRepository(
    decodeURIComponent(username),
    decodeURIComponent(repositoryName),
  );
  if (!data) {
    // Not in D1 yet: the browser asks the API, which fetches it from GitHub
    // and stores it. Same behaviour as before.
    return <RepositoryView />;
  }
  return (
    <RepositoryView
      initial={{
        repository: data.repository,
        commit: data.commits?.[0] ?? null,
        repositories: await loadFeatured(),
      }}
    />
  );
}
