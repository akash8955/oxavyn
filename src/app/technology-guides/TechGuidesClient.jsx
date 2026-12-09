"use client";
import React from 'react';
import DynamicBackground from '@/components/DynamicBackground';
import ResponsiveMedia from '@/components/cloudinary/ResponsiveMedia';
import ServiceSeoAppendix from '@/components/ServiceSeoAppendix';
import './TechGuides.css';

import Link from 'next/link';

export default function TechGuidesClient({ techGuides = [] }) {
  return (
    <div className="tech-guides-page">
      <div className="tech-ambient-bg"></div>
      <h1 className="seo-sr-only">Technology Guides for Smarter Digital Development</h1>

      {/* Banner Section */}
      <DynamicBackground page="TECHNOLOGY GUIDE" section="Technology Guide Banner" title="Banner Image" className="parallax-banner vh-110" />

      <div className="tech-main-container">
        {/* Guides Grid */}
        <div className="guides-grid animate-fade-in delay-1">
          {techGuides.map(guide => (
            <div key={guide.id} className="guide-card glass-panel">
              <div className="guide-image-wrapper">
                <ResponsiveMedia src={guide.image} alt={guide.title} className="guide-cover-image" variant="card" />
                <span className="guide-category-badge">{guide.category}</span>
              </div>
              
              <div className="guide-content">
                <h2 className="guide-title">{guide.title}</h2>
                <p className="guide-desc">{guide.description}</p>
                
                <div className="guide-meta">
                  <div className="guide-author">
                    <div className="author-avatar">{guide.author.charAt(0)}</div>
                    <span className="author-name">{guide.author}</span>
                  </div>
                  <span className="guide-read-time">{guide.readTime}</span>
                </div>
                
                <Link href={`/technology-guides/${guide.id}`} className="read-guide-link">
                  Read Full Guide
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <section className="tech-cta-section animate-fade-in delay-2">
          <div className="tech-cta-content glass-panel">
            <h2>Need a Custom Technical Solution?</h2>
            <p>Our engineers are ready to architect the impossible. Let's discuss your next enterprise deployment.</p>
            <div className="tech-cta-buttons">
              <Link href="/contact" className="btn-primary">Talk to an Expert</Link>
              <Link href="/services/custom-software" className="btn-secondary">Explore Services</Link>
            </div>
          </div>
        </section>
      </div>

      <ServiceSeoAppendix
        compact
        summaryLabel="Explore Technology Topics, Editorial Notes, FAQs & Related Services"
        eyebrow="OXAVYN TECHNOLOGY GUIDES"
        sections={[
          {
            heading: 'Explore Technology Topics',
            bullets: [
              'Software Development — custom architecture, frontend, backend systems, databases, and APIs',
              'Website & Web Application Development — responsive UX, performance, security, and SEO foundations',
              'Mobile Application Development — Android, iOS, and cross-platform app development workflows',
              'Artificial Intelligence & Generative AI — LLM applications, chatbots, prompt engineering, and RAG',
              'Machine Learning & Data Science — predictive analytics, data preparation, and statistical modelling',
              'Cloud Computing, API Integrations & Business Automation — infrastructure, webhooks, and CRM workflows',
            ],
          },
          {
            heading: 'Why Read OXAVYN Technology Guides?',
            bullets: [
              'Practical explanations of modern engineering concepts in accessible language',
              'Business-focused comparisons to evaluate software architecture and integrations',
              'Useful learning references for founders, developers, students, and decision-makers',
              'Content focused on clear guidance across custom software, AI, and automation workflows',
            ],
          },
        ]}
        faqs={[
          {
            q: 'What are technology guides?',
            a: 'Technology guides are educational resources explaining software development, web and mobile architectures, digital tools, cloud infrastructure, and practical engineering approaches.',
          },
          {
            q: 'Who can benefit from OXAVYN technology guides?',
            a: 'Business owners, startup founders, students, developers, and teams evaluating modern digital solutions can benefit from these guides.',
          },
          {
            q: 'Does OXAVYN publish software development tutorials?',
            a: 'Yes. Published guides cover practical topics including websites, mobile applications, databases, API integrations, and core software practices.',
          },
          {
            q: 'Where can I learn about AI and automation?',
            a: 'Explore our dedicated AI Development, Generative AI, Machine Learning, and Workflow Automation service sections linked below alongside related guides.',
          },
          {
            q: 'How often are technology guides updated?',
            a: 'Guides are reviewed and updated as tools, APIs, and recommended engineering practices evolve, with accurate publication details shown on published articles.',
          },
        ]}
        linksHeading="Explore Related OXAVYN Engineering Services"
        internalLinks={[
          { label: 'Web Development', href: '/services/web-development' },
          { label: 'Mobile App Development', href: '/services/mobile-app-development' },
          { label: 'AI Development', href: '/services/ai-development' },
          { label: 'Generative AI', href: '/services/generative-ai' },
          { label: 'Machine Learning', href: '/services/machine-learning' },
          { label: 'Data Analytics', href: '/services/data-analytics' },
          { label: 'Business Intelligence', href: '/services/business-intelligence' },
          { label: 'Workflow Automation', href: '/services/workflow-automation' },
          { label: 'Third-Party Integrations', href: '/services/third-party-integrations' },
          { label: 'Discuss a Project', href: '/contact' },
        ]}
      />
    </div>
  );
}
