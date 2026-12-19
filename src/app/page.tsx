import "./globals.css";
import RepositoryCardList from "@/components/RepositoryCardList";
import { SITE_URL } from "@/constants";
import { loadFeatured } from "./[username]/[repositoryName]/data";

// Rendered on the server so the featured repositories are links in the HTML.
// When this list was fetched after load, the home page had no link to any
// repository page for a crawler to follow, and repository pages could only be
// found through sitemap.xml.
export const dynamic = "force-dynamic";

// WebSite structured data is what Google reads for the site name shown in
// results (https://developers.google.com/search/docs/appearance/site-names).
const WEBSITE_JSON_LD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Git First Commit",
  url: `${SITE_URL}/`,
});

export default async function Home() {
  const repositories = await loadFeatured(18);

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center px-4 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        // oxlint-disable-next-line react/no-danger -- a constant built from JSON.stringify, no user input
        dangerouslySetInnerHTML={{ __html: WEBSITE_JSON_LD }}
      />
      <div className="pb-24 animate-fade-in-up">
        <h2 className="text-xl font-bold pt-4 pb-2 pl-2 text-gray-700">
          Featured
        </h2>
        {repositories.length > 0 && (
          <RepositoryCardList repositories={repositories} />
        )}
      </div>
    </div>
  );
}
