import React from 'react';
import FaqAccordion from '@/components/FaqAccordion';
import DynamicBackground from '@/components/DynamicBackground';
import ServiceSeoAppendix from '@/components/ServiceSeoAppendix';
import {
  SITE_URL,
  COMPANY_NAME,
  buildOrganizationSchema,
  buildFaqPageSchema,
  buildBreadcrumbSchema,
} from '@/lib/seo';
import { getGlobalSettings } from '@/lib/globalData';

const PAGE_TITLE = 'Frequently Asked Questions | Software & AI Solutions | OXAVYN';
const PAGE_DESCRIPTION =
  "Find answers to common questions about OXAVYN's custom software development, website design, mobile applications, AI solutions, integrations and project processes.";
const PAGE_PATH = '/faq';
const PAGE_IMAGE = '/images/seo/faq-software-ai-oxavyn.webp';

const faqSchemaQuestions = [
  {
    q: 'What does OXAVYN do?',
    a: 'OXAVYN focuses on digital and technology solutions, including custom software development, website development, web applications, mobile applications, AI solutions, data analytics, and business automation.',
  },
  {
    q: 'What types of businesses can work with OXAVYN?',
    a: 'Startups, small and medium-sized businesses, agencies, educational institutions, and established organisations can discuss their technology requirements with OXAVYN.',
  },
  {
    q: 'Does OXAVYN develop custom software?',
    a: 'Yes. OXAVYN offers custom software development based on business requirements, operational workflows, and project objectives.',
  },
  {
    q: 'Does OXAVYN develop business websites?',
    a: 'OXAVYN develops business websites with responsive layouts, modern user interfaces, relevant functionality, and SEO-friendly technical foundations.',
  },
  {
    q: 'Can OXAVYN build custom web applications?',
    a: 'Yes. Custom web applications can be planned around specific business workflows, user roles, dashboards, databases, and integrations.',
  },
  {
    q: 'Does OXAVYN provide mobile app development?',
    a: 'OXAVYN offers mobile application development solutions. Platform, technology, and functionality are determined according to project requirements.',
  },
  {
    q: 'Can OXAVYN develop an admin dashboard?',
    a: 'Yes. Custom admin panels can include content management, user management, reporting, database-connected features, and other project-specific functionality.',
  },
  {
    q: 'Does OXAVYN provide AI development services?',
    a: 'OXAVYN works on AI-powered applications, AI integrations, intelligent automation, and business-focused AI solutions.',
  },
  {
    q: 'Can AI be integrated into an existing website or application?',
    a: 'AI capabilities can be integrated into existing systems where technically suitable, depending on current architecture, data, and required functionality.',
  },
  {
    q: 'What is workflow automation?',
    a: 'Workflow automation uses software to manage repetitive tasks and connect business processes, reducing manual intervention.',
  },
  {
    q: 'Can OXAVYN integrate third-party APIs?',
    a: 'Yes. Third-party API integrations can connect applications with external services such as payment systems, CRM platforms, communication tools, and other software.',
  },
  {
    q: 'How does the software development process work?',
    a: 'A typical project process includes requirement analysis, planning, UI/UX design, development, testing, deployment, and agreed post-launch support.',
  },
  {
    q: 'How much does custom software development cost?',
    a: 'The cost depends on project complexity, features, design, integrations, technology requirements, and development scope. A project assessment is needed for an accurate estimate.',
  },
  {
    q: 'How long does it take to develop a website or application?',
    a: 'The timeline depends on the number of features, integrations, design requirements, and overall project complexity, confirmed after reviewing project requirements.',
  },
  {
    q: 'Can I request changes during development?',
    a: 'Changes can be discussed during the project; their impact on scope, cost, and delivery timelines depends on the nature of the change and the agreed terms.',
  },
  {
    q: 'How can I discuss my project with OXAVYN?',
    a: 'Visit the Contact page and share your requirements, project objectives, and preferred contact details.',
  },
];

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

export default async function FaqPage() {
  const { footerData } = await getGlobalSettings();
  const organizationSchema = buildOrganizationSchema(footerData);
  const faqSchema = buildFaqPageSchema(faqSchemaQuestions);
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'FAQ', path: PAGE_PATH },
  ]);

  return (
    <main style={{ minHeight: '100vh', background: '#f8fafc' }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Hero Section (Parallax Banner Image Only) */}
      <DynamicBackground page="FAQ" section="FAQ Banner" title="Banner Image" className="parallax-banner vh-90" />

      {/* Hero Text Content (Below Banner) */}
      <section style={{ padding: '4rem 2rem', background: '#f8fafc', textAlign: 'center' }}>
        <div className="banner-content animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', color: '#111827' }}>
          <span style={{ display: 'block', marginBottom: '1rem', color: '#a29bfe', fontWeight: '600', letterSpacing: '1px', textTransform: 'uppercase' }}>FAQ</span>
          <h1 style={{ fontSize: '3rem', fontWeight: 'bold', marginBottom: '1rem', color: '#111827' }}>
            Have questions? <br />
            <span style={{ color: '#60a5fa' }}>We have answers.</span>
          </h1>
          <p style={{ maxWidth: '700px', margin: '0 auto', lineHeight: '1.6', fontSize: '1.2rem', color: '#4b5563' }}>
            Explore our most common questions about our services, technology, development process, AI solutions, automation, pricing, and ongoing support.
          </p>
        </div>
      </section>
      <FaqAccordion />

      <ServiceSeoAppendix
        compact
        summaryLabel="Explore Additional Service, AI, Automation & Project Planning FAQs"
        eyebrow="FREQUENTLY ASKED QUESTIONS ABOUT OXAVYN"
        sections={[
          {
            heading: 'About OXAVYN & Website / Application Development',
            paragraphs: [
              'Find clear answers covering custom software development, business websites, web applications, mobile apps, admin dashboards, and API integrations.',
            ],
          },
          {
            heading: 'Need More Information?',
            paragraphs: [
              'If your project question is not covered in the expandable Q&As below, reach out via our Contact page to discuss software, website, AI, or integration requirements.',
            ],
          },
        ]}
        faqs={faqSchemaQuestions}
        linksHeading="Explore OXAVYN Services & Pages"
        internalLinks={[
          { label: 'About OXAVYN', href: '/about' },
          { label: 'Web Development', href: '/services/web-development' },
          { label: 'Mobile App Development', href: '/services/mobile-app-development' },
          { label: 'Custom Software', href: '/services/custom-software' },
          { label: 'AI Development', href: '/services/ai-development' },
          { label: 'Workflow Automation', href: '/services/workflow-automation' },
          { label: 'Third-Party Integrations', href: '/services/third-party-integrations' },
          { label: 'Contact OXAVYN', href: '/contact' },
        ]}
      />
    </main>
  );
}
