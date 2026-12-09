import {
  SITE_URL,
  COMPANY_NAME,
  buildOrganizationSchema,
  buildServiceSchema,
  buildIndustryBreadcrumbSchema,
} from '@/lib/seo';
import { getGlobalSettings } from '@/lib/globalData';
import RetailClient from './RetailClient';
import './Retail.css';

const PAGE_TITLE = "Retail Software Development Company | Retail Management Solutions | OXAVYN";
const PAGE_DESCRIPTION =
  "OXAVYN develops custom retail software, inventory management systems, retail CRM, POS integrations and business dashboards to streamline retail operations.";
const PAGE_PATH = "/industries/retail";
const PAGE_IMAGE = "/images/seo/retail-software-development-oxavyn.webp";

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
        url: PAGE_IMAGE,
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
    images: [PAGE_IMAGE],
  },
};

export default async function RetailIndustryPage() {
  const { footerData } = await getGlobalSettings();
  const organizationSchema = buildOrganizationSchema(footerData);
  const serviceSchema = buildServiceSchema({
    name: "Retail Software Development Solutions",
    serviceType: "Retail Management & Inventory Software Development",
    description: PAGE_DESCRIPTION,
    path: PAGE_PATH,
  });
  const breadcrumbSchema = buildIndustryBreadcrumbSchema("Retail", PAGE_PATH);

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
      <RetailClient />
    </>
  );
}
