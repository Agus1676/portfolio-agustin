import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vite';

function findHtmlInputs(dir, base = '') {
  const inputs = {};
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.isDirectory()) {
      if (['node_modules', 'dist', 'public', 'assets', 'scripts', '.git'].includes(entry.name)) continue;
      Object.assign(inputs, findHtmlInputs(path.join(dir, entry.name), base ? `${base}/${entry.name}` : entry.name));
    } else if (entry.name.endsWith('.html')) {
      const key = base ? `${base}/${entry.name.replace(/\.html$/, '')}` : entry.name.replace(/\.html$/, '');
      inputs[key] = path.resolve(dir, entry.name);
    }
  }
  return inputs;
}

export default defineConfig({
  build: {
    rollupOptions: {
      input: findHtmlInputs(process.cwd()),
    },
  },
});
