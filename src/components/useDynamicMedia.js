"use client";
import { mediaStructure } from '../app/velixa_admin_ops/media/mediaStructure';
import { useGlobalMedia } from './MediaProvider';

// Precompute managed slot keys once for O(1) lookup across all renders
const MANAGED_SLOTS = new Set();
mediaStructure.forEach((pageObj) => {
  const pageKey = pageObj.title.toLowerCase();
  pageObj.children.forEach((sectionObj) => {
    const sectionKey = sectionObj.title.toLowerCase();
    sectionObj.slots.forEach((slotObj) => {
      MANAGED_SLOTS.add(`${pageKey}|${sectionKey}|${slotObj.title.toLowerCase()}`);
    });
  });
});

export function useDynamicMedia(page, section, title, fallbackSrc) {
  const { mediaMap } = useGlobalMedia();

  const isManaged =
    Boolean(page && section && title) &&
    MANAGED_SLOTS.has(`${page.toLowerCase()}|${section.toLowerCase()}|${title.toLowerCase()}`);

  let src = fallbackSrc || null;
  let type = fallbackSrc?.match(/\.(mp4|webm|mov)$/i) ? 'video' : 'image';

  if (isManaged && mediaMap) {
    const cacheKey = `${page}-${section}`.toLowerCase();
    const sectionMedia = mediaMap[cacheKey] || [];
    const item = sectionMedia.find((m) => m.title.toLowerCase() === title.toLowerCase());

    if (item && item.cloudinaryUrl) {
      src = item.cloudinaryUrl;
      type = item.mediaType || 'image';
    }
  }

  return { src, type };
}
