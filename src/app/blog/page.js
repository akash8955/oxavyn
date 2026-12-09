import React from 'react';
import connectToDatabase from '@/lib/db';
import Blog from '../../models/Blog';
import BlogClient from './BlogClient';
import { ensureSeoBlogsSeeded } from '@/lib/seedSeoBlogs';
import { SEO_COMPARISON_ARTICLES } from '@/data/seoComparisonArticles';
import {
  SITE_URL,
  COMPANY_NAME,
  buildOrganizationSchema,
  buildCollectionPageSchema,
  buildBreadcrumbSchema,
} from '@/lib/seo';
import { getGlobalSettings } from '@/lib/globalData';

const PAGE_TITLE = 'Technology Blog | Software Development, AI & Business Automation | OXAVYN';
const PAGE_DESCRIPTION =
  'Explore the OXAVYN technology blog for practical guides on software development, web and mobile apps, artificial intelligence, integrations and business automation.';
const PAGE_PATH = '/blog';
const PAGE_IMAGE = '/images/seo/blog-technology-insights-oxavyn.webp';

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

async function getBlogs() {
  try {
    await connectToDatabase();
    await ensureSeoBlogsSeeded();
    const rawBlogs = await Blog.find().sort({ createdAt: -1 }).lean();
    const blogs = JSON.parse(JSON.stringify(rawBlogs));
    return blogs.map((b) => ({
      ...b,
      id: b.slug || b._id,
    }));
  } catch (err) {
    console.error('Failed to fetch DB blogs:', err);
    return SEO_COMPARISON_ARTICLES;
  }
}

export default async function BlogPage() {
  const [blogs, { footerData }] = await Promise.all([getBlogs(), getGlobalSettings()]);

  const organizationSchema = buildOrganizationSchema(footerData);
  const collectionSchema = buildCollectionPageSchema({
    name: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    path: PAGE_PATH,
    items: blogs.slice(0, 12).map((b) => ({
      name: b.title,
      url: `/blog/${b.id}`,
    })),
  });
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Blog', path: PAGE_PATH },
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
      <BlogClient blogs={blogs} />
    </>
  );
}
