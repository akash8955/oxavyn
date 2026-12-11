import { notFound } from 'next/navigation';
import { getGlobalSettings } from '@/lib/globalData';

export const metadata = {
  title: "SaaS Product Development | SaaS Development Company",
  description: "Build scalable SaaS platforms with OXAVYN Software Company, including multi-tenant product architecture, web applications, subscription billing, API integrations, and cloud-ready systems.",
  keywords: ["SaaS development", "SaaS Product Development", "SaaS development company", "OXAVYN Software Company"],
  alternates: {
    canonical: "https://oxavyn.com/services/saas-development"
  },
  openGraph: {
    title: "SaaS Product Development | OXAVYN Software Company",
    description: "Build scalable SaaS platforms with OXAVYN Software Company, including multi-tenant product architecture, web applications, subscription billing, API integrations, and cloud-ready systems.",
    url: "https://oxavyn.com/services/saas-development",
    siteName: "OXAVYN",
    images: [
      {
        url: "/images/logo.png",
        width: 1200,
        height: 630,
      }
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SaaS Product Development | OXAVYN Software Company",
    description: "Build scalable SaaS platforms with OXAVYN Software Company, including multi-tenant product architecture, web applications, subscription billing, API integrations, and cloud-ready systems.",
    images: ["/images/logo.png"],
  },
};
export default async function Layout({ children }) {
  const { showSaasDevelopment } = await getGlobalSettings();
  if (!showSaasDevelopment) {
    notFound();
  }
  return children;
}
