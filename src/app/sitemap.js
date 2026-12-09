import { getGlobalSettings } from '@/lib/globalData';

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
  }
  if (!showSaasDevelopment) hiddenRoutes.add('/services/saas-development');
  if (!showBusinessProcessAutomation) hiddenRoutes.add('/services/business-process-automation');
  if (!showHelpCenter) hiddenRoutes.add('/help-center');

  const routes = [
    '',
    '/about',
    '/contact',
    '/careers',
    '/services/web-development',
    '/services/mobile-app-development',
    '/services/custom-software',
    '/services/saas-development',
    '/services/ai-development',
    '/services/generative-ai',
    '/services/machine-learning',
    '/services/data-analytics',
    '/services/business-intelligence',
    '/services/data-science',
    '/services/workflow-automation',
    '/services/crm-automation',
    '/services/business-process-automation',
    '/services/third-party-integrations',
    '/students',
    '/students/internships',
    '/students/foundational-career',
    '/students/skill-enhancement',
    '/industries/healthcare',
    '/industries/e-commerce',
    '/industries/education',
    '/industries/retail',
    '/industries/agency-consultancy',
    '/locations/jaipur',
    '/locations/noida',
    '/locations/gurugram',
    '/locations/alwar',
    '/locations/rewari',
    '/blog',
    '/case-studies',
    '/client-success-stories',
    '/help-center',
    '/technology-guides',
    '/faq',
    '/privacy-policy',
    '/terms-and-conditions',
    '/refund-and-cancellation',
    '/compliance',
  ];

  return routes
    .filter((route) => !hiddenRoutes.has(route))
    .map((route) => ({
      url: `${baseUrl}${route}`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: route === '' ? 1 : 0.8,
    }));
}
