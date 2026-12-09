import {
  SITE_URL,
  COMPANY_NAME,
  buildOrganizationSchema,
  buildServiceSchema,
  buildIndustryBreadcrumbSchema,
} from '@/lib/seo';
import { getGlobalSettings } from '@/lib/globalData';
import EcommerceClient from './EcommerceClient';
import './Ecommerce.css';

const PAGE_TITLE = "E-commerce Website & Software Development Company | OXAVYN";
const PAGE_DESCRIPTION =
  "OXAVYN develops custom e-commerce websites, online shopping platforms, product management systems and store integrations to support growing online businesses.";
const PAGE_PATH = "/industries/e-commerce";
const PAGE_IMAGE = "/images/seo/ecommerce-website-development-oxavyn.webp";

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

export default async function EcommerceIndustryPage() {
  const { footerData } = await getGlobalSettings();
  const organizationSchema = buildOrganizationSchema(footerData);
  const serviceSchema = buildServiceSchema({
    name: "E-commerce Website and Software Development",
    serviceType: "E-commerce Website & Platform Development",
    description: PAGE_DESCRIPTION,
    path: PAGE_PATH,
  });
  const breadcrumbSchema = buildIndustryBreadcrumbSchema("E-commerce", PAGE_PATH);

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
      <EcommerceClient />
    </>
  );
}
