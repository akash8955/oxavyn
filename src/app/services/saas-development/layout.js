import { notFound } from 'next/navigation';
import { getGlobalSettings } from '@/lib/globalData';

export const metadata = {
  title: "SaaS Development Company in Jaipur | OXAVYN",
  description: "Build scalable SaaS products with OXAVYN, including product architecture, web applications, subscription systems, integrations and cloud-ready platforms.",
  keywords: ["SaaS development company"],
  alternates: {
    canonical: "https://oxavyn.com/services/saas-development"
  },
  openGraph: {
    title: "SaaS Development Company in Jaipur | OXAVYN",
    description: "Build scalable SaaS products with OXAVYN, including product architecture, web applications, subscription systems, integrations and cloud-ready platforms.",
    url: "https://oxavyn.com/services/saas-development",
    siteName: "Oxavyn",
    images: [
      {
        url: "/images/oxavyn-digital-transformation.jpg",
        width: 1200,
        height: 630,
      }
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SaaS Development Company in Jaipur | OXAVYN",
    description: "Build scalable SaaS products with OXAVYN, including product architecture, web applications, subscription systems, integrations and cloud-ready platforms.",
    images: ["/images/oxavyn-digital-transformation.jpg"],
  },
};
export default async function Layout({ children }) {
  const { showSaasDevelopment } = await getGlobalSettings();
  if (!showSaasDevelopment) {
    notFound();
  }
  return children;
}
