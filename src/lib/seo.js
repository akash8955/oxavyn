export const SITE_URL = 'https://oxavyn.com';
export const COMPANY_NAME = 'OXAVYN';
export const COMPANY_OFFICIAL_NAME = 'OXAVYN Software Company';
export const OG_IMAGE_PATH = '/images/logo.png';

export const DEFAULT_SEO_TITLE = 'OXAVYN Software Company | Custom Software, Website & AI Development';
export const DEFAULT_SEO_DESCRIPTION =
  'OXAVYN Software Company builds custom business software, professional websites, web and mobile applications, AI-powered solutions and third-party integrations to help businesses grow.';

export function buildOrganizationSchema(footerData) {
  const socials = footerData?.socials || {};
  const reachUs = footerData?.reachUs || {};

  const sameAs = [socials.instagram, socials.linkedin, socials.whatsapp].filter(
    (url) => typeof url === 'string' && url.startsWith('http')
  );

  const rawPhone = typeof socials.phone === 'string' ? socials.phone.replace(/^tel:/i, '').trim() : '';

  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: COMPANY_NAME,
    alternateName: ['OXAVYN Software Company', 'Oxavyn', 'Oxavyn Software'],
    url: `${SITE_URL}/`,
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_URL}/icon-512x512.png`,
      width: 512,
      height: 512,
    },
    image: `${SITE_URL}${OG_IMAGE_PATH}`,
    description: DEFAULT_SEO_DESCRIPTION,
    email: reachUs.supportEmail || 'support@oxavyn.com',
    ...(sameAs.length > 0 ? { sameAs } : {}),
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'customer support',
        email: reachUs.supportEmail || 'support@oxavyn.com',
        ...(rawPhone ? { telephone: rawPhone } : {}),
      },
      {
        '@type': 'ContactPoint',
        contactType: 'human resources',
        email: reachUs.hrEmail || 'hr@oxavyn.com',
      },
    ],
  };
}

export function buildWebsiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: COMPANY_NAME,
    alternateName: ['OXAVYN Software Company', 'Oxavyn'],
    url: `${SITE_URL}/`,
  };
}

export function buildAboutPageSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: 'About OXAVYN | Custom Software & Technology Development',
    description:
      'Discover OXAVYN, a technology development company building custom software, business websites, web and mobile applications, AI solutions and integrations.',
    url: `${SITE_URL}/about`,
    mainEntity: {
      '@type': 'Organization',
      name: COMPANY_NAME,
      url: `${SITE_URL}/`,
    },
  };
}

export function buildContactPageSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: 'Contact OXAVYN | Software, Website & App Development Enquiries',
    description:
      'Contact OXAVYN to discuss custom software development, website design, web applications, mobile app development, AI solutions and business integrations.',
    url: `${SITE_URL}/contact`,
    mainEntity: {
      '@type': 'Organization',
      name: COMPANY_NAME,
      url: `${SITE_URL}/`,
    },
  };
}

export function buildCareersCollectionSchema(jobs = []) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Careers at OXAVYN | Software Development Jobs & Internships',
    description:
      'Explore career opportunities and technology internships at OXAVYN. Learn, build projects and develop practical skills in software, web, app and AI technologies.',
    url: `${SITE_URL}/careers`,
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: jobs.map((job, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        url: `${SITE_URL}/careers/${job._id}`,
        name: job.title,
      })),
    },
  };
}

export function buildJobPostingSchemas(jobs = []) {
  return jobs.map((job) => ({
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    title: job.title,
    description: job.detailedDescription || job.description || `${job.title} at OXAVYN`,
    datePosted: job.createdAt ? new Date(job.createdAt).toISOString().split('T')[0] : undefined,
    employmentType: job.type || 'Full-time',
    hiringOrganization: {
      '@type': 'Organization',
      name: COMPANY_NAME,
      sameAs: `${SITE_URL}/`,
    },
    ...(job.location
      ? {
          jobLocation: {
            '@type': 'Place',
            address: {
              '@type': 'PostalAddress',
              addressLocality: job.location,
            },
          },
        }
      : {}),
    url: `${SITE_URL}/careers/${job._id}`,
  }));
}

export function buildWebDevServiceSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Website & Web Application Development',
    serviceType: 'Website & Web Application Development',
    description:
      'OXAVYN develops responsive business websites, custom web applications and e-commerce platforms with modern design, scalable technology and SEO-friendly foundations.',
    url: `${SITE_URL}/services/web-development`,
    provider: {
      '@type': 'Organization',
      name: COMPANY_NAME,
      url: `${SITE_URL}/`,
    },
  };
}

export function buildWebDevBreadcrumbSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${SITE_URL}/`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Services',
        item: `${SITE_URL}/services/web-development`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'Web Development',
        item: `${SITE_URL}/services/web-development`,
      },
    ],
  };
}

export function buildServiceSchema({ name, serviceType, description, path }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    serviceType: serviceType || name,
    description,
    url: `${SITE_URL}${path}`,
    provider: {
      '@type': 'Organization',
      name: COMPANY_NAME,
      url: `${SITE_URL}/`,
    },
  };
}

export function buildServiceBreadcrumbSchema(serviceName, path) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${SITE_URL}/`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Services',
        item: `${SITE_URL}${path}`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: serviceName,
        item: `${SITE_URL}${path}`,
      },
    ],
  };
}

export function buildIndustryBreadcrumbSchema(industryName, path) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${SITE_URL}/`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Industries',
        item: `${SITE_URL}${path}`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: industryName,
        item: `${SITE_URL}${path}`,
      },
    ],
  };
}

export function buildLocationBreadcrumbSchema(cityName, path) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${SITE_URL}/`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Locations',
        item: `${SITE_URL}${path}`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: cityName,
        item: `${SITE_URL}${path}`,
      },
    ],
  };
}

export function buildBreadcrumbSchema(items = []) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((entry, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: entry.name,
      item: entry.path.startsWith('http') ? entry.path : `${SITE_URL}${entry.path}`,
    })),
  };
}

export function buildCollectionPageSchema({ name, description, path, items = [] }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name,
    description,
    url: `${SITE_URL}${path}`,
    isPartOf: {
      '@type': 'WebSite',
      name: COMPANY_NAME,
      url: `${SITE_URL}/`,
    },
    ...(items.length > 0
      ? {
          mainEntity: {
            '@type': 'ItemList',
            itemListElement: items.map((item, idx) => ({
              '@type': 'ListItem',
              position: idx + 1,
              name: item.name,
              url: item.url.startsWith('http') ? item.url : `${SITE_URL}${item.url}`,
            })),
          },
        }
      : {}),
  };
}

export function buildStudentCourseSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: 'OXAVYN Technology Training & Real-World Project Program',
    description:
      'A six-month practical technology program featuring four months of focused training in a selected technology followed by two months of real-world project experience.',
    url: `${SITE_URL}/students`,
    provider: {
      '@type': 'Organization',
      name: COMPANY_NAME,
      sameAs: `${SITE_URL}/`,
    },
    hasCourseInstance: {
      '@type': 'CourseInstance',
      courseMode: 'blended',
      courseWorkload: 'P6M',
    },
  };
}

export function buildWebPageSchema({ name, description, path }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name,
    description,
    url: `${SITE_URL}${path}`,
    isPartOf: {
      '@type': 'WebSite',
      name: COMPANY_NAME,
      url: `${SITE_URL}/`,
    },
    publisher: {
      '@type': 'Organization',
      name: COMPANY_NAME,
      url: `${SITE_URL}/`,
    },
  };
}

export function buildFaqPageSchema(faqs = []) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
  };
}

