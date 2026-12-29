export interface BlogPostIndexItem {
  path: string;
  title: string;
  summary: string;
  category?: string;
  date?: string;
  size: number;
}

export interface FileIndexItem {
  path: string;
  name: string;
  size: number;
  extension: string;
  kind: 'text' | 'image' | 'binary';
  description?: string;
}

export interface ContentIndex {
  generatedAt?: string;
  blog: BlogPostIndexItem[];
  files: FileIndexItem[];
}

/**
 * Content is served straight from GitHub content endpoints:
 *   1. same-origin static copy (fastest, deployed with the site)
 *   2. raw.githubusercontent.com (GitHub's content CDN — no REST API, no rate limits)
 *   3. cdn.jsdelivr.net (independent mirror of the same repository)
 *   4. jsDelivr data API — live file tree of the GitHub repository, used to rebuild
 *      the index on the fly when the static index is missing or outdated
 *   5. localStorage cache (offline fallback)
 *
 * The GitHub REST API (api.github.com) is intentionally not used: it is limited to
 * 60 unauthenticated requests per hour. None of the endpoints above have such limits.
 *
 * When the Cloudflare Workers origin (workers.dev) is connected later, add its base
 * URL to WORKER_BASE below — it will be tried before the GitHub fallbacks.
 */
const REPO = 'ayonelnx/ayonelnx.github.io';
const REPO_BRANCH = 'main';
const RAW_BASE = `https://raw.githubusercontent.com/${REPO}/${REPO_BRANCH}`;
const CDN_BASE = `https://cdn.jsdelivr.net/gh/${REPO}@${REPO_BRANCH}`;
const TREE_API = `https://data.jsdelivr.com/v1/packages/gh/${REPO}@${REPO_BRANCH}`;

/** Future Cloudflare Workers content origin, e.g. 'https://ayone-content.<account>.workers.dev'. */
const WORKER_BASE = '';

const CACHE_VERSION = 'v3';

function readCache<T>(key: string): T | null {
  try {
    const raw = window.localStorage.getItem(`ayone:${CACHE_VERSION}:${key}`);
    if (!raw) return null;
    const cached = JSON.parse(raw) as { savedAt: number; value: T };
    // Keep an offline copy for up to 30 days. HTTP/CDN cache handles routine freshness.
    if (Date.now() - cached.savedAt > 30 * 24 * 60 * 60 * 1000) return null;
    return cached.value;
  } catch {
    return null;
  }
}

function writeCache<T>(key: string, value: T): void {
  try {
    const raw = JSON.stringify({ savedAt: Date.now(), value });
    // Avoid filling localStorage with large downloads or articles.
    if (raw.length < 400_000) {
      window.localStorage.setItem(`ayone:${CACHE_VERSION}:${key}`, raw);
    }
  } catch {
    // Caching is an enhancement; blocked storage must not break the page.
  }
}

function encodedPath(path: string): string {
  return path
    .split('/')
    .filter(Boolean)
    .map((part) => encodeURIComponent(part))
    .join('/');
}

export function getRawContentUrl(path: string): string {
  return `${RAW_BASE}/${encodedPath(path)}`;
}

async function fetchText(url: string): Promise<string> {
  const response = await fetch(url, { cache: 'force-cache' });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.text();
}

/** Try every known origin in order; the first successful response wins. */
async function fetchFromOrigins(path: string, extraOrigins: string[] = []): Promise<string> {
  const safePath = encodedPath(path);
  const origins = [
    `/${safePath}`,
    ...(WORKER_BASE ? [`${WORKER_BASE}/${safePath}`] : []),
    ...extraOrigins,
    `${RAW_BASE}/${safePath}`,
    `${CDN_BASE}/${safePath}`,
  ];

  let lastError: Error | null = null;
  for (const url of origins) {
    try {
      return await fetchText(url);
    } catch (error) {
      lastError = error instanceof Error ? error : new Error('Network request failed');
    }
  }
  throw lastError ?? new Error('Content source is unavailable');
}

/* ------------------------------------------------------------------ */
/* Live GitHub repository tree (jsDelivr data API — no rate limits)    */
/* ------------------------------------------------------------------ */

interface TreeNode {
  name: string;
  type: 'file' | 'directory';
  files?: TreeNode[];
}

function flattenTree(nodes: TreeNode[], prefix = ''): { path: string; type: 'file' | 'directory' }[] {
  const result: { path: string; type: 'file' | 'directory' }[] = [];
  for (const node of nodes) {
    const path = prefix ? `${prefix}/${node.name}` : node.name;
    result.push({ path, type: node.type });
    if (node.type === 'directory' && Array.isArray(node.files)) {
      result.push(...flattenTree(node.files, path));
    }
  }
  return result;
}

const textExtensions = new Set([
  '.md', '.txt', '.sh', '.bash', '.zsh', '.fish', '.conf', '.ini', '.json', '.toml',
  '.yaml', '.yml', '.nix', '.py', '.js', '.ts', '.tsx', '.css', '.html', '.xml',
  '.desktop', '.service',
]);
const imageExtensions = new Set(['.png', '.jpg', '.jpeg', '.gif', '.webp', '.svg', '.avif']);

