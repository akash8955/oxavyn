"use client";
import React, { useState, useEffect } from 'react';
import DynamicMedia from './DynamicMedia';
import DynamicBackground from './DynamicBackground';
import ServiceSeoAppendix from './ServiceSeoAppendix';
import './ContactNew.css';

const DEFAULT_MAP_SETTINGS = {
  title: 'HQ & STUDIO',
  subtitle: 'Oxavyn Gurugram',
  src: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3506.0123456!2d77.085!3d28.502!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d195c8c5c5c5%3A0x1234567890abcdef!2sUdyog%20Vihar%20Phase%203%2C%20Gurugram!5e0!3m2!1sen!2sin!4v1611234567890!5m2!1sen!2sin',
  mapLink: 'https://www.google.com/maps?q=416+Phase+III+Udyog+Vihar+Sector+20+Gurugram+Haryana+122008'
};

const WHY_CONTACT_ITEMS = [
  {
    title: 'Quick Response',
    description: 'We value your time and respond promptly.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="26" height="26">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
    ),
  },
  {
    title: 'Expert Consultation',
    description: 'Get the right guidance from our technology experts.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="26" height="26">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    title: 'Trusted Partner',
    description: 'A reliable technology partner for long-term growth.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="26" height="26">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
  {
    title: 'Customized Solutions',
    description: 'Solutions tailored to your business needs.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="26" height="26">
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
      </svg>
    ),
  },
];

