export const SITE_URL = 'https://oxavyn.com';
export const COMPANY_NAME = 'OXAVYN Pvt. Ltd.';
export const COMPANY_LEGAL_NAME = 'OXAVYN Private Limited';
export const OG_IMAGE_PATH = '/images/logo.png';

export const DEFAULT_SEO_TITLE = 'OXAVYN Pvt. Ltd. | Custom Software & AI Integration Company';
export const DEFAULT_SEO_DESCRIPTION =
  'OXAVYN Pvt. Ltd. is a custom software and AI integration company offering professional website development, web and mobile applications, AI solutions, SaaS development, and third-party API integrations.';

export const SHORT_PROFILE_DESCRIPTION =
  'OXAVYN Pvt. Ltd. is a technology and custom software development company specializing in professional website development, web applications, mobile apps, AI integration, Generative AI, SaaS solutions, CRM, ERP, business automation, and third-party API integrations. We help businesses build scalable digital solutions and accelerate their digital transformation.';

export const SEO_KEYWORDS = [
  'OXAVYN Pvt. Ltd.',
  'OXAVYN Private Limited',
  'OXAVYN',
  'Custom software development company',
  'AI development company',
  'Web development company',
  'Software development company',
  'AI automation company',
  'Custom software solutions',
  'Professional website development',
  'AI integration services',
  'Third-party API integration',
  'Mobile app development',
  'SaaS development',
  'CRM and ERP development',
];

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
    legalName: COMPANY_LEGAL_NAME,
    alternateName: ['OXAVYN', 'Oxavyn', COMPANY_NAME, COMPANY_LEGAL_NAME],
    url: SITE_URL,
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_URL}/icon-512x512.png`,
      width: 512,
      height: 512,
    },
    image: `${SITE_URL}${OG_IMAGE_PATH}`,
    description: SHORT_PROFILE_DESCRIPTION,
    email: reachUs.supportEmail || 'support@oxavyn.com',
    ...(sameAs.length > 0 ? { sameAs } : {}),
    address: {
      '@type': 'PostalAddress',
      streetAddress: '416, Phase III, Udyog Vihar, Sector 20',
      addressLocality: 'Gurugram',
      addressRegion: 'Haryana',
      postalCode: '122008',
      addressCountry: 'IN',
    },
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
    alternateName: ['OXAVYN', 'Oxavyn', COMPANY_LEGAL_NAME],
    url: `${SITE_URL}/`,
  };
}
