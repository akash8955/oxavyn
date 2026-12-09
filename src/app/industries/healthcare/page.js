import {
  SITE_URL,
  COMPANY_NAME,
  buildOrganizationSchema,
  buildServiceSchema,
  buildIndustryBreadcrumbSchema,
} from '@/lib/seo';
import { getGlobalSettings } from '@/lib/globalData';
import HealthcareClient from './HealthcareClient';
import './Healthcare.css';

const PAGE_TITLE = "Healthcare Software Development Company in India | OXAVYN";
const PAGE_DESCRIPTION =
  "OXAVYN develops custom healthcare software, clinic management systems, patient portals and healthcare applications to streamline digital healthcare operations.";
const PAGE_PATH = "/industries/healthcare";
const PAGE_IMAGE = "/images/seo/healthcare-software-development-oxavyn.webp";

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

export default async function HealthcareIndustryPage() {
  const { footerData } = await getGlobalSettings();
  const organizationSchema = buildOrganizationSchema(footerData);
  const serviceSchema = buildServiceSchema({
    name: "Healthcare Software Development Solutions",
    serviceType: "Healthcare Software & Application Development",
    description: PAGE_DESCRIPTION,
    path: PAGE_PATH,
  });
  const breadcrumbSchema = buildIndustryBreadcrumbSchema("Healthcare", PAGE_PATH);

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
      <HealthcareClient />
    </>
  );
}
