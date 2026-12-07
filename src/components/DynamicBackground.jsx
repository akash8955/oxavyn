"use client";
import React from 'react';
import { useDynamicMedia } from './useDynamicMedia';
import { getOptimizedImageUrl } from '../lib/cloudinary-client';
import { preload } from 'react-dom';

function optimizeBannerUrl(src, width) {
  if (!src) return null;
  return src.includes('cloudinary.com') ? getOptimizedImageUrl(src, width) : src;
}

export default function DynamicBackground({
  page,
  section,
  title,
  mobileTitle = 'Mobile Banner Image',
  fallbackSrc,
  mobileFallbackSrc,
  className,
  style,
  children,
  elementType: Element = 'section',
  ...props
}) {
  const { src: desktopSrc } = useDynamicMedia(page, section, title, fallbackSrc);
  const { src: mobileSrc } = useDynamicMedia(page, section, mobileTitle, mobileFallbackSrc);

  // Optimize separate laptop and mobile banner images (falling back to laptop image at mobile width)
  const optimizedDesktopSrc = optimizeBannerUrl(desktopSrc, 1600);
  const optimizedMobileSrc = optimizeBannerUrl(mobileSrc || desktopSrc, 800);

  // Preload only the matching viewport image so mobile doesn't download desktop assets and vice versa
  if (optimizedDesktopSrc && optimizedMobileSrc && optimizedDesktopSrc === optimizedMobileSrc) {
    preload(optimizedDesktopSrc, { as: 'image', fetchPriority: 'high' });
  } else {
    if (optimizedDesktopSrc) {
      preload(optimizedDesktopSrc, {
        as: 'image',
        fetchPriority: 'high',
        media: optimizedMobileSrc ? '(min-width: 769px)' : undefined,
      });
    }
    if (optimizedMobileSrc) {
      preload(optimizedMobileSrc, {
        as: 'image',
        fetchPriority: 'high',
        media: optimizedDesktopSrc ? '(max-width: 768px)' : undefined,
      });
    }
  }

  return (
    <Element
      className={`global-dynamic-banner ${className || ''}`}
      style={{
        ...style,
        '--banner-desktop': optimizedDesktopSrc ? `url("${optimizedDesktopSrc}")` : 'none',
        '--banner-mobile': optimizedMobileSrc ? `url("${optimizedMobileSrc}")` : 'none',
      }}
      {...props}
    >
      {children}
    </Element>
  );
}