function kindOf(extension: string): FileIndexItem['kind'] {
  if (textExtensions.has(extension)) return 'text';
  if (imageExtensions.has(extension)) return 'image';
  return 'binary';
}

async function mapLimit<T, R>(items: T[], limit: number, task: (item: T) => Promise<R>): Promise<R[]> {
  const results: R[] = new Array(items.length);
  let cursor = 0;
  const workers = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (cursor < items.length) {
      const index = cursor++;
      results[index] = await task(items[index]);
    }
  });
  await Promise.all(workers);
  return results;
}

function parsePost(text: string, path: string, size: number): BlogPostIndexItem {
  const lines = text.replace(/\r/g, '').split('\n');
  const title = lines.find((line) => /^#\s+/.test(line))?.replace(/^#\s+/, '').trim()
    ?? path.split('/').pop()?.replace(/\.md$/i, '') ?? path;
  const summary = lines
    .map((line) => line.trim())
    .find((line) => line && !line.startsWith('#') && !line.startsWith('![') && !line.startsWith('```'))
    ?.replace(/\*\*/g, '')
    .slice(0, 260) ?? '';
  const category = text.match(/^category:\s*(.+)$/m)?.[1]?.trim();
  return { path, title, summary, ...(category ? { category } : {}), size };
}

async function headSize(path: string): Promise<number> {
  try {
    const response = await fetch(`${RAW_BASE}/${encodedPath(path)}`, { method: 'HEAD', cache: 'force-cache' });
    const length = Number(response.headers.get('content-length'));
    return Number.isFinite(length) && length > 0 ? length : 0;
  } catch {
    return 0;
  }
}

/** Rebuild the content index directly from the GitHub repository file tree. */
async function buildIndexFromRepositoryTree(): Promise<ContentIndex> {
  const response = await fetch(TREE_API, { cache: 'no-store' });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const payload = (await response.json()) as { files?: TreeNode[] };
  if (!Array.isArray(payload.files)) throw new Error('Unexpected repository tree format');

  const entries = flattenTree(payload.files);
  const postPaths = entries
    .filter((entry) => entry.type === 'file' && entry.path.startsWith('blog/posts/') && entry.path.toLowerCase().endsWith('.md'))
    .map((entry) => entry.path);
  const filePaths = entries
    .filter((entry) => entry.type === 'file' && entry.path.startsWith('files/') && entry.path !== 'files/index.html')
    .map((entry) => entry.path);

  const blog = await mapLimit(postPaths, 4, async (path) => {
    try {
      const text = await fetchText(`${RAW_BASE}/${encodedPath(path)}`);
      return parsePost(text, path, new TextEncoder().encode(text).length);
    } catch {
      // Still list the post even if its text cannot be fetched right now.
      return parsePost('', path, 0);
    }
  });

  const files = await mapLimit(filePaths, 6, async (path) => {
    const name = path.split('/').pop() ?? path;
    const extension = name.includes('.') ? name.slice(name.lastIndexOf('.')).toLowerCase() : '';
    const kind = kindOf(extension);
    let description: string | undefined;
    if (kind === 'text') {
      try {
        const text = await fetchText(`${RAW_BASE}/${encodedPath(path)}`);
        const firstLine = text.split(/\r?\n/, 1)[0].replace(/^#\s*/, '').replace(/^\/\/\s*/, '').trim();
        if (firstLine && firstLine.length < 180 && !firstLine.startsWith('#!')) description = firstLine;
      } catch {
        // Description is optional.
      }
    }
    const size = await headSize(path);
    return { path, name, size, extension, kind, ...(description ? { description } : {}) } satisfies FileIndexItem;
  });

  blog.sort((a, b) => b.path.localeCompare(a.path));
  files.sort((a, b) => a.path.localeCompare(b.path));
  return { generatedAt: new Date().toISOString(), blog, files };
}

export async function loadContentIndex(): Promise<ContentIndex> {
  const cached = readCache<ContentIndex>('content-index');
  try {
    const text = await fetchFromOrigins('content-index.json');
    const parsed = JSON.parse(text) as ContentIndex;
    if (!Array.isArray(parsed.blog) || !Array.isArray(parsed.files)) {
      throw new Error('Content index has an unexpected format');
    }
    writeCache('content-index', parsed);
    return parsed;
  } catch (indexError) {
    // The static index may be missing or stale — rebuild it from the GitHub tree.
    try {
      const live = await buildIndexFromRepositoryTree();
      writeCache('content-index', live);
      return live;
    } catch {
      if (cached) return cached;
      throw indexError;
    }
  }
}

export async function loadTextFile(path: string): Promise<string> {
  const cached = readCache<string>(`file:${path}`);
  try {
    const text = await fetchFromOrigins(path);
    writeCache(`file:${path}`, text);
    return text;
  } catch (error) {
    if (cached !== null) return cached;
    throw error;
  }
}

export function formatFileSize(size?: number): string {
  if (size === undefined || size === null) return '—';
  if (size < 1024) return `${size} B`;
  if (size < 1024 * 1024) return `${(size / 1024).toFixed(1)} KB`;
  return `${(size / (1024 * 1024)).toFixed(1)} MB`;
}
