import { readdir, readFile, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const textExtensions = new Set(['.md', '.txt', '.sh', '.bash', '.zsh', '.fish', '.conf', '.ini', '.json', '.toml', '.yaml', '.yml', '.nix', '.py', '.js', '.ts', '.css', '.html', '.xml', '.desktop', '.service']);
const imageExtensions = new Set(['.png', '.jpg', '.jpeg', '.gif', '.webp', '.svg', '.avif']);

async function walk(dir) {
  let entries;
  try { entries = await readdir(dir, { withFileTypes: true }); }
  catch { return []; }
  const result = [];
  for (const entry of entries) {
    if (entry.name.startsWith('.')) continue;
    const absolute = path.join(dir, entry.name);
    if (entry.isDirectory()) result.push(...await walk(absolute));
    else if (entry.isFile() && entry.name !== 'index.html') result.push(absolute);
  }
  return result;
}

const blogFiles = (await walk(path.join(root, 'blog', 'posts'))).filter((file) => file.toLowerCase().endsWith('.md'));
const filePaths = await walk(path.join(root, 'files'));
const blog = [];
for (const file of blogFiles) {
  const content = await readFile(file, 'utf8');
  const info = await stat(file);
  const title = content.match(/^#\s+(.+)$/m)?.[1]?.trim() ?? path.basename(file, '.md');
  const summary = content.split(/\r?\n/).map((line) => line.trim()).find((line) => line && !line.startsWith('#') && !line.startsWith('```') && !line.startsWith('!['))?.slice(0, 240) ?? '';
  const category = content.match(/^category:\s*(.+)$/m)?.[1]?.trim();
  blog.push({ path: path.relative(root, file).split(path.sep).join('/'), title, summary, ...(category ? { category } : {}), size: info.size });
}

const files = [];
for (const file of filePaths) {
  const info = await stat(file);
  const extension = path.extname(file).toLowerCase();
  const kind = textExtensions.has(extension) ? 'text' : imageExtensions.has(extension) ? 'image' : 'binary';
  files.push({ path: path.relative(root, file).split(path.sep).join('/'), name: path.basename(file), size: info.size, extension, kind });
}

const index = {
  generatedAt: new Date().toISOString(),
  blog: blog.sort((a, b) => b.path.localeCompare(a.path)),
  files: files.sort((a, b) => a.path.localeCompare(b.path)),
};
await writeFile(path.join(root, 'content-index.json'), `${JSON.stringify(index, null, 2)}\n`);
console.log(`Content index: ${blog.length} articles, ${files.length} files`);
