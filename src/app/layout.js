import { Inter, Outfit } from "next/font/google";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./globals.css";
import { getGlobalMedia, getGlobalSettings } from '../lib/globalData';
import { MediaProvider } from '../components/MediaProvider';

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL('https://oxavyn.com'),
  title: {
    default: "Oxavyn | Web, App & AI Solutions Company",
    template: "%s | OXAVYN"
  },
  description: "Oxavyn builds modern websites, mobile applications, AI solutions and custom software that help businesses grow, automate operations and create better digital experiences.",
  keywords: ["web app and AI solutions company", "web development company", "app development company", "AI solutions company", "software development company", "digital solutions company"],
  openGraph: {
    title: "Oxavyn | Web, App & AI Solutions Company",
    description: "Oxavyn builds modern websites, mobile applications, AI solutions and custom software that help businesses grow, automate operations and create better digital experiences.",
    url: "https://oxavyn.com",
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
    title: "Oxavyn | Web, App & AI Solutions Company",
    description: "Oxavyn builds modern websites, mobile applications, AI solutions and custom software that help businesses grow, automate operations and create better digital experiences.",
    images: ["/images/oxavyn-digital-transformation.jpg"],
  },
  icons: {
    icon: [
      { url: '/images/favicon.png?v=2', type: 'image/png' },
      { url: '/favicon.ico?v=2', sizes: 'any' }
    ],
    shortcut: '/images/favicon.png?v=2',
    apple: '/images/favicon.png?v=2',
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

  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`}>
      <head>
        <link rel="icon" type="image/png" sizes="32x32" href="/images/favicon.png?v=2" />
        <link rel="icon" type="image/png" sizes="16x16" href="/images/favicon.png?v=2" />
        <link rel="apple-touch-icon" href="/images/favicon.png?v=2" />
        <link rel="shortcut icon" href="/images/favicon.png?v=2" />
      </head>
      <body>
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
