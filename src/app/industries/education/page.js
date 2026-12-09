import {
  SITE_URL,
  COMPANY_NAME,
  buildOrganizationSchema,
  buildServiceSchema,
  buildIndustryBreadcrumbSchema,
} from '@/lib/seo';
import { getGlobalSettings } from '@/lib/globalData';
import EducationClient from './EducationClient';
import './Education.css';

const PAGE_TITLE = "Education Software Development Company | LMS & EdTech Solutions | OXAVYN";
const PAGE_DESCRIPTION =
  "OXAVYN develops education software, LMS platforms, online learning applications, student portals and institute management systems for digital education.";
const PAGE_PATH = "/industries/education";
const PAGE_IMAGE = "/images/seo/education-software-development-oxavyn.webp";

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

export default async function EducationIndustryPage() {
  const { footerData } = await getGlobalSettings();
  const organizationSchema = buildOrganizationSchema(footerData);
  const serviceSchema = buildServiceSchema({
    name: "Education Software Development Solutions",
    serviceType: "Education Software & LMS Development",
    description: PAGE_DESCRIPTION,
    path: PAGE_PATH,
  });
  const breadcrumbSchema = buildIndustryBreadcrumbSchema("Education", PAGE_PATH);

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
      <EducationClient />
    </>
  );
}
