import connectToDatabase from '@/lib/db';
import JobPosting from '@/models/JobPosting';
import {
  SITE_URL,
  COMPANY_NAME,
  OG_IMAGE_PATH,
  buildCareersCollectionSchema,
  buildJobPostingSchemas,
} from '@/lib/seo';
import CareerHero from '@/components/CareerHero';
import WhyJoin from '@/components/WhyJoin';
import PerksRecreation from '@/components/PerksRecreation';
import CultureCode from '@/components/CultureCode';
import JobOpenings from '@/components/JobOpenings';
import ServiceSeoAppendix from '@/components/ServiceSeoAppendix';

const PAGE_TITLE = "Careers at OXAVYN | Software Development Jobs & Internships";
const PAGE_DESCRIPTION =
  "Explore career opportunities and technology internships at OXAVYN. Learn, build projects and develop practical skills in software, web, app and AI technologies.";

export const metadata = {
  title: {
    absolute: PAGE_TITLE,
  },
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: `${SITE_URL}/careers`,
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: `${SITE_URL}/careers`,
    siteName: COMPANY_NAME,
    images: [
      {
        url: OG_IMAGE_PATH,
        width: 1200,
        height: 630,
        alt: PAGE_TITLE,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [OG_IMAGE_PATH],
  },
};

export const revalidate = 600;

async function getActiveJobs() {
  try {
    await connectToDatabase();
    const docs = await JobPosting.find({}).sort({ createdAt: -1 }).lean();
    return docs.map((d) => ({ ...d, _id: d._id.toString() }));
  } catch (err) {
    console.error('Failed to fetch jobs for Careers structured data:', err);
    return [];
  }
}

export default async function Careers() {
  const activeJobs = await getActiveJobs();
  const collectionSchema = buildCareersCollectionSchema(activeJobs);
  const jobPostingSchemas = buildJobPostingSchemas(activeJobs);

  return (
    <main className="career-page-wrapper">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />
      {jobPostingSchemas.map((schema, i) => (
        <script
          key={activeJobs[i]?._id || i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <CareerHero />
      <WhyJoin />
      <PerksRecreation />
      <CultureCode />
      <JobOpenings />
      <ServiceSeoAppendix
        compact
        summaryLabel="Explore Technology Tracks, Internship Programs & Career Links"
        eyebrow="CAREERS & LEARNING AT OXAVYN"
        sections={[
          {
            heading: 'Software Development Jobs & Practical Learning Tracks',
            paragraphs: [
              'At OXAVYN, curious students, freshers, and engineers gain practical project exposure across web development, full stack engineering, mobile apps, Python, AI, machine learning, and data analytics.',
            ],
          },
          {
            heading: 'Available Tracks & Application Details',
            bullets: [
              'Full Stack & Website Development',
              'Mobile Application Engineering (Android & iOS)',
              'AI, Machine Learning & Data Analytics Foundations',
              'Only currently active roles and internship programs are listed in openings above',
            ],
          },
        ]}
        linksHeading="Explore Student & Career Programs"
        internalLinks={[
          { label: 'Student Internships', href: '/students/internships' },
          { label: 'Foundational Career Track', href: '/students/foundational-career' },
          { label: 'Skill Enhancement', href: '/students/skill-enhancement' },
          { label: 'Student Reviews', href: '/student-reviews' },
          { label: 'Contact OXAVYN', href: '/contact' },
        ]}
      />
    </main>
  );
}
