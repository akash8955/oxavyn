import React from 'react';
import Link from 'next/link';
import {
  SITE_URL,
  COMPANY_NAME,
  buildOrganizationSchema,
  buildServiceSchema,
  buildLocationBreadcrumbSchema,
} from '@/lib/seo';
import { getGlobalSettings } from '@/lib/globalData';
import { getLocationPageData } from '@/data/locationPagesData';
import ServiceSeoAppendix from '@/components/ServiceSeoAppendix';

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const data = getLocationPageData(resolvedParams.city);
  const pageUrl = `${SITE_URL}/locations/${data.slug}`;

  return {
    title: {
      absolute: data.seoTitle,
    },
    description: data.metaDescription,
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      title: data.seoTitle,
      description: data.metaDescription,
      url: pageUrl,
      siteName: COMPANY_NAME,
      images: [
        {
          url: data.ogImage,
          width: 1200,
          height: 630,
          alt: data.imageAlt,
        },
      ],
      locale: 'en_US',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: data.seoTitle,
      description: data.metaDescription,
      images: [data.ogImage],
    },
  };
}

export function generateStaticParams() {
  return [
    { city: 'jaipur' },
    { city: 'noida' },
    { city: 'gurugram' },
    { city: 'alwar' },
    { city: 'rewari' },
  ];
}

export default async function LocationPage({ params }) {
  const resolvedParams = await params;
  const data = getLocationPageData(resolvedParams.city);
  const pagePath = `/locations/${data.slug}`;

  const { footerData } = await getGlobalSettings();
  const organizationSchema = buildOrganizationSchema(footerData);
  const serviceSchema = buildServiceSchema({
    name: data.serviceName,
    serviceType: data.serviceType,
    description: data.metaDescription,
    path: pagePath,
  });
  const breadcrumbSchema = buildLocationBreadcrumbSchema(data.city, pagePath);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <main className="location-page" style={{ paddingTop: '110px', background: '#ffffff', color: '#0f172a' }}>
        <section style={{ padding: '4rem 5% 3.5rem', maxWidth: '1180px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', maxWidth: '920px', margin: '0 auto' }}>
            <span
              style={{
                display: 'inline-block',
                fontSize: '0.78rem',
                fontWeight: 700,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: '#ea580c',
                background: '#fff7ed',
                border: '1px solid #fed7aa',
                borderRadius: '999px',
                padding: '0.45rem 1.05rem',
                marginBottom: '1.25rem',
              }}
            >
              {data.eyebrow}
            </span>

            <h1
              style={{
                fontSize: 'clamp(2.1rem, 4.2vw, 3.35rem)',
                fontWeight: 800,
                lineHeight: 1.15,
                marginBottom: '1.35rem',
                color: '#0f172a',
              }}
            >
              {data.h1}
            </h1>

            <p
              style={{
                fontSize: '1.15rem',
                color: '#475569',
                lineHeight: 1.75,
                margin: '0 auto 2rem',
              }}
            >
              {data.heroLead}
            </p>

            <div
              style={{
                display: 'flex',
                gap: '1rem',
                justifyContent: 'center',
                flexWrap: 'wrap',
                marginBottom: '3rem',
              }}
            >
              <Link
                href="/contact"
                style={{
                  background: '#0f172a',
                  color: '#ffffff',
                  padding: '0.9rem 1.85rem',
                  borderRadius: '999px',
                  fontWeight: 600,
                  textDecoration: 'none',
                }}
              >
                Discuss Your Project With OXAVYN &rarr;
              </Link>
              <Link
                href="/services/custom-software"
                style={{
                  background: '#ffffff',
                  color: '#0f172a',
                  border: '1px solid #cbd5e1',
                  padding: '0.9rem 1.85rem',
                  borderRadius: '999px',
                  fontWeight: 600,
                  textDecoration: 'none',
                }}
              >
                Explore Custom Software
              </Link>
            </div>
          </div>

          <div
            style={{
              maxWidth: '960px',
              margin: '0 auto',
              borderRadius: '20px',
              overflow: 'hidden',
              border: '1px solid #e2e8f0',
              boxShadow: '0 20px 50px rgba(15, 23, 42, 0.08)',
            }}
          >
            <img
              src={data.ogImage}
              alt={data.imageAlt}
              width={1200}
              height={630}
              style={{ width: '100%', height: 'auto', display: 'block' }}
            />
          </div>
        </section>

        <section
          style={{
            padding: '4.5rem 5%',
            textAlign: 'center',
            background: '#0f172a',
            color: '#ffffff',
          }}
        >
          <div style={{ maxWidth: '760px', margin: '0 auto' }}>
            <h2 style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', fontWeight: 700, marginBottom: '1rem' }}>
              {data.ctaHeading}
            </h2>
            <p style={{ fontSize: '1.1rem', color: '#cbd5e1', lineHeight: 1.7, marginBottom: '2rem' }}>
              {data.ctaBody}
            </p>
            <Link
              href="/contact"
              style={{
                display: 'inline-block',
                background: '#ea580c',
                color: '#ffffff',
                padding: '0.95rem 2rem',
                borderRadius: '999px',
                fontWeight: 700,
                textDecoration: 'none',
              }}
            >
              Contact OXAVYN &rarr;
            </Link>
          </div>
        </section>

        <ServiceSeoAppendix
          compact
          summaryLabel={`Explore ${data.city} Software Services, FAQs & Related Solutions`}
          eyebrow={data.appendixEyebrow}
          sections={data.sections}
          processHeading={data.processHeading}
          processSteps={data.processSteps}
          faqs={data.faqs}
          linksHeading={data.linksHeading}
          internalLinks={data.internalLinks}
        />
      </main>
    </>
  );
}
