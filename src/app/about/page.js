export const metadata = {
  title: {
    absolute: "About OXAVYN Pvt. Ltd. | Custom Software & AI Integration Company",
  },
  description: "OXAVYN Pvt. Ltd. (OXAVYN Private Limited) is a custom software development and AI integration company specializing in professional website development, mobile apps, SaaS platforms, CRM/ERP solutions, and business automation.",
  keywords: [
    "About OXAVYN Pvt. Ltd.",
    "OXAVYN Pvt. Ltd.",
    "OXAVYN Private Limited",
    "Custom software development company",
    "AI development company",
    "Web development company",
  ],
  alternates: {
    canonical: "https://oxavyn.com/about"
  },
  openGraph: {
    title: "About OXAVYN Pvt. Ltd. | Custom Software & AI Integration Company",
    description: "OXAVYN Pvt. Ltd. is a custom software and AI integration company offering professional website development, web and mobile applications, AI solutions, SaaS development, and third-party API integrations.",
    url: "https://oxavyn.com/about",
    siteName: "OXAVYN Pvt. Ltd.",
    images: [
      {
        url: "/images/logo.png",
        width: 1200,
        height: 630,
        alt: "OXAVYN Pvt. Ltd.",
      }
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "About OXAVYN Pvt. Ltd. | Custom Software & AI Integration Company",
    description: "OXAVYN Pvt. Ltd. is a custom software and AI integration company offering professional website development, web and mobile applications, AI solutions, SaaS development, and third-party API integrations.",
    images: ["/images/logo.png"],
  },
};

import AboutEditorial from "../../components/AboutEditorial";


export default function About() {
  return (
    <main>
      <AboutEditorial />
    </main>
  );
}
