import React from 'react';
import { Inter, Outfit } from "next/font/google";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import NavigationLoader from "../components/NavigationLoader";
import "./globals.css";
import { getGlobalMedia, getGlobalSettings } from '../lib/globalData';
import { MediaProvider } from '../components/MediaProvider';
import {
  SITE_URL,
  COMPANY_NAME,
  OG_IMAGE_PATH,
  DEFAULT_SEO_TITLE,
  DEFAULT_SEO_DESCRIPTION,
  SEO_KEYWORDS,
  buildOrganizationSchema,
  buildWebsiteSchema,
} from '../lib/seo';

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_SEO_TITLE,
    template: "%s | OXAVYN Pvt. Ltd."
  },
  description: DEFAULT_SEO_DESCRIPTION,
  keywords: SEO_KEYWORDS,
  openGraph: {
    title: DEFAULT_SEO_TITLE,
    description: DEFAULT_SEO_DESCRIPTION,
    url: SITE_URL,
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
  icons: {
    icon: [
      { url: '/icon-48x48.png', sizes: '48x48', type: 'image/png' },
      { url: '/icon-96x96.png', sizes: '96x96', type: 'image/png' },
      { url: '/icon-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/favicon.ico', sizes: '48x48', type: 'image/x-icon' }
    ],
    shortcut: '/favicon.ico',
    apple: [
      { url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }
    ],
  },
};

export const revalidate = 600;

export default async function RootLayout({ children }) {
  const [
    allMedia,
    {
      showStudentSections,
      showSocialIcons,
      showSaasDevelopment,
      showBusinessProcessAutomation,
      showFoodBeverage,
      showHelpCenter,
      footerData,
    },
  ] = await Promise.all([
    getGlobalMedia(),
    getGlobalSettings(),
  ]);

  const pageVisibility = {
    showSaasDevelopment,
    showBusinessProcessAutomation,
    showFoodBeverage,
    showHelpCenter,
  };

  const organizationSchema = buildOrganizationSchema(footerData);
  const websiteSchema = buildWebsiteSchema();

  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`}>
      <head>
        <meta name="msvalidate.01" content="8A323D4B5E86B553BC0156B7089F0430" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
      </head>
      <body>
        <NavigationLoader />
        <MediaProvider initialMedia={allMedia}>
          <Navbar
            initialShowStudentSections={showStudentSections}
            initialPageVisibility={pageVisibility}
          />
          {children}
          <Footer
            initialShowStudentSections={showStudentSections}
            initialShowSocialIcons={showSocialIcons}
            initialPageVisibility={pageVisibility}
            initialFooterData={footerData}
          />
        </MediaProvider>
      </body>
    </html>
  );
}
