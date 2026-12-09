import connectToDatabase from '@/lib/db';
import { getGlobalSettings } from '@/lib/globalData';
import { SEO_COMPARISON_ARTICLES } from '@/data/seoComparisonArticles';
import Blog from '@/models/Blog';
import CaseStudy from '@/models/CaseStudy';
import TechGuide from '@/models/TechGuide';
import JobPosting from '@/models/JobPosting';

export const revalidate = 600;

export default async function sitemap() {
  const baseUrl = 'https://oxavyn.com';
  const {
    showStudentSections,
    showSaasDevelopment,
    showBusinessProcessAutomation,
    showHelpCenter,
  } = await getGlobalSettings();

  const hiddenRoutes = new Set();
  if (!showStudentSections) {
    hiddenRoutes.add('/students/internships');
    hiddenRoutes.add('/students/foundational-career');
    hiddenRoutes.add('/students/skill-enhancement');
    hiddenRoutes.add('/student-reviews');
  }
  if (!showSaasDevelopment) hiddenRoutes.add('/services/saas-development');
  if (!showBusinessProcessAutomation) hiddenRoutes.add('/services/business-process-automation');
  if (!showHelpCenter) hiddenRoutes.add('/help-center');

  const staticRoutes = [
    { path: '', changeFrequency: 'weekly', priority: 1.0 },
    { path: '/about', changeFrequency: 'monthly', priority: 0.9 },
    { path: '/contact', changeFrequency: 'monthly', priority: 0.9 },
    { path: '/careers', changeFrequency: 'weekly', priority: 0.9 },

    // Services
    { path: '/services/web-development', changeFrequency: 'monthly', priority: 0.9 },
    { path: '/services/mobile-app-development', changeFrequency: 'monthly', priority: 0.9 },
    { path: '/services/custom-software', changeFrequency: 'monthly', priority: 0.9 },
    { path: '/services/saas-development', changeFrequency: 'monthly', priority: 0.9 },
    { path: '/services/ai-development', changeFrequency: 'monthly', priority: 0.9 },
    { path: '/services/generative-ai', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/services/machine-learning', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/services/data-analytics', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/services/business-intelligence', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/services/data-science', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/services/workflow-automation', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/services/crm-automation', changeFrequency: 'monthly', priority: 0.9 },
    { path: '/services/business-process-automation', changeFrequency: 'monthly', priority: 0.9 },
    { path: '/services/third-party-integrations', changeFrequency: 'monthly', priority: 0.9 },

    // Industries
    { path: '/industries/healthcare', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/industries/e-commerce', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/industries/education', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/industries/retail', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/industries/agency-consultancy', changeFrequency: 'monthly', priority: 0.8 },

    // Locations
    { path: '/locations/jaipur', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/locations/noida', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/locations/gurugram', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/locations/alwar', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/locations/rewari', changeFrequency: 'monthly', priority: 0.8 },

    // Students
    { path: '/students', changeFrequency: 'weekly', priority: 0.8 },
    { path: '/students/internships', changeFrequency: 'weekly', priority: 0.8 },
    { path: '/students/foundational-career', changeFrequency: 'weekly', priority: 0.8 },
    { path: '/students/skill-enhancement', changeFrequency: 'weekly', priority: 0.8 },
    { path: '/student-reviews', changeFrequency: 'weekly', priority: 0.7 },

    // Resources & Support
    { path: '/blog', changeFrequency: 'weekly', priority: 0.8 },
    { path: '/case-studies', changeFrequency: 'weekly', priority: 0.8 },
    { path: '/client-success-stories', changeFrequency: 'weekly', priority: 0.7 },
    { path: '/technology-guides', changeFrequency: 'weekly', priority: 0.8 },
    { path: '/help-center', changeFrequency: 'monthly', priority: 0.7 },
    { path: '/faq', changeFrequency: 'monthly', priority: 0.7 },

    // Legal
    { path: '/privacy-policy', changeFrequency: 'yearly', priority: 0.4 },
    { path: '/terms-and-conditions', changeFrequency: 'yearly', priority: 0.4 },
    { path: '/refund-and-cancellation', changeFrequency: 'yearly', priority: 0.4 },
    { path: '/compliance', changeFrequency: 'yearly', priority: 0.4 },
  ];

  const entries = [];
  for (const route of staticRoutes) {
    if (!hiddenRoutes.has(route.path)) {
      entries.push({
        url: `${baseUrl}${route.path || '/'}`,
        lastModified: new Date(),
        changeFrequency: route.changeFrequency,
        priority: route.priority,
      });
    }
  }

  try {
    await connectToDatabase();
    const { ensureSeoBlogsSeeded } = await import('@/lib/seedSeoBlogs');
    await ensureSeoBlogsSeeded();
    const [blogs, studies, guides, jobs] = await Promise.all([
      Blog.find({}, '_id slug updatedAt createdAt').lean(),
      CaseStudy.find({}, '_id createdAt').lean(),
      TechGuide.find({}, '_id createdAt').lean(),
      JobPosting.find({}, '_id updatedAt createdAt').lean(),
    ]);

    const seenBlogUrls = new Set();
    for (const entry of entries) {
      if (entry.url.includes('/blog/')) seenBlogUrls.add(entry.url);
    }

    for (const b of blogs) {
      const blogPath = b.slug || b._id.toString();
      const fullUrl = `${baseUrl}/blog/${blogPath}`;
      if (seenBlogUrls.has(fullUrl)) continue;
      seenBlogUrls.add(fullUrl);
      entries.push({
        url: fullUrl,
        lastModified: b.updatedAt
          ? new Date(b.updatedAt)
          : b.createdAt
            ? new Date(b.createdAt)
            : new Date(),
        changeFrequency: 'monthly',
        priority: b.slug ? 0.8 : 0.7,
      });
    }

    for (const s of studies) {
      entries.push({
        url: `${baseUrl}/case-studies/${s._id.toString()}`,
        lastModified: s.createdAt ? new Date(s.createdAt) : new Date(),
        changeFrequency: 'monthly',
        priority: 0.7,
      });
    }

    for (const g of guides) {
      entries.push({
        url: `${baseUrl}/technology-guides/${g._id.toString()}`,
        lastModified: g.createdAt ? new Date(g.createdAt) : new Date(),
        changeFrequency: 'monthly',
        priority: 0.7,
      });
    }

    for (const j of jobs) {
      entries.push({
        url: `${baseUrl}/careers/${j._id.toString()}`,
        lastModified: j.updatedAt || j.createdAt ? new Date(j.updatedAt || j.createdAt) : new Date(),
        changeFrequency: 'weekly',
        priority: 0.7,
      });
    }
  } catch (err) {
    console.error('Sitemap dynamic routes fetch failed:', err);
    for (const article of SEO_COMPARISON_ARTICLES) {
      entries.push({
        url: `${baseUrl}/blog/${article.slug}`,
        lastModified: article.updatedAt ? new Date(article.updatedAt) : new Date(),
        changeFrequency: 'monthly',
        priority: 0.8,
      });
    }
  }

  return entries;
}