export default function ContactNew({
  initialShowMap = true,
  initialMapSettings = DEFAULT_MAP_SETTINGS,
}) {
  const [submitStatus, setSubmitStatus] = useState('');
  const [formData, setFormData] = useState({ firstName: '', lastName: '', email: '', company: '', message: '' });
  const [showMap, setShowMap] = useState(initialShowMap);
  const [mapSettings, setMapSettings] = useState(initialMapSettings || DEFAULT_MAP_SETTINGS);

  useEffect(() => {
    setShowMap(initialShowMap);
  }, [initialShowMap]);

  useEffect(() => {
    if (initialMapSettings) setMapSettings(initialMapSettings);
  }, [initialMapSettings]);

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const res = await fetch('/api/settings');
        if (res.ok) {
          const data = await res.json();
          if (data.settings) {
            data.settings.forEach((setting) => {
              if (setting.key === 'showContactMap' && setting.value !== undefined) {
                setShowMap(setting.value !== false);
              }
              if (setting.key === 'contact_map_location' && setting.value) {
                setMapSettings(setting.value);
              }
            });
          }
        }
      } catch (err) {
        console.error("Failed to fetch map settings", err);
      }
    };
    fetchSettings();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitStatus('Submitting...');
    try {
      const res = await fetch('/api/contact-queries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (res.ok) {
        setSubmitStatus("Thanks for submitting. Our team will contact you soon.");
        setFormData({ firstName: '', lastName: '', email: '', company: '', message: '' });
        setTimeout(() => setSubmitStatus(''), 8000);
      } else {
        setSubmitStatus("Error submitting form. Please try again.");
      }
    } catch (err) {
      setSubmitStatus("Error submitting form. Please try again.");
    }
  };

  const handleMapClick = (e) => {
    const link = mapSettings.mapLink || 'https://www.google.com/maps?q=416+Phase+III+Udyog+Vihar+Sector+20+Gurugram+Haryana+122008';
    if (link) {
      window.open(link, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className="contact-new-wrapper">

      {/* Hero Section (Parallax Banner Image Only) */}
      <DynamicBackground page="CONTACT" section="Contact Banner" title="Banner Image" className="parallax-banner vh-90" />

      {/* Hero Text Content (Below Banner) */}
      <section style={{ padding: '4rem 2rem', background: '#f8fafc', textAlign: 'center' }}>
        <div className="banner-content animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', color: '#111827' }}>
          <span style={{ display: 'block', marginBottom: '1rem', color: '#a29bfe', fontWeight: '600', letterSpacing: '1px', textTransform: 'uppercase' }}>Contact us</span>
          <h1 style={{ fontSize: '3rem', fontWeight: 'bold', marginBottom: '1rem', color: '#111827' }}>Have any queries? We're all ears!</h1>
          <p style={{ fontSize: '1.2rem', color: '#4b5563' }}>Our team is trained, equipped & ready to guide you from scratch to success.</p>
        </div>
      </section>

      {/* Embedded Map Section */}
      {showMap && (
        <section
          className="map-layout-section"
          onClick={handleMapClick}
          role="link"
          tabIndex={0}
          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') handleMapClick(e); }}
          aria-label="Open location in Google Maps"
        >
          <div className="map-layout-overlay">
            <h2>{mapSettings.title}</h2>
            <h3>{mapSettings.subtitle}</h3>
            <span className="map-open-pill">
              <span>View on Google Maps</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                <polyline points="15 3 21 3 21 9"></polyline>
                <line x1="10" y1="14" x2="21" y2="3"></line>
              </svg>
            </span>
          </div>
          <div className="map-iframe-container">
            <iframe
              src={mapSettings.src}
              allowFullScreen=""
              loading="lazy"
              title="Google Maps Location"
            ></iframe>
          </div>
          <a
            href={mapSettings.mapLink || 'https://www.google.com/maps?q=416+Phase+III+Udyog+Vihar+Sector+20+Gurugram+Haryana+122008'}
            target="_blank"
            rel="noopener noreferrer"
            className="map-click-layer"
            aria-label="Open location in Google Maps"
            onClick={(e) => e.stopPropagation()}
          ></a>
        </section>
      )}

      {/* Designer Query Form Section */}
      <section id="query-form" className="query-form-section">
        <div className="query-form-bg-ribbons" aria-hidden="true">
          <svg viewBox="0 0 1440 900" preserveAspectRatio="none" className="query-ribbon-svg">
            <defs>
              <linearGradient id="queryRibbonGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="rgba(162, 155, 254, 0.45)" />
                <stop offset="50%" stopColor="rgba(108, 92, 231, 0.25)" />
                <stop offset="100%" stopColor="rgba(162, 155, 254, 0.05)" />
              </linearGradient>
              <linearGradient id="queryRibbonStroke" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(108, 92, 231, 0.5)" />
                <stop offset="50%" stopColor="rgba(162, 155, 254, 0.8)" />
                <stop offset="100%" stopColor="rgba(99, 102, 241, 0.25)" />
              </linearGradient>
            </defs>
            <path
              d="M-40,160 C180,140 240,10 380,-20 L-40,-20 Z"
              fill="url(#queryRibbonGrad1)"
            />
            <path
              d="M-40,160 C180,140 240,10 380,-20"
              fill="none"
              stroke="url(#queryRibbonStroke)"
              strokeWidth="2"
            />
            <path
              d="M1480,260 C1240,360 1180,620 960,920 L1480,920 Z"
              fill="url(#queryRibbonGrad1)"
            />
            <path
              d="M1480,260 C1240,360 1180,620 960,920"
              fill="none"
              stroke="url(#queryRibbonStroke)"
              strokeWidth="2"
            />
          </svg>
        </div>

        <div className="query-form-container">
          <div className="designer-form-card">
            <div className="designer-form-badge" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" width="24" height="24">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                <line x1="8" y1="9" x2="16" y2="9" />
                <line x1="8" y1="13" x2="13" y2="13" />
              </svg>
            </div>

            <div className="designer-form-header">
              <h2>
                Drop us a <span className="query-accent">Query</span>
              </h2>
              <p>Experience seamless communication. We&apos;ll handle the rest.</p>
            </div>

            <form className="designer-contact-form" onSubmit={handleSubmit}>
              <div className="designer-form-row">
                <div className="designer-input-pill">
                  <span className="designer-input-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                  </span>
                  <input
                    type="text"
                    id="firstName"
                    aria-label="First Name"
                    placeholder="First Name"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="designer-input-pill">
                  <span className="designer-input-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                  </span>
                  <input
                    type="text"
                    id="lastName"
                    aria-label="Last Name"
                    placeholder="Last Name"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="designer-input-pill">
                <span className="designer-input-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </span>
                <input
                  type="email"
                  id="email"
                  aria-label="Email Address"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="designer-input-pill">
                <span className="designer-input-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
                    <rect x="4" y="2" width="16" height="20" rx="2" ry="2" />
                    <path d="M9 22v-4h6v4" />
                    <path d="M8 6h.01" />
                    <path d="M16 6h.01" />
                    <path d="M12 6h.01" />
                    <path d="M12 10h.01" />
                    <path d="M12 14h.01" />
                    <path d="M16 10h.01" />
                    <path d="M16 14h.01" />
                    <path d="M8 10h.01" />
                    <path d="M8 14h.01" />
                  </svg>
                </span>
                <input
                  type="text"
                  id="company"
                  aria-label="Company"
                  placeholder="Company"
                  value={formData.company}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="designer-textarea-box">
                <span className="designer-textarea-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                    <line x1="8" y1="9" x2="16" y2="9" />
                    <line x1="8" y1="13" x2="13" y2="13" />
                  </svg>
                </span>
                <textarea
                  id="message"
                  aria-label="How can we help you achieve greatness?"
                  placeholder="How can we help you achieve greatness?"
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>

              <div className="designer-submit-row">
                <button type="submit" className="designer-submit-btn" disabled={submitStatus === 'Submitting...'}>
                  <span>{submitStatus === 'Submitting...' ? 'Sending...' : 'Send Message'}</span>
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </button>
              </div>

              {submitStatus && (
                <p className={`designer-submit-status ${submitStatus.startsWith('Error') ? 'error' : ''}`}>
                  {submitStatus}
                </p>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* Support Banner Section */}
      <section className="support-banner-section">
        <div className="support-banner-container">
          <div className="support-banner-content">
            <div className="support-image-container">
              <DynamicMedia page="CONTACT" section="Support Banner" title="Image" alt="Customer Care" fallbackSrc="/contact/woman_on_phone.png" />
              <div className="floating-avatar">
                <DynamicMedia page="CONTACT" section="Support Banner" title="Agent Image" alt="Agent" fallbackSrc="/contact/woman_on_phone.png" />
              </div>
            </div>
            <div className="support-text-container">
              <h2>Oxavyn customer care is always here</h2>
              <p>Go to the Oxavyn customer care self-help page for instant answers to frequently asked questions.</p>
              <button className="ask-now-btn" onClick={() => document.getElementById('query-form').scrollIntoView({ behavior: 'smooth' })}>Ask Now</button>
            </div>
          </div>
        </div>
      </section>

      {/* Why Contact Oxavyn Section (100vh Website Theme) */}
      <section className="why-contact-section">
        <div className="why-contact-bg-wave" aria-hidden="true">
          <svg viewBox="0 0 1440 900" preserveAspectRatio="none" className="why-contact-wave-svg">
            <defs>
              <linearGradient id="whyContactSoftSweep" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="rgba(162, 155, 254, 0.16)" />
                <stop offset="100%" stopColor="rgba(108, 92, 231, 0.06)" />
              </linearGradient>
              <linearGradient id="whyContactBottomBack" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(162, 155, 254, 0.35)" />
                <stop offset="50%" stopColor="rgba(108, 92, 231, 0.25)" />
                <stop offset="100%" stopColor="rgba(129, 140, 248, 0.45)" />
              </linearGradient>
              <linearGradient id="whyContactBottomFront" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#6c5ce7" />
                <stop offset="55%" stopColor="#6366f1" />
                <stop offset="100%" stopColor="#a29bfe" />
              </linearGradient>
            </defs>
            <path
              d="M920,0 C740,210 690,460 360,720 L1440,900 L1440,0 Z"
              fill="url(#whyContactSoftSweep)"
            />
            <path
              d="M0,740 C260,690 520,860 880,810 C1120,775 1290,690 1440,730 L1440,900 L0,900 Z"
              fill="url(#whyContactBottomBack)"
            />
            <path
              d="M0,785 C240,730 480,875 780,890 L0,900 Z"
              fill="url(#whyContactBottomFront)"
            />
          </svg>
        </div>

        <div className="why-contact-container">
          <div className="why-contact-left">
            <div className="why-contact-brand">
              <span className="why-contact-ring" aria-hidden="true"></span>
              <span className="why-contact-brand-name">Oxavyn</span>
            </div>

            <h2 className="why-contact-heading">
              Why Contact <br />
              <span className="why-contact-accent">Oxavyn?</span>
            </h2>

            <div className="why-contact-divider" aria-hidden="true"></div>

            <p className="why-contact-subtitle">
              Get the right technology guidance, solution, and support for your business from a trusted partner.
            </p>
          </div>

          <div className="why-contact-cards">
            {WHY_CONTACT_ITEMS.map((item) => (
              <div key={item.title} className="why-contact-card">
                <div className="why-contact-card-icon" aria-hidden="true">
                  {item.icon}
                </div>
                <div className="why-contact-card-body">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>



      {/* Embedded specific CTA Section */}
      <section className="growth-cta-section">
        <div className="growth-cta-container">
          <div className="growth-cta-content">
            <div className="cta-shape-left"></div>
            <div className="cta-text-wrapper">
              <h2>Ready to begin your growth journey?</h2>
              <p>Start without a platform fee. No hidden charges.</p>
              <button className="signup-btn" onClick={() => document.getElementById('query-form').scrollIntoView({ behavior: 'smooth' })}>Send Query</button>
            </div>
            <div className="cta-shape-right"></div>
          </div>
        </div>
      </section>

      <ServiceSeoAppendix
        compact
        summaryLabel="Explore Services & Project Consultation Areas"
        eyebrow="HOW WE CAN HELP"
        sections={[
          {
            heading: 'Start a Conversation With OXAVYN',
            paragraphs: [
              'Share your project requirements—whether you need a professional business website, custom software development, a web or mobile app, AI integration consultation, or third-party API integrations.',
            ],
          },
          {
            heading: 'Enquiry Areas Supported',
            bullets: [
              'Custom Software, CRM, ERP & SaaS Development',
              'Website Design & E-commerce Platforms',
              'Android & iOS Mobile Application Development',
              'AI Integration & Workflow Automation Solutions',
            ],
          },
        ]}
        linksHeading="Explore OXAVYN Services Before Reaching Out"
        internalLinks={[
          { label: 'Web Development', href: '/services/web-development' },
          { label: 'Mobile App Development', href: '/services/mobile-app-development' },
          { label: 'Custom Software', href: '/services/custom-software' },
          { label: 'AI Development', href: '/services/ai-development' },
          { label: 'CRM Automation', href: '/services/crm-automation' },
          { label: 'Third-Party Integrations', href: '/services/third-party-integrations' },
        ]}
      />

    </div>
  );
}
