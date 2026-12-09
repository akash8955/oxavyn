export const metadata = {
  title: "Professional Website Development | Web Development Company",
  description: "OXAVYN Pvt. Ltd. provides professional website development and custom web applications designed around scalability, security, and long-term business growth.",
  keywords: [
    "Professional website development",
    "Web development company",
    "web development company in Jaipur",
    "custom web application development",
    "OXAVYN Pvt. Ltd."
  ],
  alternates: {
    canonical: "https://oxavyn.com/services/web-development"
  },
  openGraph: {
    title: "Professional Website Development | OXAVYN Pvt. Ltd.",
    description: "OXAVYN Pvt. Ltd. provides professional website development and custom web applications designed around scalability, security, and long-term business growth.",
    url: "https://oxavyn.com/services/web-development",
    siteName: "OXAVYN Pvt. Ltd.",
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
    title: "Professional Website Development | OXAVYN Pvt. Ltd.",
    description: "OXAVYN Pvt. Ltd. provides professional website development and custom web applications designed around scalability, security, and long-term business growth.",
    images: ["/images/logo.png"],
  },
};

export default function Layout({ children }) {
  return children;
}
