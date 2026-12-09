import React from 'react';
import connectToDatabase from '@/lib/db';
import CaseStudy from '../../models/CaseStudy';
import CaseStudiesClient from './CaseStudiesClient';
import {
  SITE_URL,
  COMPANY_NAME,
  buildOrganizationSchema,
  buildCollectionPageSchema,
  buildBreadcrumbSchema,
} from '@/lib/seo';
import { getGlobalSettings } from '@/lib/globalData';

const PAGE_TITLE = 'Software Development Case Studies & Project Solutions | OXAVYN';
const PAGE_DESCRIPTION =
  'Explore OXAVYN software development case studies covering project challenges, custom solutions, technology choices, implementation approaches and outcomes.';
const PAGE_PATH = '/case-studies';
const PAGE_IMAGE = '/images/seo/case-studies-software-projects-oxavyn.webp';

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

async function getCaseStudies() {
  try {
    await connectToDatabase();
    const studies = await CaseStudy.find().sort({ createdAt: -1 }).lean();
    return studies.map((s) => ({
      ...s,
      _id: s._id.toString(),
      id: s._id.toString(),
    }));
  } catch (err) {
    console.error('Failed to fetch case studies:', err);
    return [];
  }
}

export default async function CaseStudiesPage() {
  const [caseStudies, { footerData }] = await Promise.all([getCaseStudies(), getGlobalSettings()]);

  const organizationSchema = buildOrganizationSchema(footerData);
  const collectionSchema = buildCollectionPageSchema({
    name: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    path: PAGE_PATH,
    items: caseStudies.slice(0, 12).map((s) => ({
      name: s.title,
      url: `/case-studies/${s.id}`,
    })),
  });
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Case Studies', path: PAGE_PATH },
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
      <CaseStudiesClient caseStudies={caseStudies} />
    </>
  );
}
