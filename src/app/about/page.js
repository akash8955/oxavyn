import {
  SITE_URL,
  COMPANY_NAME,
  OG_IMAGE_PATH,
  buildAboutPageSchema,
  buildOrganizationSchema,
} from "../../lib/seo";
import { getGlobalSettings } from "../../lib/globalData";
import AboutEditorial from "../../components/AboutEditorial";

const PAGE_TITLE = "About OXAVYN | Custom Software & Technology Development";
const PAGE_DESCRIPTION =
  "Discover OXAVYN, a technology development company building custom software, business websites, web and mobile applications, AI solutions and integrations.";

export const metadata = {
  title: {
    absolute: PAGE_TITLE,
  },
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: `${SITE_URL}/about`,
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: `${SITE_URL}/about`,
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

export default async function About() {
  const { footerData } = await getGlobalSettings();
  const aboutSchema = buildAboutPageSchema();
  const organizationSchema = buildOrganizationSchema(footerData);

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <AboutEditorial />
    </main>
  );
}
