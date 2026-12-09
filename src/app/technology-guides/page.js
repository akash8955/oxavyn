import connectToDatabase from '@/lib/db';
import TechGuide from '../../models/TechGuide';
import TechGuidesClient from './TechGuidesClient';
import {
  SITE_URL,
  COMPANY_NAME,
  buildOrganizationSchema,
  buildCollectionPageSchema,
  buildBreadcrumbSchema,
} from '@/lib/seo';
import { getGlobalSettings } from '@/lib/globalData';

const PAGE_TITLE = 'Technology Guides & Software Development Resources | OXAVYN';
const PAGE_DESCRIPTION =
  'Explore practical technology guides on software development, web and mobile applications, AI, cloud computing, API integrations and business automation.';
const PAGE_PATH = '/technology-guides';
const PAGE_IMAGE = '/images/seo/technology-guides-oxavyn.webp';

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
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [PAGE_IMAGE],
  },
};

export const revalidate = 600;

async function getTechGuides() {
  try {
    await connectToDatabase();
    const guides = await TechGuide.find().sort({ createdAt: -1 }).lean();
    return guides.map((g) => ({
      ...g,
      _id: g._id.toString(),
      id: g._id.toString(),
    }));
  } catch (err) {
    console.error('Failed to fetch technology guides:', err);
    return [];
  }
}

export default async function TechnologyGuidesPage() {
  const [techGuides, { footerData }] = await Promise.all([
    getTechGuides(),
    getGlobalSettings(),
  ]);

  const organizationSchema = buildOrganizationSchema(footerData);
  const collectionSchema = buildCollectionPageSchema({
    name: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    path: PAGE_PATH,
    items: techGuides.slice(0, 12).map((g) => ({
      name: g.title,
      url: `/technology-guides/${g.id}`,
    })),
  });
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Technology Guides', path: PAGE_PATH },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <TechGuidesClient techGuides={techGuides} />
    </>
  );
}
