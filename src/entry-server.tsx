import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server.js';
import { HelmetProvider, type HelmetServerState } from 'react-helmet-async';
import App from './App';

export { pageMetadata, siteUrl } from './site';

export function render(path: string) {
  const context: { helmet?: HelmetServerState } = {};
  const html = renderToString(
    <HelmetProvider context={context}>
      <StaticRouter location={path}><App /></StaticRouter>
    </HelmetProvider>,
  );
  if (!context.helmet) throw new Error("Missing metadata for " + path);
  const { title, meta, link, script } = context.helmet;
  return { html, title: title.toString(), head: [meta, link, script].map(tag => tag.toString()).join('\n') };
}
