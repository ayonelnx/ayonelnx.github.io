import { readdir, readFile, stat, mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const textExtensions = new Set(['.md', '.txt', '.sh', '.bash', '.zsh', '.fish', '.conf', '.ini', '.json', '.toml', '.yaml', '.yml', '.nix', '.py', '.js', '.ts', '.tsx', '.css', '.html', '.xml', '.desktop', '.service']);
const imageExtensions = new Set(['.png', '.jpg', '.jpeg', '.gif', '.webp', '.svg', '.avif']);

async function walk(directory) {
  let entries = [];
  try {
    entries = await readdir(directory, { withFileTypes: true });
  } catch {
    return [];
  }
  const files = [];
  for (const entry of entries) {
    if (entry.name.startsWith('.')) continue;
    const absolute = path.join(directory, entry.name);
    if (absolute === path.join(root, 'files', 'index.html')) continue;
    if (entry.isDirectory()) files.push(...await walk(absolute));
    else if (entry.isFile()) files.push(absolute);
  }
  return files;
}

const blogFiles = (await walk(path.join(root, 'blog', 'posts')))
  .filter((file) => file.toLowerCase().endsWith('.md'));
const filePaths = await walk(path.join(root, 'files'));

const blog = [];
for (const file of blogFiles) {
  const [content, info] = await Promise.all([
    readFile(file, 'utf8'),
    stat(file),
  ]);
  const lines = content.replace(/\r/g, '').split('\n');
  const title = lines.find((line) => /^#\s+/.test(line))?.replace(/^#\s+/, '').trim()
    ?? path.basename(file, '.md');
  const summary = lines
    .map((line) => line.trim())
    .find((line) => line && !line.startsWith('#') && !line.startsWith('![') && !line.startsWith('```'))
    ?.replace(/\*\*/g, '')
    .slice(0, 260) ?? '';
  const category = content.match(/^category:\s*(.+)$/m)?.[1]?.trim();
  blog.push({
    path: path.relative(root, file).split(path.sep).join('/'),
    title,
    summary,
    ...(category ? { category } : {}),
    size: info.size,
    modifiedAt: info.mtime.toISOString(),
  });
}

const files = [];
for (const file of filePaths) {
  const info = await stat(file);
  const extension = path.extname(file).toLowerCase();
  const kind = textExtensions.has(extension) ? 'text' : imageExtensions.has(extension) ? 'image' : 'binary';
  const relative = path.relative(root, file).split(path.sep).join('/');
  const name = path.basename(file);
  let description;
  if (kind === 'text') {
    const firstLine = (await readFile(file, 'utf8')).split(/\r?\n/, 1)[0].replace(/^#\s*/, '').replace(/^\/\/\s*/, '').trim();
    if (firstLine && firstLine.length < 180 && !firstLine.startsWith('#!')) description = firstLine;
  }
  files.push({ path: relative, name, size: info.size, extension, kind, ...(description ? { description } : {}) });
}

blog.sort((a, b) => new Date(b.modifiedAt).getTime() - new Date(a.modifiedAt).getTime());
files.sort((a, b) => a.path.localeCompare(b.path));

const index = {
  generatedAt: new Date().toISOString(),
  blog,
  files,
};
const json = `${JSON.stringify(index, null, 2)}\n`;
await mkdir(path.join(root, 'public'), { recursive: true });
await Promise.all([
  writeFile(path.join(root, 'content-index.json'), json, 'utf8'),
  writeFile(path.join(root, 'public', 'content-index.json'), json, 'utf8'),
]);
console.log(`Content index generated: ${blog.length} posts, ${files.length} files.`);
