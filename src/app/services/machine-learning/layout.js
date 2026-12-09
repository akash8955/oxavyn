import {
  SITE_URL,
  COMPANY_NAME,
  OG_IMAGE_PATH,
  buildServiceSchema,
  buildServiceBreadcrumbSchema,
} from '@/lib/seo';

const PAGE_TITLE = "Machine Learning Development Company | ML Solutions | OXAVYN";
const PAGE_DESCRIPTION =
  "OXAVYN develops custom machine learning solutions for predictive analytics, data-driven applications, intelligent automation and business insights.";

export const metadata = {
  title: {
    absolute: PAGE_TITLE,
  },
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: `${SITE_URL}/services/machine-learning`,
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: `${SITE_URL}/services/machine-learning`,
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
  const serviceSchema = buildServiceSchema({
    name: 'Machine Learning Development',
    serviceType: 'Machine Learning & Predictive Analytics Solutions',
    description: PAGE_DESCRIPTION,
    path: '/services/machine-learning',
  });
  const breadcrumbSchema = buildServiceBreadcrumbSchema('Machine Learning', '/services/machine-learning');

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
