import React from 'react';
import connectToDatabase from '@/lib/db';
import ClientStory from '../../models/ClientStory';
import ClientSuccessClient from './ClientSuccessClient';
import {
  SITE_URL,
  COMPANY_NAME,
  buildOrganizationSchema,
  buildCollectionPageSchema,
  buildBreadcrumbSchema,
} from '@/lib/seo';
import { getGlobalSettings } from '@/lib/globalData';

const PAGE_TITLE = 'Client Success Stories | OXAVYN Software Development Projects';
const PAGE_DESCRIPTION =
  'Read OXAVYN client success stories and discover how businesses use custom software, websites, applications and automation to address their digital requirements.';
const PAGE_PATH = '/client-success-stories';
const PAGE_IMAGE = '/images/seo/client-success-stories-oxavyn.webp';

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

async function getStories() {
  try {
    await connectToDatabase();
    const stories = await ClientStory.find({ isApproved: true }).sort({ createdAt: -1 }).lean();
    return stories.map((s) => ({ ...s, _id: s._id.toString(), id: s._id.toString() }));
  } catch (err) {
    console.error('Failed to fetch client stories:', err);
    return [];
  }
}

export default async function ClientSuccessPage() {
  const [stories, { footerData }] = await Promise.all([getStories(), getGlobalSettings()]);

  const organizationSchema = buildOrganizationSchema(footerData);
  const collectionSchema = buildCollectionPageSchema({
    name: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    path: PAGE_PATH,
  });
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Client Success Stories', path: PAGE_PATH },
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
      <ClientSuccessClient stories={stories} />
    </>
  );
}
