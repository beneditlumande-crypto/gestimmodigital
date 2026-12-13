import { Helmet } from "react-helmet-async";

export const SITE_URL = "https://www.gestimmodigital.com";
const OG_IMAGE = `${SITE_URL}/og-image.jpg`;

interface SeoProps {
  title: string;
  description: string;
  path: string;
  keywords?: string;
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
  noindex?: boolean;
  /** Nom de la page dans le fil d'Ariane (données structurées) ; absent sur l'accueil et les pages non indexées */
  breadcrumb?: string;
}

const Seo = ({ title, description, path, keywords, jsonLd, noindex, breadcrumb }: SeoProps) => {
  const url = `${SITE_URL}${path}`;
  const schemas = [
    ...(Array.isArray(jsonLd) ? jsonLd : jsonLd ? [jsonLd] : []),
    ...(breadcrumb
      ? [
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Accueil", item: `${SITE_URL}/` },
              { "@type": "ListItem", position: 2, name: breadcrumb, item: url },
            ],
          },
        ]
      : []),
  ];
  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      <link rel="canonical" href={url} />
      {noindex && <meta name="robots" content="noindex, nofollow" />}

      <meta property="og:site_name" content="Gestimmo Digital" />
      <meta property="og:locale" content="fr_CD" />
      <meta property="og:type" content="website" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={OG_IMAGE} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={OG_IMAGE} />

      {schemas.length > 0 && (
        <script type="application/ld+json">{JSON.stringify(schemas)}</script>
      )}
    </Helmet>
  );
};

export default Seo;
