import {
  SITE_URL,
  COMPANY_NAME,
  OG_IMAGE_PATH,
  buildWebDevServiceSchema,
  buildWebDevBreadcrumbSchema,
} from '@/lib/seo';

const PAGE_TITLE = "Website & Web App Development Company | OXAVYN";
const PAGE_DESCRIPTION =
  "OXAVYN develops responsive business websites, custom web applications and e-commerce platforms with modern design, scalable technology and SEO-friendly foundations.";

export const metadata = {
  title: {
    absolute: PAGE_TITLE,
  },
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: `${SITE_URL}/services/web-development`,
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: `${SITE_URL}/services/web-development`,
    siteName: COMPANY_NAME,
    images: [
      {
        url: OG_IMAGE_PATH,
        width: 1200,
        height: 630,
        alt: PAGE_TITLE,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [OG_IMAGE_PATH],
  },
};

export default function Layout({ children }) {
  const serviceSchema = buildWebDevServiceSchema();
  const breadcrumbSchema = buildWebDevBreadcrumbSchema();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {children}
    </>
  );
}
