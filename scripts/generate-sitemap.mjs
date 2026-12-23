import fs from 'node:fs';
import path from 'node:path';

const DIST_DIR = path.resolve(process.cwd(), 'dist');
const BASE_URL = 'https://agustinpollan.vercel.app';
const TODAY = new Date().toISOString().slice(0, 10);

function collectHtmlFiles(dir, base = '') {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  let routes = [];
  for (const entry of entries) {
    if (entry.isDirectory()) {
      if (entry.name === 'assets' || entry.name === 'img') continue;
      routes = routes.concat(collectHtmlFiles(path.join(dir, entry.name), `${base}/${entry.name}`));
    } else if (entry.name.endsWith('.html')) {
      if (entry.name === '404.html') continue;
      if (entry.name === 'index.html') {
        routes.push(base === '' ? '/' : base);
      } else {
        routes.push(`${base}/${entry.name.replace(/\.html$/, '')}`);
      }
    }
  }
  return routes;
}

const routes = Array.from(new Set(collectHtmlFiles(DIST_DIR))).sort((a, b) => (a === '/' ? -1 : b === '/' ? 1 : a.localeCompare(b)));

const urlsXml = routes
  .map((route) => {
    const loc = route === '/' ? `${BASE_URL}/` : `${BASE_URL}${route}`;
    const priority = route === '/' ? '1.0' : route.split('/').length === 2 ? '0.8' : '0.7';
    return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${TODAY}</lastmod>\n    <priority>${priority}</priority>\n  </url>`;
  })
  .join('\n');

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlsXml}\n</urlset>\n`;

fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemap, 'utf8');
console.log(`Generated dist/sitemap.xml with ${routes.length} routes (${TODAY})`);
