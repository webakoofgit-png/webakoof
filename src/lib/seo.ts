const configuredSiteUrl = import.meta.env["VITE_SITE_URL"]?.trim();
const origin = (
  configuredSiteUrl?.startsWith("https://") ? configuredSiteUrl : "https://webakoof.com"
).replace(/\/$/, "");
export const absoluteUrl = (path: string) => new URL(path, origin).href;
export const siteOrigin = origin;
export const organizationId = absoluteUrl("/#organization");
const websiteId = absoluteUrl("/#website");
const breadcrumbParents: Record<string, string> = {
  services: "Services",
  portfolio: "Portfolio",
  blog: "Blog",
};
export function seo(
  title: string,
  description: string,
  path: string,
  schema?: Record<string, unknown> | Record<string, unknown>[],
  ogImage?: string,
) {
  const canonical = absoluteUrl(path);
  const [, section, slug] = path.split("/");
  const parent = slug && section && breadcrumbParents[section];
  const breadcrumbs = [
    { name: "Home", item: absoluteUrl("/") },
    ...(parent ? [{ name: parent, item: absoluteUrl(`/${section}`) }] : []),
    ...(path === "/" ? [] : [{ name: title, item: canonical }]),
  ];
  return {
    meta: [
      { title: `${title} | Webakoof` },
      { name: "description", content: description },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { property: "og:title", content: `${title} | Webakoof` },
      { property: "og:description", content: description },
      { property: "og:url", content: absoluteUrl(path) },
      { property: "og:site_name", content: "Webakoof" },
      { property: "og:locale", content: "en_IN" },
      { property: "og:image", content: absoluteUrl(ogImage || "/social-card.png") },
      { property: "og:image:secure_url", content: absoluteUrl(ogImage || "/social-card.png") },
      ...(!ogImage
        ? [
            { property: "og:image:type", content: "image/png" },
            { property: "og:image:width", content: "1200" },
            { property: "og:image:height", content: "630" },
          ]
        : []),
      { property: "og:image:alt", content: "Webakoof — websites, technology and digital growth" },
      { property: "og:type", content: path.startsWith("/blog/") ? "article" : "website" },
      { name: "twitter:title", content: `${title} | Webakoof` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:url", content: absoluteUrl(path) },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: absoluteUrl(ogImage || "/social-card.png") },
      { name: "twitter:image:alt", content: "Webakoof — websites, technology and digital growth" },
    ],
    links: [{ rel: "canonical", href: absoluteUrl(path) }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Organization",
              "@id": organizationId,
              name: "Webakoof",
              url: origin,
              logo: absoluteUrl("/webakoof-logo.png"),
              parentOrganization: { "@type": "Organization", name: "Praavi Consultants" },
            },
            {
              "@type": "WebSite",
              "@id": websiteId,
              name: "Webakoof",
              url: origin,
              publisher: { "@id": organizationId },
            },
            {
              "@type":
                path === "/about" ? "AboutPage" : path === "/contact" ? "ContactPage" : "WebPage",
              "@id": `${canonical}#webpage`,
              url: canonical,
              name: title,
              description,
              inLanguage: "en",
              isPartOf: { "@id": websiteId },
              ...(breadcrumbs.length > 1
                ? { breadcrumb: { "@id": `${canonical}#breadcrumb` } }
                : {}),
            },
            ...(breadcrumbs.length > 1
              ? [
                  {
                    "@type": "BreadcrumbList",
                    "@id": `${canonical}#breadcrumb`,
                    itemListElement: breadcrumbs.map((item, index) => ({
                      "@type": "ListItem",
                      position: index + 1,
                      ...item,
                    })),
                  },
                ]
              : []),
            ...(schema ? (Array.isArray(schema) ? schema : [schema]) : []),
          ],
        }).replace(/</g, "\\u003c"),
      },
    ],
  };
}
