import { cp, mkdir, access } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');

async function exists(value) {
  try { await access(value); return true; } catch { return false; }
}

async function copyFolder(relative, filterFile = () => true) {
  const source = path.join(root, relative);
  if (!(await exists(source))) return;
  const target = path.join(dist, relative);
  await mkdir(target, { recursive: true });
  await cp(source, target, {
    recursive: true,
    force: true,
    filter: (sourcePath) => {
      const basename = path.basename(sourcePath);
      // These two HTML files are Vite routes, not downloadable assets.
      if (sourcePath === path.join(root, 'blog', 'index.html')) return false;
      if (sourcePath === path.join(root, 'files', 'index.html')) return false;
      if (basename === '.gitkeep') return false;
      return filterFile(sourcePath);
    },
  });
}

await Promise.all([
  copyFolder('blog/posts', (file) => file.endsWith('.md') || !path.extname(file)),
  copyFolder('blog/images'),
  copyFolder('files'),
]);
const preservedRootAssets = ['CNAME', 'ava.png', '.nojekyll'];
for (const filename of preservedRootAssets) {
  const source = path.join(root, filename);
  if (await exists(source)) await cp(source, path.join(dist, filename));
}
console.log('Markdown posts, file assets and CNAME copied to dist/.');
