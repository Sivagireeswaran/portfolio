# Sivagireeswaran S — engineer portfolio

[Live portfolio](https://sivagireeswaran-profile.vercel.app/)

## Development

- `npm ci`
- `npm run dev` for local React development.
- `npm run build` to prerender the production pages and generate the sitemap and robots file in `dist/`.
- `npx tsc --noEmit -p tsconfig.app.json` to check TypeScript.

The production build sends real HTML before JavaScript runs. React hydrates the
markup to keep the existing navigation, project dialogs and theme controls.
Vercel serves the generated pages at clean URLs. When adding a new public
route, register it in both `src/App.tsx` and `src/site.ts`. The latter is the
source for canonical URLs and sitemap entries.

## Verify after deploying to production

1. Open the homepage, `/about`, `/portfolio` and the vision case study directly.
   Confirm that the pages work with JavaScript disabled and have distinct
   titles and canonical URLs.
2. Confirm `/robots.txt` and `/sitemap.xml` return HTTP 200 and contain the
   production domain. Search crawling and AI model-training crawling are
   treated separately: OAI-SearchBot is allowed, GPTBot is disallowed.
3. In Google Search Console, verify the URL-prefix property, submit the
   sitemap, then inspect the homepage and case study and request indexing
   if appropriate. This does not guarantee indexing or ranking.
4. Check impressions and queries over time. Start with branded search
   (Sivagireeswaran S) and specific searches such as LangGraph AI engineer in
   Chennai, rather than expecting every generic “best engineers” list to
   include the portfolio.
