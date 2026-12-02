import {
  fetchRepositoryInfo,
  GithubInfo,
} from "fumadocs-ui/components/github-info";

/** Star and fork counts refresh once a day, not every minute. */
const fetchOptions: RequestInit = {
  cache: "force-cache",
  next: { revalidate: 86400 },
};

const cardClass =
  "not-prose my-6 w-full border bg-fd-card text-fd-card-foreground no-underline";

/**
 * A library's GitHub repo with its stars and forks, for the first time a page
 * names the library. Set GITHUB_TOKEN on the host for the higher API rate
 * limit; without it, requests are unauthenticated.
 *
 * GithubInfo throws when GitHub answers with an error, which would fail the
 * build or the page. The repo is fetched here first, so a failed request shows
 * a plain link instead. On success, GithubInfo makes the same request with the
 * same options, which Next answers from its data cache.
 */
export async function RepoCard({
  owner,
  repo,
}: {
  owner: string;
  repo: string;
}) {
  const options = {
    owner,
    repo,
    token: process.env.GITHUB_TOKEN,
    fetchOptions,
  };

  try {
    await fetchRepositoryInfo(options);
  } catch {
    return (
      <a
        href={`https://github.com/${owner}/${repo}`}
        rel="noreferrer noopener"
        target="_blank"
        className={`${cardClass} flex rounded-lg p-2 text-sm text-fd-muted-foreground transition-colors hover:bg-fd-accent hover:text-fd-accent-foreground`}
      >
        {owner}/{repo} on GitHub
      </a>
    );
  }

  return <GithubInfo {...options} className={cardClass} />;
}
