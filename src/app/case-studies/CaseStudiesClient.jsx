import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import DynamicBackground from '@/components/DynamicBackground';
import ServiceSeoAppendix from '@/components/ServiceSeoAppendix';
import './CaseStudies.css';
export default function CaseStudiesClient({ caseStudies = [] }) {
  return (
    <div className="case-studies-page">
      <div className="case-studies-ambient-bg"></div>
      <h1 className="seo-sr-only">
        Software Development Case Studies and Digital Project Experiences
      </h1>

      {/* Banner Section */}
      <DynamicBackground page="CASE STUDIES" section="Case Studies Banner" title="Banner Image" className="parallax-banner vh-110" />

      <div className="cs-container">
        <div className="cs-list">
          {caseStudies.map((study, index) => (
            <article key={study.id} className="cs-row glass-panel animate-fade-in delay-1">
              <div className="cs-image-wrapper">
                <Image
                  src={study.image}
                  alt={study.title}
                  width={800}
                  height={500}
                  loading={index === 0 ? 'eager' : 'lazy'}
                  className="cs-image"
                />
              </div>
              <div className="cs-content">
                <div className="cs-meta">
                  <span className="cs-client">{study.client}</span>
                  <span className="cs-industry">{study.industry}</span>
                </div>
                <h2>{study.title}</h2>
                <p>{study.summary}</p>

                <div className="cs-metrics">
                  {study.metrics.map((metric, idx) => (
                    <div key={idx} className="cs-metric">
                      <span className="cs-metric-value">{metric.value}</span>
                      <span className="cs-metric-label">{metric.label}</span>
                    </div>
                  ))}
                </div>

                <Link href={`/case-studies/${study.id}`} className="btn-primary">View Full Case Study</Link>
              </div>
            </article>
          ))}
        </div>
      </div>

      <ServiceSeoAppendix
        compact
        summaryLabel="Explore Project Categories, Case Study Structure, FAQs & Related Links"
        eyebrow="OXAVYN CASE STUDIES & SOLUTIONS"
        sections={[
          {
            heading: 'Explore How Technology Can Solve Business Challenges',
            paragraphs: [
              'Every software engagement starts with a business challenge or digital product requirement that needs reliable design and engineering.',
              'OXAVYN Case Studies document approved project backgrounds, architecture choices, technical implementations, and verified project outcomes.',
            ],
          },
          {
            heading: 'Explore Our Project Categories',
            bullets: [
              'Custom Software Development — tailored internal platforms and management systems',
              'Website & Web Application Development — responsive sites, portals, and e-commerce platforms',
              'Mobile Application Development — user-focused iOS and Android digital products',
              'AI, Generative AI & Business Automation — workflow automation, CRM, and API integrations',
              'Data & Business Intelligence — reporting dashboards and data-driven tools',
            ],
          },
          {
            heading: 'What Each Published Case Study Covers',
            bullets: [
              'Project overview, business challenge, and clear project objectives',
              'Proposed solution architecture and actual technologies/frameworks used',
              'Major implementation phases and approved project visuals/outcomes',
            ],
          },
        ]}
        faqs={[
          {
            q: 'What is a software development case study?',
            a: 'A software development case study explains a project’s background, business challenge, objectives, engineering approach, technology stack, and documented outcomes.',
          },
          {
            q: 'What information does a case study contain?',
            a: 'Case studies cover approved project overviews, technical challenges, software design decisions, integrations, and verified results.',
          },
          {
            q: 'Can I see examples of OXAVYN projects?',
            a: 'Yes. Browse the published case studies above to explore projects approved for public presentation.',
          },
          {
            q: 'Do case studies include the technologies used?',
            a: 'Where approved for publication, each case study outlines frameworks, programming languages, databases, and external API integrations.',
          },
          {
            q: 'Can I discuss a similar project with OXAVYN?',
            a: 'Yes. Visit the Contact page to share your project goals and explore a suitable software approach.',
          },
          {
            q: 'Are project results guaranteed to repeat for every business?',
            a: 'No. Results depend on your business requirements, market environment, and implementation scope; case studies illustrate individual projects.',
          },
        ]}
        linksHeading="Explore Related OXAVYN Resources"
        internalLinks={[
          { label: 'Custom Software Services', href: '/services/custom-software' },
          { label: 'Web Development Services', href: '/services/web-development' },
          { label: 'Healthcare Industry', href: '/industries/healthcare' },
          { label: 'E-commerce Industry', href: '/industries/e-commerce' },
          { label: 'Technology Blog', href: '/blog' },
          { label: 'Client Success Stories', href: '/client-success-stories' },
          { label: 'Contact OXAVYN', href: '/contact' },
        ]}
      />
    </div>
  );
}
