import {
  SITE_URL,
  COMPANY_NAME,
  OG_IMAGE_PATH,
  buildContactPageSchema,
  buildOrganizationSchema,
} from '@/lib/seo';
import ContactNew from '@/components/ContactNew';
import { getGlobalSettings } from '@/lib/globalData';

const PAGE_TITLE = "Contact OXAVYN | Software, Website & App Development Enquiries";
const PAGE_DESCRIPTION =
  "Contact OXAVYN to discuss custom software development, website design, web applications, mobile app development, AI solutions and business integrations.";

export const metadata = {
  title: {
    absolute: PAGE_TITLE,
  },
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: `${SITE_URL}/contact`,
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: `${SITE_URL}/contact`,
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

export const revalidate = 600;

export default async function ContactPage() {
  const { showContactMap, contactMapLocation, footerData } = await getGlobalSettings();
  const contactSchema = buildContactPageSchema();
  const organizationSchema = buildOrganizationSchema(footerData);

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <ContactNew
        initialShowMap={showContactMap}
        initialMapSettings={contactMapLocation}
      />
    </main>
  );
}
