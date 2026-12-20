import { mkdirSync, copyFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const distDir = join(root, 'dist');
const publicDir = join(root, 'public');

mkdirSync(distDir, { recursive: true });

const filesToCopy = ['.htaccess'];

for (const fileName of filesToCopy) {
  const from = join(publicDir, fileName);
  const to = join(distDir, fileName);

  if (existsSync(from)) {
    copyFileSync(from, to);
    console.log(`Copied ${fileName} to dist/`);
  }
}
