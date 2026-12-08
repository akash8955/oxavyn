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
    hrEmail: 'hr@oxavyn.com',
  },
};

export const DEFAULT_MAP_SETTINGS = {
  title: 'HQ & STUDIO',
  subtitle: 'Oxavyn Gurugram',
  src: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3506.0123456!2d77.085!3d28.502!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d195c8c5c5c5%3A0x1234567890abcdef!2sUdyog%20Vihar%20Phase%203%2C%20Gurugram!5e0!3m2!1sen!2sin!4v1611234567890!5m2!1sen!2sin',
  mapLink: 'https://www.google.com/maps?q=416+Phase+III+Udyog+Vihar+Sector+20+Gurugram+Haryana+122008',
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
      key: {
        $in: [
          'showStudentSections',
          'showSocialIcons',
          'showSaasDevelopment',
          'showBusinessProcessAutomation',
          'showFoodBeverage',
          'showHelpCenter',
          'footer_data',
          'showContactMap',
          'contact_map_location',
        ],
      },
    }).lean();

    let showStudentSections = true;
    let showSocialIcons = true;
    let showSaasDevelopment = true;
    let showBusinessProcessAutomation = true;
    let showFoodBeverage = true;
    let showHelpCenter = true;
    let footerData = DEFAULT_FOOTER_DATA;
    let showContactMap = true;
    let contactMapLocation = DEFAULT_MAP_SETTINGS;

    for (const doc of docs) {
      if (doc.key === 'showStudentSections' && doc.value !== undefined) {
        showStudentSections = doc.value !== false;
      }
      if (doc.key === 'showSocialIcons' && doc.value !== undefined) {
        showSocialIcons = doc.value !== false;
      }
      if (doc.key === 'showSaasDevelopment' && doc.value !== undefined) {
        showSaasDevelopment = doc.value !== false;
      }
      if (doc.key === 'showBusinessProcessAutomation' && doc.value !== undefined) {
        showBusinessProcessAutomation = doc.value !== false;
      }
      if (doc.key === 'showFoodBeverage' && doc.value !== undefined) {
        showFoodBeverage = doc.value !== false;
      }
      if (doc.key === 'showHelpCenter' && doc.value !== undefined) {
        showHelpCenter = doc.value !== false;
      }
      if (doc.key === 'footer_data' && doc.value) {
        footerData = JSON.parse(JSON.stringify(doc.value));
      }
      if (doc.key === 'showContactMap' && doc.value !== undefined) {
        showContactMap = doc.value !== false;
      }
      if (doc.key === 'contact_map_location' && doc.value) {
        contactMapLocation = JSON.parse(JSON.stringify(doc.value));
      }
    }

    return {
      showStudentSections,
      showSocialIcons,
      showSaasDevelopment,
      showBusinessProcessAutomation,
      showFoodBeverage,
      showHelpCenter,
      footerData,
      showContactMap,
      contactMapLocation,
    };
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
      showSocialIcons: true,
      showSaasDevelopment: true,
      showBusinessProcessAutomation: true,
      showFoodBeverage: true,
      showHelpCenter: true,
      footerData: DEFAULT_FOOTER_DATA,
      showContactMap: true,
      contactMapLocation: DEFAULT_MAP_SETTINGS,
    };
  }
}

export async function getShowStudentSections() {
  const { showStudentSections } = await getGlobalSettings();
  return showStudentSections;
}

export async function getShowSocialIcons() {
  const { showSocialIcons } = await getGlobalSettings();
  return showSocialIcons;
}

export async function getContactMapSettings() {
  const { showContactMap, contactMapLocation } = await getGlobalSettings();
  return { showContactMap, contactMapLocation };
}
