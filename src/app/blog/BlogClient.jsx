"use client";
import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import DynamicBackground from '@/components/DynamicBackground';
import DynamicMedia from '@/components/DynamicMedia';
import ServiceSeoAppendix from '@/components/ServiceSeoAppendix';
import './Blog.css';
export const filters = ['All', 'Technology', 'Design', 'Business', 'Innovation'];

export default function BlogClient({ blogs = [] }) {
  const [activeFilter, setActiveFilter] = useState('All');
  
  const filteredBlogs = activeFilter === 'All' ? blogs : blogs.filter(b => b.category === activeFilter);
  // Exclude the featured blog (first item) from the grid only if we are showing the 'All' filter
  const gridBlogs = activeFilter === 'All' ? filteredBlogs.slice(1) : filteredBlogs;

  return (
    <div className="blog-page">
      <div className="blog-ambient-bg"></div>
      <h1 className="seo-sr-only">
        Technology Insights, Development Guides and Practical Business Solutions
      </h1>
      
      {/* Banner Section */}
      <DynamicBackground page="BLOG" section="Blog Banner" title="Banner Image" className="parallax-banner vh-110" />

      {/* Filter Bar */}
      <div className="blog-filter-bar">
        {filters.map(filter => (
          <button 
            key={filter}
            className={`filter-btn ${activeFilter === filter ? 'active' : ''}`}
            onClick={() => setActiveFilter(filter)}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="blog-container">
        {/* Featured Blog */}
        {activeFilter === 'All' && blogs.length > 0 && (
          <section className="featured-blog glass-panel animate-fade-in delay-1">
            <div className="featured-image-wrapper">
              <Image 
                src={blogs[0].image} 
                alt={blogs[0].title} 
                width={800}
                height={500}
                style={{ width: '100%', height: 'auto', aspectRatio: '800/500', objectFit: 'cover' }}
                className="featured-image"
              />
            </div>
            <div className="featured-content">
              <span className="featured-badge">Featured</span>
              <h2>{blogs[0].title}</h2>
              <p>{blogs[0].desc}</p>
              <Link href={`/blog/${blogs[0].id}`} className="btn-primary">Read Article</Link>
            </div>
          </section>
        )}

        {/* Blog Grid */}
        <section className="blog-grid animate-fade-in delay-2">
          {gridBlogs.map(blog => (
            <article key={blog.id} className="blog-card glass-panel">
              <div className="blog-card-image-wrapper">
                <Image 
                  src={blog.image} 
                  alt={blog.title} 
                  width={400} 
                  height={240} 
                  loading="lazy"
                  className="blog-card-image"
                />
              </div>
              <div className="blog-card-content">
                <div className="blog-meta">
                  <span className="blog-category">{blog.category}</span>
                  <span className="blog-date">{blog.date}</span>
                </div>
                <h3>{blog.title}</h3>
                <p>{blog.desc}</p>
                <Link href={`/blog/${blog.id}`} className="read-more">
                  Read More 
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </Link>
              </div>
            </article>
          ))}
          {gridBlogs.length === 0 && (
            <p style={{ gridColumn: '1 / -1', textAlign: 'center', color: '#6b7280', padding: '2rem' }}>
              No articles found in this category.
            </p>
          )}
        </section>
      </div>

      <ServiceSeoAppendix
        compact
        summaryLabel="Explore Technology Topics, Editorial Standards, FAQs & Related Resources"
        eyebrow="OXAVYN TECHNOLOGY BLOG"
        sections={[
          {
            heading: 'Learn, Explore and Understand Modern Technology',
            paragraphs: [
              'Technology continues to change how businesses operate, interact with customers, and engineer software products.',
              'The OXAVYN Blog brings together practical development guides, technology comparisons, and operational insights across custom software, web and mobile apps, artificial intelligence, and business automation.',
            ],
          },
          {
            heading: 'Explore Our Technology Topics',
            bullets: [
              'Software Development — custom architecture, programming concepts, and engineering workflows',
              'Web & Mobile App Development — frontend, backend systems, Android, iOS, and responsive UX',
              'Artificial Intelligence & Generative AI — LLM integrations, machine learning, and automation',
              'Data Analytics & Business Intelligence — dashboards, KPI reporting, and decision workflows',
              'Business Automation & Technology Guides — CRM automation, APIs, cloud services, and tools',
            ],
          },
          {
            heading: 'Who Benefits & What to Expect',
            bullets: [
              'Helpful for business owners, startups planning software, developers, and students',
              'Clear practical explanations, development guides, real business use cases, and balanced comparisons',
            ],
          },
        ]}
        faqs={[
          {
            q: 'What topics are covered in the OXAVYN Blog?',
            a: 'Articles cover custom software development, websites, mobile applications, artificial intelligence, data analytics, third-party API integrations, and business automation.',
          },
          {
            q: 'Is the OXAVYN Blog useful for beginners?',
            a: 'Yes. Articles cover beginner-friendly technology foundations alongside deeper software architecture and integration guides.',
          },
          {
            q: 'Can business owners use the blog to understand technology?',
            a: 'Yes. Business-focused guides break down software choices, budgeting considerations, and selection criteria clearly.',
          },
          {
            q: 'Does OXAVYN publish programming guides?',
            a: 'Yes. Programming tutorials, API implementation discussions, and technical explainers are published alongside technology guides.',
          },
          {
            q: 'How frequently are new articles published?',
            a: 'Articles are published continuously around practical reader value, accurate engineering guidance, and evolving business needs.',
          },
        ]}
        linksHeading="Explore More OXAVYN Resources"
        internalLinks={[
          { label: 'Technology Guides', href: '/technology-guides' },
          { label: 'Web Development Services', href: '/services/web-development' },
          { label: 'Custom Software Services', href: '/services/custom-software' },
          { label: 'Student Program', href: '/students' },
          { label: 'Case Studies', href: '/case-studies' },
          { label: 'Frequently Asked Questions', href: '/faq' },
        ]}
      />
    </div>
  );
}
