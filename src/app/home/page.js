import {
  SITE_URL,
  COMPANY_NAME,
  OG_IMAGE_PATH,
  DEFAULT_SEO_TITLE,
  DEFAULT_SEO_DESCRIPTION,
  buildOrganizationSchema,
  buildWebsiteSchema,
} from "../../lib/seo";
import { getGlobalSettings } from "../../lib/globalData";
import HeroSlider from "../../components/HeroSlider";
import LogoMarquee from "../../components/LogoMarquee";
import TrustedPartner from "../../components/TrustedPartner";
import ServiceSolutions from "../../components/ServiceSolutions";
import AIPoweredInnovations from "../../components/AIPoweredInnovations";
import SeamlessIntegrations from "../../components/SeamlessIntegrations";
import EngineeredForDevelopers from "../../components/EngineeredForDevelopers";
import TechStackMarquee from "../../components/TechStackMarquee";
import CoreStrengths from "../../components/CoreStrengths";
import BusinessBenefits from "../../components/BusinessBenefits";
import ConnectedEcosystems from "../../components/ConnectedEcosystems";
import TechnologySolutions from "../../components/TechnologySolutions";
import ServiceSeoAppendix from "../../components/ServiceSeoAppendix";

export const metadata = {
  title: {
    absolute: DEFAULT_SEO_TITLE,
  },
  description: DEFAULT_SEO_DESCRIPTION,
  keywords: [
    "OXAVYN",
    "OXAVYN Software Company",
    "custom software development company",
    "website development company",
    "web development company",
    "mobile app development company",
    "AI integration services",
  ],
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  openGraph: {
    title: DEFAULT_SEO_TITLE,
    description: DEFAULT_SEO_DESCRIPTION,
    url: `${SITE_URL}/`,
    siteName: COMPANY_NAME,
    images: [
      {
        url: OG_IMAGE_PATH,
        width: 1200,
        height: 630,
        alt: "OXAVYN Software Company - Custom Software, Website & AI Development",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_SEO_TITLE,
    description: DEFAULT_SEO_DESCRIPTION,
    images: [OG_IMAGE_PATH],
  },
};

export default async function HomePage() {
  const { footerData } = await getGlobalSettings();
  const organizationSchema = buildOrganizationSchema(footerData);
  const websiteSchema = buildWebsiteSchema();

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <HeroSlider />
      <LogoMarquee />
      <TrustedPartner />
      <ServiceSolutions />
      <AIPoweredInnovations />
      <SeamlessIntegrations />
      <EngineeredForDevelopers />
      <TechStackMarquee />
      <CoreStrengths />
      <BusinessBenefits />
      <ConnectedEcosystems />
      <TechnologySolutions />
      <ServiceSeoAppendix
        compact
        summaryLabel="Explore OXAVYN Services, Industry Solutions & Comparison Guides"
        eyebrow="OXAVYN CAPABILITIES & SOLUTIONS"
        sections={[
          {
            heading: 'Custom Software Development for Your Business',
            paragraphs: [
              'Every business has different goals, challenges, and workflows. That is why we focus on creating custom business software, CRM, ERP, and SaaS platforms aligned with your exact operational requirements.',
            ],
          },
          {
            heading: 'Website, App, AI & Integration Services',
            bullets: [
              'Professional Website Development — responsive corporate sites and e-commerce platforms',
              'Web and Mobile Application Development — scalable SaaS, web portals, Android and iOS apps',
              'AI Development and Integration — practical AI assistants and automated workflows',
              'Third-Party API Integrations — connect CRM, ERP, payment gateways, and external apps',
            ],
          },
          {
            heading: 'Looking for a Reliable Technology Development Partner?',
            paragraphs: [
              'Compare development partners based on engineering approach, relevant domain experience, clear communication, and long-term maintainability across healthcare, e-commerce, education, retail, and agencies.',
            ],
          },
        ]}
        linksHeading="Explore OXAVYN Services, Industries & Guides"
        internalLinks={[
          { label: 'About OXAVYN', href: '/about' },
          { label: 'Web Development', href: '/services/web-development' },
          { label: 'Mobile App Development', href: '/services/mobile-app-development' },
          { label: 'Custom Software', href: '/services/custom-software' },
          { label: 'AI Development', href: '/services/ai-development' },
          { label: 'Third-Party Integrations', href: '/services/third-party-integrations' },
          { label: 'Healthcare Industry', href: '/industries/healthcare' },
          { label: 'E-commerce Industry', href: '/industries/e-commerce' },
          { label: 'Software Selection Guides', href: '/blog' },
          { label: 'Contact OXAVYN', href: '/contact' },
        ]}
      />
    </main>
  );
}
