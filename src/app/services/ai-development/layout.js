import {
  SITE_URL,
  COMPANY_NAME,
  OG_IMAGE_PATH,
  buildServiceSchema,
  buildServiceBreadcrumbSchema,
} from '@/lib/seo';

const PAGE_TITLE = "AI Development Company | Custom AI Solutions for Business | OXAVYN";
const PAGE_DESCRIPTION =
  "OXAVYN develops AI-powered business applications, intelligent automation, machine learning integrations and custom AI solutions tailored to business needs.";

export const metadata = {
  title: {
    absolute: PAGE_TITLE,
  },
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: `${SITE_URL}/services/ai-development`,
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: `${SITE_URL}/services/ai-development`,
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
    name: 'AI Development & Integration Services',
    serviceType: 'Artificial Intelligence Development',
    description: PAGE_DESCRIPTION,
    path: '/services/ai-development',
  });
  const breadcrumbSchema = buildServiceBreadcrumbSchema('AI Development', '/services/ai-development');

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
