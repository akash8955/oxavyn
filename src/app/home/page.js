import {
  SITE_URL,
  COMPANY_NAME,
  OG_IMAGE_PATH,
  DEFAULT_SEO_TITLE,
  DEFAULT_SEO_DESCRIPTION,
  SEO_KEYWORDS,
} from "../../lib/seo";

export const metadata = {
  title: {
    absolute: DEFAULT_SEO_TITLE,
  },
  description: DEFAULT_SEO_DESCRIPTION,
  keywords: SEO_KEYWORDS,
  alternates: {
    canonical: `${SITE_URL}/`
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
        alt: "OXAVYN Pvt. Ltd. - Custom Software & AI Integration Company",
      }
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

export default function HomePage() {
  return (
    <main>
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
    </main>
  );
}
