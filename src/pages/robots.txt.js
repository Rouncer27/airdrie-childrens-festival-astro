// Generated so the sitemap URL always matches PUBLIC_SITE_URL
export const GET = ({ site }) => {
  const sitemapUrl = new URL("sitemap-index.xml", site).href;

  return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${sitemapUrl}\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
