import {
  SITE_URL,
  COMPANY_NAME,
  OG_IMAGE_PATH,
  buildServiceSchema,
  buildServiceBreadcrumbSchema,
} from '@/lib/seo';

const PAGE_TITLE = "Custom Software Development Company | Business Software | OXAVYN";
const PAGE_DESCRIPTION =
  "OXAVYN develops custom business software, CRM, ERP, SaaS and tailored applications to automate workflows, connect systems and improve business operations.";

export const metadata = {
  title: {
    absolute: PAGE_TITLE,
  },
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: `${SITE_URL}/services/custom-software`,
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: `${SITE_URL}/services/custom-software`,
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
    name: 'Custom Software Development',
    serviceType: 'Custom Software Development',
    description: PAGE_DESCRIPTION,
    path: '/services/custom-software',
  });
  const breadcrumbSchema = buildServiceBreadcrumbSchema('Custom Software Development', '/services/custom-software');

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
