import { unstable_cache } from 'next/cache';
import connectToDatabase from './db';
import Media from '../models/Media';
import Settings from '../models/Settings';

export const DEFAULT_FOOTER_DATA = {
  socials: {
    instagram: '#',
    linkedin: '#',
    whatsapp: '#',
    phone: 'tel:+1234567890',
  },
  reachUs: {
    supportEmail: 'support@oxavyn.com',
    salesEmail: 'sales@oxavyn.com',
    registeredOffice: '123 Innovation Drive, Tech Park Sector 5, New Delhi 110001, India',
    corporateOffice: 'Oxavyn HQ, Tower B, Level 15, Cyber City, Gurugram, Haryana 122002',
  },
};

const fetchCachedMedia = unstable_cache(
  async () => {
    await connectToDatabase();
    const mediaDocs = await Media.find({ isActive: true }).lean();
    return JSON.parse(JSON.stringify(mediaDocs));
  },
  ['global-media'],
  { tags: ['global-media'], revalidate: 600 }
);

const fetchCachedSettings = unstable_cache(
  async () => {
    await connectToDatabase();
    const docs = await Settings.find({
      key: { $in: ['showStudentSections', 'footer_data'] },
    }).lean();

    let showStudentSections = true;
    let footerData = DEFAULT_FOOTER_DATA;

    for (const doc of docs) {
      if (doc.key === 'showStudentSections' && doc.value !== undefined) {
        showStudentSections = doc.value !== false;
      }
      if (doc.key === 'footer_data' && doc.value) {
        footerData = JSON.parse(JSON.stringify(doc.value));
      }
    }

    return { showStudentSections, footerData };
  },
  ['global-settings'],
  { tags: ['global-settings'], revalidate: 600 }
);

export async function getGlobalMedia() {
  try {
    return await fetchCachedMedia();
  } catch (error) {
    console.error('Global media fetch failed:', error);
    return [];
  }
}

export async function getGlobalSettings() {
  try {
    return await fetchCachedSettings();
  } catch (error) {
    console.error('Global settings fetch failed:', error);
    return {
      showStudentSections: true,
      footerData: DEFAULT_FOOTER_DATA,
    };
  }
}

export async function getShowStudentSections() {
  const { showStudentSections } = await getGlobalSettings();
  return showStudentSections;
}
