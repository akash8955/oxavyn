"use client";
import React, { createContext, useContext, useMemo } from 'react';

const MediaContext = createContext({ mediaMap: {} });

export const MediaProvider = ({ children, initialMedia = [] }) => {
  // Pre-process media into a map for fast O(1) lookups
  // Key format: "page-section" (lowercase)
  const mediaMap = useMemo(() => {
    const map = {};
    if (Array.isArray(initialMedia)) {
      initialMedia.forEach(item => {
        if (!item.page || !item.section) return;
        const key = `${item.page}-${item.section}`.toLowerCase();
        if (!map[key]) map[key] = [];
        map[key].push(item);
      });
    }
    return map;
  }, [initialMedia]);

  return (
    <MediaContext.Provider value={{ mediaMap }}>
      {children}
    </MediaContext.Provider>
  );
};

export const useGlobalMedia = () => useContext(MediaContext);
