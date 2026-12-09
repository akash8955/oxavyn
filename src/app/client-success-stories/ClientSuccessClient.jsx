"use client";
import Link from 'next/link';
import React, { useState } from 'react';
import DynamicBackground from '@/components/DynamicBackground';
import ServiceSeoAppendix from '@/components/ServiceSeoAppendix';
import './ClientSuccess.css';

export default function ClientSuccessClient({ stories = [] }) {
  const [formData, setFormData] = useState({ clientName: '', industry: '', title: '', metrics: '', contactName: '', email: '', description: '' });
  const [submitStatus, setSubmitStatus] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitStatus('Submitting...');
    try {
      const payload = {
        ...formData,
        logo: formData.clientName.substring(0, 2).toUpperCase(),
        metrics: formData.metrics.split(',').map(s => s.trim()).filter(Boolean)
      };
      const res = await fetch('/api/client-stories', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        setSubmitStatus("Our team will verify your authenticity and if you are a genuine person your story will show within 24 hours. Thanks for submitting your story.");
        setFormData({ clientName: '', industry: '', title: '', metrics: '', contactName: '', email: '', description: '' });
        setTimeout(() => setSubmitStatus(''), 8000);
      } else {
        setSubmitStatus("Error submitting story. Please try again.");
      }
    } catch (err) {
      setSubmitStatus("Error submitting story. Please try again.");
    }
  };

  return (
    <div className="client-success-page">
      <div className="cs-ambient-bg"></div>
      <h1 className="seo-sr-only">
        Client Success Stories – Real Experiences, Digital Solutions and Business Progress
      </h1>

      {/* Banner Section */}
      <DynamicBackground page="CLIENT SUCCESS STORIES" section="Client Success Stories Banner" title="Banner Image" className="parallax-banner vh-110" />

      <div className="cs-main-container">
        {/* Stories Grid */}
        <div className="stories-grid animate-fade-in delay-1">
          {stories.map(story => (
            <div key={story.id} className="story-card glass-panel">
              <div className="story-header">
                <div className="story-logo">{story.logo}</div>
                <div className="story-company-info">
                  <h3>{story.clientName}</h3>
                  <span className="industry-badge">{story.industry}</span>
                </div>
              </div>
              <h2 className="story-title">{story.title}</h2>
              <p className="story-desc">{story.description}</p>
              <div className="story-metrics">
                {story.metrics.map((metric, idx) => (
                  <div key={idx} className="metric-pill">
                    {metric}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Submit Story Form */}
        <div className="submit-story-section animate-fade-in delay-2">
          <div className="submit-story-card glass-panel">
            <div className="submit-story-content">
              <h2>Add Your Story</h2>
              <p>Are you a proud partner of Oxavyn? Share how our collaboration transformed your business and get featured alongside industry leaders.</p>
            </div>
            <form onSubmit={handleSubmit} className="luxury-story-form">
              <div className="form-group">
                <input type="text" name="clientName" placeholder="Company Name" value={formData.clientName} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <input type="text" name="industry" placeholder="Industry (e.g., Finance, Healthcare)" value={formData.industry} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <input type="text" name="title" placeholder="Story Title (e.g., Revolutionizing Operations)" value={formData.title} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <input type="text" name="metrics" placeholder="Key Metrics (comma separated, e.g., 45% Faster, $12M Revenue)" value={formData.metrics} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <input type="text" name="contactName" placeholder="Your Full Name & Designation" value={formData.contactName} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <input type="email" name="email" placeholder="Corporate Email Address" value={formData.email} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <textarea name="description" placeholder="Tell us about the impact of our partnership..." rows="5" value={formData.description} onChange={handleChange} required></textarea>
              </div>
              <button type="submit" className="btn-primary" disabled={submitStatus === 'Submitting...'}>Submit Story</button>
              {submitStatus && <p style={{ marginTop: '1rem', color: '#10b981', fontWeight: '500' }}>{submitStatus}</p>}
            </form>
          </div>
        </div>

        {/* CTA Section */}
        <section className="cs-cta-section animate-fade-in delay-3">
          <div className="cta-content glass-panel">
            <h2>Ready to Write Your Success Story?</h2>
            <p>Partner with Oxavyn and elevate your enterprise to new heights. Our elite advisors are ready to architect your next digital transformation.</p>
            <div className="cta-buttons">
              <Link href="/contact" className="btn-primary">Schedule a Consultation</Link>
              <Link href="/services/custom-software" className="btn-secondary">Explore Our Services</Link>
            </div>
          </div>
        </section>
      </div>

      <ServiceSeoAppendix
        compact
        summaryLabel="Explore Client Stories Overview, Collaboration Process, FAQs & Links"
        eyebrow="CLIENT SUCCESS STORIES"
        sections={[
          {
            heading: 'Building Better Digital Experiences Through Collaboration',
            paragraphs: [
              'Every technology engagement starts by aligning around a client’s business requirements, operational goals, and user expectations.',
              'Explore approved client stories highlighting custom software, e-commerce websites, mobile applications, CRM systems, and AI automation projects.',
            ],
          },
          {
            heading: 'Discover Client Project Areas & Outcomes',
            bullets: [
              'Custom Software & Business Management Solutions tailored around team workflows',
              'Website, E-commerce & Mobile Application Development projects',
              'AI Integration, Workflow Automation & Third-Party API Connections',
              'Only genuine client-approved testimonials and documented outcomes are published',
            ],
          },
        ]}
        processHeading="Our Approach to Client Collaboration"
        processSteps={[
          'Understand your business goals and user needs',
          'Identify operational requirements and technical challenges',
          'Plan system architecture, milestones, and project scope',
          'Design intuitive digital interfaces and workflows',
          'Develop, integrate, and test the software solution cleanly',
          'Deliver agreed project milestones reliably',
          'Discuss ongoing improvements as requirements evolve',
        ]}
        faqs={[
          {
            q: 'What are client success stories?',
            a: 'Client success stories highlight real customer experiences, business requirements, software solutions built, and approved outcomes from working together.',
          },
          {
            q: 'Are client testimonials included on this page?',
            a: 'Yes—only genuine client stories and testimonials approved by customers for public display are shown.',
          },
          {
            q: 'What is the difference between a case study and a client success story?',
            a: 'A case study focuses deeply on technical architecture and implementation details, while a client success story focuses on collaboration, requirements, and client perspective.',
          },
          {
            q: 'Can I see examples of websites and applications developed by OXAVYN?',
            a: 'Browse approved client stories here as well as our published Case Studies to review featured project work.',
          },
          {
            q: 'Can my business share a similar project requirement with OXAVYN?',
            a: 'Yes. Visit the Contact page to discuss your software, website, mobile app, or automation project.',
          },
          {
            q: 'Can OXAVYN publish my company’s project story?',
            a: 'Yes, project details and client stories are reviewed and published strictly with client consent.',
          },
        ]}
        linksHeading="Explore Related OXAVYN Pages"
        internalLinks={[
          { label: 'Case Studies', href: '/case-studies' },
          { label: 'Custom Software Services', href: '/services/custom-software' },
          { label: 'Web Development Services', href: '/services/web-development' },
          { label: 'About OXAVYN', href: '/about' },
          { label: 'Contact OXAVYN', href: '/contact' },
        ]}
      />
    </div>
  );
}
