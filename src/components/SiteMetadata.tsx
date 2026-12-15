import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import { fullName, pageMetadata, profiles, siteUrl } from '../site';

export default function SiteMetadata() {
  const path = useLocation().pathname.replace(/\/+$/, '') || '/';
  const page = Object.prototype.hasOwnProperty.call(pageMetadata, path) ? pageMetadata[path] : undefined;
  if (!page) return <Helmet><title>Page not found | {fullName}</title><meta name="robots" content="noindex" /></Helmet>;

  const url = siteUrl + path;
  const isProfile = path === '/about';
  return (
    <Helmet>
      <title>{page.title}</title>
      <meta name="description" content={page.description} />
      <link rel="canonical" href={url} />
      <meta property="og:type" content={isProfile ? 'profile' : 'website'} />
      <meta property="og:title" content={page.title} />
      <meta property="og:description" content={page.description} />
      <meta property="og:url" content={url} />
      {isProfile && <script type="application/ld+json">{JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'ProfilePage',
        mainEntity: {
          '@type': 'Person',
          '@id': siteUrl + '/#siva',
          name: fullName,
          url: siteUrl + '/',
          jobTitle: 'Software Engineer, Generative AI',
          worksFor: { '@type': 'Organization', name: 'LTIMindtree' },
          sameAs: profiles,
        },
      })}</script>}
    </Helmet>
  );
}
