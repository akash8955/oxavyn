import {
  SITE_URL,
  COMPANY_NAME,
  OG_IMAGE_PATH,
  buildServiceSchema,
  buildServiceBreadcrumbSchema,
} from '@/lib/seo';

const PAGE_TITLE = "Generative AI Development Company | AI Applications | OXAVYN";
const PAGE_DESCRIPTION =
  "OXAVYN develops Generative AI applications, AI assistants, custom LLM integrations, chatbots and intelligent business solutions for modern businesses.";

export const metadata = {
  title: {
    absolute: PAGE_TITLE,
  },
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: `${SITE_URL}/services/generative-ai`,
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: `${SITE_URL}/services/generative-ai`,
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
    name: 'Generative AI Development',
    serviceType: 'Generative AI Application & LLM Integration',
    description: PAGE_DESCRIPTION,
    path: '/services/generative-ai',
  });
  const breadcrumbSchema = buildServiceBreadcrumbSchema('Generative AI', '/services/generative-ai');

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
