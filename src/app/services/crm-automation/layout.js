import {
  SITE_URL,
  COMPANY_NAME,
  OG_IMAGE_PATH,
  buildOrganizationSchema,
  buildServiceSchema,
  buildServiceBreadcrumbSchema,
} from '@/lib/seo';
import { getGlobalSettings } from '@/lib/globalData';

const PAGE_TITLE = "CRM Automation Services | Custom CRM Integration & Automation | OXAVYN";
const PAGE_DESCRIPTION =
  "OXAVYN provides CRM automation services to streamline lead management, customer follow-ups, sales workflows, CRM integrations and customer relationship processes.";
const PAGE_PATH = "/services/crm-automation";

export const metadata = {
  title: {
    absolute: PAGE_TITLE,
  },
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: `${SITE_URL}${PAGE_PATH}`,
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: `${SITE_URL}${PAGE_PATH}`,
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

export default async function Layout({ children }) {
  const { footerData } = await getGlobalSettings();
  const organizationSchema = buildOrganizationSchema(footerData);
  const serviceSchema = buildServiceSchema({
    name: "CRM Automation Services",
    serviceType: "CRM Integration & Sales Workflow Automation",
    description: PAGE_DESCRIPTION,
    path: PAGE_PATH,
  });
  const breadcrumbSchema = buildServiceBreadcrumbSchema("CRM Automation", PAGE_PATH);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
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
