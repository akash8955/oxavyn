import {
  SITE_URL,
  COMPANY_NAME,
  OG_IMAGE_PATH,
  buildServiceSchema,
  buildServiceBreadcrumbSchema,
} from '@/lib/seo';
import ServiceSeoAppendix from '@/components/ServiceSeoAppendix';

const PAGE_TITLE = "Mobile App Development Company | Android & iOS Apps | OXAVYN";
const PAGE_DESCRIPTION =
  "OXAVYN develops custom Android and iOS mobile applications with modern UI/UX, secure backend systems, API integrations and scalable app solutions.";

export const metadata = {
  title: {
    absolute: PAGE_TITLE,
  },
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: `${SITE_URL}/services/mobile-app-development`,
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: `${SITE_URL}/services/mobile-app-development`,
    siteName: COMPANY_NAME,
    images: [
      {
        url: OG_IMAGE_PATH,
        width: 1200,
        height: 630,
        alt: PAGE_TITLE,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [OG_IMAGE_PATH],
  },
};

import React from "react";
import Link from "next/link";
import DynamicMedia from "../../../components/DynamicMedia";
import "./MobileDev.css";

// Reusing global Navbar and Footer (they are already provided by layout.js, so we don't import them here to prevent duplicates)

import TechConstellationClient from "./TechConstellationClient";



export default function MobileAppDevelopmentPage() {
  const serviceSchema = buildServiceSchema({
    name: 'Mobile App Development Services',
    serviceType: 'Android, iOS & Cross-Platform Mobile App Development',
    description: PAGE_DESCRIPTION,
    path: '/services/mobile-app-development',
  });
  const breadcrumbSchema = buildServiceBreadcrumbSchema('Mobile App Development', '/services/mobile-app-development');

  return (
    <main className="mobile-dev-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      
      {/* SECTION 01: HERO */}
      <section className="hero-section">
        <div className="hero-content animate-fade-in">
          <span className="eyebrow">Mobile App Development</span>
          <h1 className="huge-heading">
            Apps That <span className="gradient-text">Move</span><br />
            <span className="gradient-text">Your Business Forward.</span>
          </h1>
          <p className="section-desc">
            From ambitious ideas to intelligent digital products, Oxavyn designs and develops high-performance mobile experiences built for scale.
          </p>
          <div className="hero-actions">
            <Link href="/contact" className="luxury-btn luxury-btn-secondary">Start Your Project</Link>
          </div>
          <div className="hero-platforms">
            iOS &bull; Android &bull; Cross-Platform
          </div>
        </div>
        
        <div className="hero-visuals">
          <div className="light-trail trail-1"></div>
          <div className="light-trail trail-2"></div>
          <div className="light-trail trail-3"></div>
          
          <div className="phone-comp">
            {/* Primary Phone */}
            <div className="phone phone-front">
              <div className="phone-screen">
                <div className="ui-element ui-header"></div>
                <div className="ui-card-row">
                  <div className="ui-element ui-card-sm"></div>
                  <div className="ui-element ui-card-sm"></div>
                </div>
                <div className="ui-element ui-card-lg"></div>
                <div className="ui-element ui-card-lg"></div>
              </div>
            </div>
            {/* Background Phone 1 */}
            <div className="phone phone-back-1">
              <div className="phone-screen">
                <div className="ui-element ui-header"></div>
                <div className="ui-element ui-card-lg"></div>
                <div className="ui-element ui-card-lg"></div>
              </div>
            </div>
            {/* Background Phone 2 */}
            <div className="phone phone-back-2">
              <div className="phone-screen">
                <div className="ui-element ui-header"></div>
                <div className="ui-card-row">
                  <div className="ui-element ui-card-sm"></div>
                  <div className="ui-element ui-card-sm"></div>
                </div>
                <div className="ui-element ui-card-lg"></div>
              </div>
            </div>
          </div>
        </div>

      </section>

      {/* SECTION 02: INTRODUCTION */}
      <section className="intro-section">
        <div className="intro-grid">
          <div className="intro-text-content">
            <span className="eyebrow">Built for the mobile-first world</span>
            <h2 className="huge-heading" style={{ fontSize: "clamp(3rem, 5vw, 4.5rem)", marginBottom: "1.5rem" }}>
              Your customers live<br/>on their phones.<br/>Your product should too.
            </h2>
            <p className="section-desc" style={{ fontSize: "1.25rem", color: "#6b7280" }}>
              Oxavyn transforms ideas into beautifully engineered mobile products that combine exceptional user experience, scalable architecture and intelligent technology.
            </p>
          </div>
          <div className="intro-abstract" style={{ position: "relative", zIndex: 10, display: "flex", justifyContent: "center" }}>
            <DynamicMedia 
              page="SERVICES" section="Mobile App Development" title="Built for Mobile" 
              alt="Custom business mobile application interface for Android and iOS users" 
              style={{ maxWidth: "100%", height: "auto", maxHeight: "550px", animation: "float 6s infinite ease-in-out" }} 
            />
          </div>
        </div>
      </section>

      {/* SECTION 03: OUR MOBILE EXPERTISE */}
      <section className="expertise-section">
        <div className="expertise-header">
          <h2 className="huge-heading">Everything Your App Needs.</h2>
          <p className="section-desc">
            From first concept to millions of users, Oxavyn handles the complete mobile product journey.
          </p>
        </div>
        
        <div className="expertise-grid">
          {[
            {
              title: "iOS Development",
              desc: "Elegant, high-performance experiences engineered for the Apple ecosystem.",
              icon: <path d="M12 20.94c1.5 0 2.75 1.06 4 1.06 3 0 6-8 6-12.22A4.91 4.91 0 0 0 17 5c-2.22 0-4 1.44-5 2-1-.56-2.78-2-5-2a4.9 4.9 0 0 0-5 4.78C2 14 5 22 8 22c1.25 0 2.5-1.06 4-1.06Z" />
            },
            {
              title: "Android Development",
              desc: "Powerful and scalable applications built for the world's largest mobile ecosystem.",
              icon: <path d="M17.5 19.5v-7M6.5 19.5v-7M12 8V5M2 12h20M7 8h10l-1.4-2.8M12 12v10" />
            },
            {
              title: "Cross-Platform",
              desc: "One powerful codebase. Consistent experiences across platforms.",
              icon: <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242M12 12v9" />
            },
            {
              title: "UI/UX Design",
              desc: "Interfaces designed around real users, business goals and effortless interactions.",
              icon: <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            },
            {
              title: "Backend & API",
              desc: "Secure, scalable infrastructure powering every interaction.",
              icon: <><rect x="2" y="2" width="20" height="8" rx="2" ry="2" /><rect x="2" y="14" width="20" height="8" rx="2" ry="2" /><line x1="6" y1="6" x2="6.01" y2="6" /><line x1="6" y1="18" x2="6.01" y2="18" /></>
            },
            {
              title: "App Maintenance",
              desc: "Continuous optimization, security, monitoring and product evolution.",
              icon: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            }
          ].map((card, idx) => (
            <div key={idx} className="expertise-card">
              <div className="exp-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  {card.icon}
                </svg>
              </div>
              <h3>{card.title}</h3>
              <p>{card.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 04: TECHNOLOGY */}
      <section className="tech-section">
        <div className="tech-header">
          <h2 className="huge-heading">Engineered With<br/>Modern Technology.</h2>
          <p className="section-desc" style={{ margin: "0 auto" }}>
            We choose technology around your product—not the other way around.
          </p>
        </div>
        
        <TechConstellationClient />
      </section>

      {/* SECTION 05: PRODUCT JOURNEY */}
      <section className="journey-section">
        <div className="journey-header" style={{ textAlign: "center" }}>
          <h2 className="huge-heading">From Idea to App Store.</h2>
        </div>
        
        <div className="horizontal-timeline-container">
          <div className="wave-bg">
            <svg viewBox="0 0 1200 120" preserveAspectRatio="none" style={{ width: "100%", height: "100px" }}>
              <path d="M0,60 C300,120 600,0 1200,60" fill="none" stroke="rgba(147, 51, 234, 0.4)" strokeWidth="4" strokeDasharray="10 10"></path>
            </svg>
          </div>
          
          <div className="horizontal-timeline-items">
            {[
              { 
                title: "DISCOVER", 
                desc: "Understand the business, users and opportunity.",
                icon: <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              },
              { 
                title: "DEFINE", 
                desc: "Shape requirements, features and technical direction.",
                icon: <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              },
              { 
                title: "DESIGN", 
                desc: "Transform ideas into intuitive and beautiful experiences.",
                icon: <path d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
              },
              { 
                title: "DEVELOP", 
                desc: "Build a secure, scalable and high-performance product.",
                icon: <path d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              },
              { 
                title: "TEST", 
                desc: "Validate performance, usability, security and reliability.",
                icon: <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              },
              { 
                title: "LAUNCH", 
                desc: "Deploy, monitor and continuously improve.",
                icon: <path d="M13 10V3L4 14h7v7l9-11h-7z" />
              }
            ].map((stage, idx) => (
              <div key={idx} className="h-timeline-item">
                <div className="h-timeline-icon">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    {stage.icon}
                  </svg>
                </div>
                <h3>{stage.title}</h3>
                <p>{stage.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 06: APP EXPERIENCE */}
      <section className="experience-section">
        <div className="exp-header">
          <h2 className="huge-heading">Designed to Be Remembered.</h2>
        </div>
        
        <div className="mockups-showcase">
          {/* Mockup 1 */}
          <div className="mockup-wrapper mockup-1">
            <DynamicMedia page="SERVICES" section="Mobile App Development" title="Design to Be Remembered 1" alt="Mobile app UI/UX dashboard and user journey screen" style={{ width: "100%", height: "100%", objectFit: "contain" }} />
          </div>
          
          {/* Mockup 2 */}
          <div className="mockup-wrapper mockup-2">
            <DynamicMedia page="SERVICES" section="Mobile App Development" title="Design to Be Remembered 2" alt="Cross-platform mobile commerce and booking app interface" style={{ width: "100%", height: "100%", objectFit: "contain" }} />
          </div>
          
          {/* Mockup 3 */}
          <div className="mockup-wrapper mockup-3">
            <DynamicMedia page="SERVICES" section="Mobile App Development" title="Design to Be Remembered 3" alt="Enterprise mobile app analytics and API-connected workflow screen" style={{ width: "100%", height: "100%", objectFit: "contain" }} />
          </div>
        </div>
      </section>

      {/* SECTION 07: AI + INTELLIGENT APPS */}
      <section className="ai-section">
        <div className="ai-header">
          <h2 className="huge-heading">Make Your App Intelligent.</h2>
          <p className="section-desc">
            Go beyond traditional mobile experiences with AI-powered products that understand, predict and automate.
          </p>
        </div>
        
        <div className="ai-visualization">
          <div className="neural-net"></div>
          <div className="ai-phone">
            <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", color: "rgba(255,255,255,0.8)" }}>
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
              </svg>
            </div>
          </div>
        </div>
        
        <div className="ai-features">
          {[
            "AI Assistants", "Personalized Experiences", "Predictive Intelligence", 
            "Voice Interfaces", "Computer Vision", "Workflow Automation"
          ].map((feature, idx) => (
            <div key={idx} className="ai-card">
              <h4>{feature}</h4>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 08: WHY OXAVYN */}
      <section className="why-section">
        <div className="why-header" style={{ textAlign: "center" }}>
          <h2 className="huge-heading" style={{ fontSize: "clamp(3rem, 5vw, 4.5rem)" }}>Why Businesses<br/>Choose Oxavyn.</h2>
        </div>
        
        <div className="why-grid">
          <div className="why-list">
            <div className="why-item">
              <h3>Business First</h3>
              <p>Technology should solve business problems, not create new ones.</p>
            </div>
            <div className="why-item">
              <h3>Built to Scale</h3>
              <p>Architecture designed for growth from the first release.</p>
            </div>
            <div className="why-item">
              <h3>Design Obsessed</h3>
              <p>Every interaction is considered, refined and intentional.</p>
            </div>
          </div>
          
          <div className="why-visual" style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
            <DynamicMedia 
              page="SERVICES" section="Mobile App Development" title="Why Businesses Choose" 
              alt="Why businesses choose OXAVYN as a mobile app development company" 
              style={{ maxWidth: "100%", height: "auto", maxHeight: "550px" }} 
            />
          </div>
        </div>
      </section>

      {/* SECTION 09: FINAL CTA */}
      <section className="cta-section">
        <div className="cta-orb"></div>
        <div className="cta-content" style={{ background: '#f8fafc', padding: '4rem 2rem', borderRadius: '24px', maxWidth: '800px', margin: '0 auto', color: '#111827', position: 'relative', zIndex: 2 }}>
          <h2 style={{ fontSize: 'clamp(2rem, 3vw, 2.5rem)', fontWeight: 700, marginBottom: '0.5rem' }}>Build Your Mobile Application</h2>
          <h2 style={{ fontSize: 'clamp(2rem, 3vw, 2.5rem)', fontWeight: 700, marginBottom: '1.5rem' }} className="gradient-text">With OXAVYN.</h2>
          <p className="section-desc" style={{ color: '#4b5563', margin: '0 auto 2rem auto' }}>
            Tell us what you're imagining. We'll help transform your idea into a product people love to use.
          </p>
          <div className="cta-actions">
            <Link href="/contact" className="luxury-btn luxury-btn-primary">Start a Conversation &rarr;</Link>
            <Link href="/services/ai-development" className="luxury-btn luxury-btn-secondary" style={{ color: '#111827', borderColor: '#d1d5db' }}>Explore AI Development</Link>
          </div>
        </div>
      </section>


      <ServiceSeoAppendix
        compact
        summaryLabel="Explore Mobile App Development Services, Process, FAQs & Related Solutions"
        eyebrow="MOBILE APP DEVELOPMENT CAPABILITIES"
        sections={[
          {
            heading: 'Professional Mobile App Development Services',
            paragraphs: [
              'We help businesses plan and develop customer-facing and internal mobile applications with intuitive interfaces, practical functionality, and reliable backend architecture.',
            ],
            bullets: [
              'Custom mobile application development',
              'Android app development',
              'iOS app development',
              'Cross-platform application development (Flutter & React Native)',
              'Business and enterprise mobile apps',
              'E-commerce mobile applications',
              'On-demand service applications',
              'Booking and appointment applications',
              'Customer and employee applications',
            ],
          },
          {
            heading: 'Android App Development & iOS App Development',
            paragraphs: [
              'Reach Android users with responsive navigation, backend connectivity, and relevant third-party integrations, or build for Apple iOS with consistent performance and usability.',
              'Each platform approach is planned around your target users, device expectations, and long-term roadmap.',
            ],
          },
          {
            heading: 'Cross-Platform Mobile App Development',
            paragraphs: [
              'Need an application for both Android and iOS? Cross-platform app development using Flutter or React Native lets businesses launch across platforms with a shared codebase while choosing native capabilities wherever features demand it.',
            ],
          },
          {
            heading: 'UI/UX Design & Backend API Integration',
            paragraphs: [
              'A strong mobile app requires both clear user journeys and rock-solid engineering underneath. We design intuitive interfaces paired with secure backend databases, authentication, admin dashboards, and third-party API integrations.',
            ],
          },
        ]}
        processHeading="Our Mobile App Development Process"
        processSteps={[
          'Requirement discovery and project planning',
          'Application structure and feature definition',
          'UI/UX design and interactive prototyping',
          'Frontend and backend mobile development',
          'API integration and database configuration',
          'Testing, quality checks, and device verification',
          'App Store & Google Play deployment preparation and launch support',
        ]}
        costHeading="How Much Does Mobile App Development Cost?"
        costParagraph="Mobile application development costs in India depend on application complexity, platform selection (Android, iOS, or cross-platform), feature scope, UI/UX design, backend architecture, third-party API integrations, and ongoing maintenance. Contact OXAVYN to share your application idea and receive a tailored project estimate."
        faqs={[
          {
            q: 'How much does it cost to develop a mobile app?',
            a: 'The cost depends on the features, target platforms, custom UI/UX design, backend architecture, and third-party integrations required.',
          },
          {
            q: 'Can you develop Android and iOS applications?',
            a: 'Yes. Development can be planned for Android, iOS, or cross-platform frameworks such as React Native and Flutter depending on your requirements.',
          },
          {
            q: 'Can you develop a custom business application?',
            a: 'Yes. Applications can be designed around specific internal business workflows, employee operations, and customer journeys.',
          },
          {
            q: 'Can you integrate APIs into a mobile app?',
            a: 'Yes. Suitable payment gateways, analytics, CRMs, and custom backend APIs can be integrated according to technical permissions and scope.',
          },
          {
            q: 'How long does mobile app development take?',
            a: 'Timelines depend on project scope, feature complexity, UI/UX design iterations, backend integrations, and quality testing requirements.',
          },
        ]}
        linksHeading="Explore Related OXAVYN Services"
        internalLinks={[
          { label: 'OXAVYN Homepage', href: '/' },
          { label: 'Custom Software Development', href: '/services/custom-software' },
          { label: 'Website & Web App Development', href: '/services/web-development' },
          { label: 'AI Development & Integration', href: '/services/ai-development' },
          { label: 'E-commerce Solutions', href: '/industries/e-commerce' },
          { label: 'Education Solutions', href: '/industries/education' },
          { label: 'Retail Solutions', href: '/industries/retail' },
          { label: 'Contact OXAVYN', href: '/contact' },
        ]}
      />
    </main>
  );
}
