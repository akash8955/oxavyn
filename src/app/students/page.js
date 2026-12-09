import { redirect } from 'next/navigation';
import {
  SITE_URL,
  COMPANY_NAME,
  buildOrganizationSchema,
  buildStudentCourseSchema,
  buildBreadcrumbSchema,
} from '@/lib/seo';
import { getShowStudentSections, getGlobalSettings } from '@/lib/globalData';
import ServiceSeoAppendix from '@/components/ServiceSeoAppendix';
import './StudentBanner.css';

const PAGE_TITLE = 'Technology Training & Real-World Project Program for Students | OXAVYN';
const PAGE_DESCRIPTION =
  "Explore OXAVYN's student program: 4 months of technology-focused training followed by 2 months of real-world project experience and practical learning.";
const PAGE_PATH = '/students';
const PAGE_IMAGE = '/images/seo/students-technology-program-oxavyn.webp';

export const metadata = {
  title: {
    absolute: PAGE_TITLE,
  },
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: `${SITE_URL}${PAGE_PATH}`,
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: `${SITE_URL}${PAGE_PATH}`,
    siteName: COMPANY_NAME,
    images: [
      {
        url: PAGE_IMAGE,
        width: 1200,
        height: 630,
        alt: PAGE_TITLE,
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [PAGE_IMAGE],
  },
};

export const revalidate = 600;

export default async function StudentsPage() {
  const showStudentSections = await getShowStudentSections();

  // When toggle is ON, student dropdown feature is enabled and banner page is hidden
  if (showStudentSections) {
    redirect('/students/internships');
  }

  const { footerData } = await getGlobalSettings();
  const organizationSchema = buildOrganizationSchema(footerData);
  const courseSchema = buildStudentCourseSchema();
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Students', path: PAGE_PATH },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courseSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <main className="student-banner-page" id="student-banner-page">
        <h1 className="student-banner-sr-only">
          Learn Technology. Build Skills. Gain Real-World Project Experience.
        </h1>
        <div
          className="student-banner-bg"
          id="student-banner-bg"
          role="img"
          aria-label="Oxavyn Students - Something big is coming soon. Learn, Grow, Get Mentored, Be Future Ready."
        />
      </main>

      <ServiceSeoAppendix
        compact
        summaryLabel="Explore Student Training Program, 6-Month Journey, FAQs & Related Links"
        eyebrow="OXAVYN STUDENT PROGRAM"
        sections={[
          {
            heading: 'Move Beyond Theory With Practical Technology Learning',
            paragraphs: [
              "OXAVYN's student training program is structured around practical skill development and project-based experience.",
              'The six-month structure combines four months of focused training in one selected technology followed by two months of real-world project experience.',
            ],
          },
          {
            heading: 'A Six-Month Technology Learning Journey',
            bullets: [
              'Phase 1 – Four Months of Technology Training: structured concepts, exercises, and practical assignments',
              'Phase 2 – Two Months of Real-World Project Experience: apply technical skills to development workflows',
              'Learning Areas: frontend web development, full-stack (React.js, Next.js, Node.js, Express.js), Python, databases, and API development',
              'Skills Gained: programming fundamentals, requirement breakdown, application building, and problem solving',
            ],
          },
          {
            heading: 'Who Can Apply?',
            bullets: [
              'College students interested in software and web technologies',
              'Recent graduates and aspiring web or full-stack developers',
              'Beginners seeking structured coding practice and practical project exposure',
              'Program availability and eligibility requirements are confirmed directly during application',
            ],
          },
          {
            heading: 'Why Choose the OXAVYN Student Program?',
            bullets: [
              'Structured six-month journey (4 months training + 2 months project work)',
              'Hands-on assignments and guided development exercises',
              'Strong focus on programming and engineering fundamentals',
              'Practical project-experience opportunity (no placement guarantee implied)',
            ],
          },
        ]}
        faqs={[
          {
            q: 'What is the duration of the OXAVYN student program?',
            a: 'The program follows a six-month structure consisting of four months of technology training and two months of real-world project experience.',
          },
          {
            q: 'What happens during the first four months?',
            a: 'Students focus on one selected technology through structured learning, practical coding exercises, and assignments.',
          },
          {
            q: 'What happens during the next two months?',
            a: 'Students transition to a project phase where they apply their training knowledge to practical development tasks.',
          },
          {
            q: 'Do students work on real-world projects?',
            a: 'Yes. The two-month project phase is structured around practical software project experience aligned with your track.',
          },
          {
            q: 'Do I need programming experience to join?',
            a: 'Entry requirements vary by technology track and program availability. Contact OXAVYN to confirm eligibility details.',
          },
          {
            q: 'Does the program guarantee placement?',
            a: 'No placement guarantee is implied. The program focuses strictly on practical technology training and project experience.',
          },
          {
            q: 'How can I apply for the student program?',
            a: 'Visit the Contact page or careers section to enquire about upcoming batches and current availability.',
          },
        ]}
        linksHeading="Explore More at OXAVYN"
        internalLinks={[
          { label: 'About OXAVYN', href: '/about' },
          { label: 'Careers', href: '/careers' },
          { label: 'Technology Blog', href: '/blog' },
          { label: 'Technology Guides', href: '/technology-guides' },
          { label: 'Contact OXAVYN', href: '/contact' },
        ]}
      />
    </>
  );
}
