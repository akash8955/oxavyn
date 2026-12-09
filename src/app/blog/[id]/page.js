import { notFound } from 'next/navigation';
import mongoose from 'mongoose';

import connectToDatabase from '@/lib/db';
import Blog from '../../../models/Blog';
import BlogArticleClient from './BlogArticleClient';
import { ensureSeoBlogsSeeded } from '@/lib/seedSeoBlogs';
import {
  SEO_COMPARISON_ARTICLES,
  getSeoComparisonArticle,
} from '@/data/seoComparisonArticles';
import { SITE_URL, COMPANY_NAME, OG_IMAGE_PATH } from '@/lib/seo';

export const revalidate = 600;

export function generateStaticParams() {
  return SEO_COMPARISON_ARTICLES.map((article) => ({ id: article.slug }));
}

async function getBlog(id) {
  try {
    await connectToDatabase();
    await ensureSeoBlogsSeeded();

    const query = mongoose.Types.ObjectId.isValid(id)
      ? { $or: [{ _id: id }, { slug: id }] }
      : { slug: id };

    const rawBlog = await Blog.findOne(query).lean();
    if (rawBlog) {
      const blog = JSON.parse(JSON.stringify(rawBlog));
      return {
        ...blog,
        id: blog.slug || blog._id,
      };
    }
    return null;
  } catch (err) {
    console.error('Failed to fetch blog from DB:', err);
    const fallbackArticle = getSeoComparisonArticle(id);
    return fallbackArticle ? { ...fallbackArticle, isSeoGuide: true } : null;
  }
}

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const blog = await getBlog(resolvedParams.id);

  if (!blog) {
    return { title: 'Article Not Found | OXAVYN' };
  }

  const pageTitle = blog.seoTitle || `${blog.title} | OXAVYN Blog`;
  const pageDesc = blog.metaDescription || blog.desc;
  const canonicalUrl = `${SITE_URL}/blog/${blog.slug || blog.id}`;
  const ogImage = blog.image || OG_IMAGE_PATH;

  return {
    title: {
      absolute: pageTitle,
    },
    description: pageDesc,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: pageTitle,
      description: pageDesc,
      url: canonicalUrl,
      siteName: COMPANY_NAME,
      type: 'article',
      ...(blog.publishedAt ? { publishedTime: blog.publishedAt } : {}),
      ...(blog.updatedAt ? { modifiedTime: blog.updatedAt } : {}),
      ...(blog.author ? { authors: [blog.author] } : {}),
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: blog.imageAlt || blog.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: pageTitle,
      description: pageDesc,
      images: [ogImage],
    },
  };
}

export default async function BlogArticlePage({ params }) {
  const resolvedParams = await params;
  const blog = await getBlog(resolvedParams.id);

  if (!blog) {
    notFound();
  }

  const canonicalUrl = `${SITE_URL}/blog/${blog.slug || blog.id}`;
  const blogPostingSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: blog.title,
    description: blog.metaDescription || blog.desc,
    image: blog.image?.startsWith('http') ? blog.image : `${SITE_URL}${blog.image || OG_IMAGE_PATH}`,
    author: {
      '@type': 'Organization',
      name: blog.author || COMPANY_NAME,
      url: `${SITE_URL}/`,
    },
    publisher: {
      '@type': 'Organization',
      name: COMPANY_NAME,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/icon-512x512.png`,
      },
    },
    datePublished: blog.publishedAt || (blog.createdAt ? new Date(blog.createdAt).toISOString().split('T')[0] : undefined),
    dateModified: blog.updatedAt || blog.publishedAt || (blog.createdAt ? new Date(blog.createdAt).toISOString().split('T')[0] : undefined),
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': canonicalUrl,
    },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` },
      { '@type': 'ListItem', position: 3, name: blog.title, item: canonicalUrl },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <BlogArticleClient blog={blog} />
    </>
  );
}
