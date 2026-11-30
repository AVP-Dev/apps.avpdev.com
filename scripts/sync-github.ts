import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { z } from 'zod';

const root = resolve(fileURLToPath(new URL('../', import.meta.url)));
const manifestPath = resolve(root, 'src/data/projects.json');
const outputPath = resolve(root, 'src/data/github-snapshot.json');
const token = process.env.GITHUB_TOKEN;

const Manifest = z.object({ projects: z.array(z.object({ repo: z.string().regex(/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/) })) });
const input = Manifest.parse(JSON.parse(await readFile(manifestPath, 'utf8')));

async function github<T>(url: string): Promise<T | null> {
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
    'User-Agent': 'avpdev-apps-catalog-sync',
  };
  if (token) headers.Authorization = `Bearer ${token}`;
  const response = await fetch(url, { headers, signal: AbortSignal.timeout(15_000) });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`GitHub API ${response.status} for ${url}`);
  return response.json() as Promise<T>;
}

interface RepoResponse {
  private: boolean;
  html_url: string;
  description: string | null;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  license: { spdx_id: string | null } | null;
  pushed_at: string;
  updated_at: string;
}

interface ReleaseResponse {
  tag_name: string;
  name: string | null;
  published_at: string | null;
  html_url: string;
  body: string | null;
  assets: { name: string; browser_download_url: string; size: number }[];
}

const projects = await Promise.all(input.projects.map(async ({ repo }) => {
  const base = `https://api.github.com/repos/${repo}`;
  const details = await github<RepoResponse>(base);
  if (!details || details.private) {
    console.log(`Omitting unavailable or private repository: ${repo}`);
    return [repo, null] as const;
  }

  let latestRelease: null | {
    tagName: string; name: string; publishedAt: string; url: string; body?: string;
    assets: { name: string; url: string; size: number }[];
  } = null;
  const releaseResponse = await fetch(`${base}/releases/latest`, {
    headers: {
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      'User-Agent': 'avpdev-apps-catalog-sync',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    signal: AbortSignal.timeout(15_000),
  });
  if (releaseResponse.status !== 404) {
    if (!releaseResponse.ok) throw new Error(`GitHub API ${releaseResponse.status} reading latest release for ${repo}`);
    const release = await releaseResponse.json() as ReleaseResponse;
    latestRelease = {
      tagName: release.tag_name,
      name: release.name ?? release.tag_name,
      publishedAt: release.published_at ?? '',
      url: release.html_url,
      body: release.body ?? '',
      assets: release.assets.map((asset) => ({ name: asset.name, url: asset.browser_download_url, size: asset.size })),
    };
  }

  return [repo, {
    description: details.description,
    htmlUrl: details.html_url,
    stars: details.stargazers_count,
    forks: details.forks_count,
    language: details.language,
    license: details.license?.spdx_id ?? null,
    pushedAt: details.pushed_at,
    updatedAt: details.updated_at,
    latestRelease,
  }] as const;
}));

const nextProjects = Object.fromEntries(projects.filter((entry) => entry[1] !== null));
const previous = await readFile(outputPath, 'utf8')
  .then((contents) => JSON.parse(contents) as { generatedAt?: string; projects?: unknown })
  .catch(() => null);
if (JSON.stringify(previous?.projects) === JSON.stringify(nextProjects)) {
  console.log(`GitHub facts are unchanged for ${projects.length} public repositories.`);
  process.exit(0);
}
const snapshot = { generatedAt: new Date().toISOString(), projects: nextProjects };
const tempPath = `${outputPath}.tmp-${Date.now()}`;
await mkdir(dirname(outputPath), { recursive: true });
await writeFile(tempPath, `${JSON.stringify(snapshot, null, 2)}\n`, 'utf8');
await rename(tempPath, outputPath);
console.log(`Updated ${outputPath} with ${Object.keys(nextProjects).length} public repositories.`);
