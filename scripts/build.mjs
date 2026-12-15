import assert from 'node:assert/strict';
import { mkdtemp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';

await build();
const tmp = await mkdtemp(resolve('.prerender-'));
try {
  await build({
    publicDir: false,
    ssr: { noExternal: ["react-helmet-async"] },
    build: {
      ssr: 'src/entry-server.tsx',
      outDir: tmp,
      rollupOptions: { output: { entryFileNames: 'entry.mjs' } },
    },
  });
  const { render, pageMetadata, siteUrl } = await import(pathToFileURL(join(tmp, 'entry.mjs')).href);
  const template = await readFile('dist/index.html', 'utf8');
  assert(template.includes('<div id="root"></div>') && template.includes('<!--page-meta-->'));
  for (const path of [...Object.keys(pageMetadata), '/404']) {
    const { html, title, head } = render(path);
    const page = template
      .replace(/<title>[^<]*<\/title>/, () => title)
      .replace('<!--page-meta-->', () => head)
      .replace('<div id="root"></div>', () => '<div id="root">' + html + '</div>');
    assert.match(page, /<h1[\s>]/);
    if (path !== '/404') {
      assert.equal((page.match(/rel="canonical"/g) || []).length, 1);
      assert.equal((page.match(/name="description"/g) || []).length, 1);
    } else assert.match(page, /content="noindex"/);
    const file = path === '/' ? 'dist/index.html' : 'dist' + path + '.html';
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, page);
  }

  await writeFile('dist/sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    Object.keys(pageMetadata).map(path => '  <url><loc>' + siteUrl + path + '</loc></url>').join('\n') +
    '\n</urlset>\n');
  await writeFile('dist/robots.txt', 'User-agent: *\nAllow: /\n\nUser-agent: OAI-SearchBot\nAllow: /\n\nUser-agent: GPTBot\nDisallow: /\n\nSitemap: ' + siteUrl + '/sitemap.xml\n');
} finally {
  await rm(tmp, { recursive: true, force: true });
}
