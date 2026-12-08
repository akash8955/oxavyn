"use client";

import React, { useRef, useEffect } from 'react';
import DynamicMedia from '@/components/DynamicMedia';
import DynamicBackground from '@/components/DynamicBackground';
import './CareerHero.css';

const CareerHero = () => {
  const videoRef = useRef(null);



  const handleMouseEnter = () => {
    // Only apply hover effect on desktop
    if (window.innerWidth > 768 && videoRef.current) {
      videoRef.current.muted = false;
      const playPromise = videoRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch(error => {
          videoRef.current.muted = true;
          videoRef.current.play();
        });
      }
    }
  };

  const handleMouseLeave = () => {
    if (window.innerWidth > 768 && videoRef.current) {
      videoRef.current.muted = true;
      videoRef.current.play().catch(() => {});
    }
  };

  return (
    <>
      {/* Hero Section (Parallax Banner Image Only) */}
      <DynamicBackground page="CAREERS" section="Careers Banner" title="Career Banner Image" className="parallax-banner vh-110" />

      {/* Hero Text Content (Below Banner) - Matches Career Banner Theme */}
      <section className="career-intro-band">
        <div className="career-intro-inner animate-fade-in">
          <div className="career-pill-badge">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M10 4h4a2 2 0 0 1 2 2v1h4a2 2 0 0 1 2 2v3.5a2 2 0 0 1-1.15 1.81L14 17.5V16a2 2 0 0 0-4 0v1.5l-6.85-3.19A2 2 0 0 1 2 12.5V9a2 2 0 0 1 2-2h4V6a2 2 0 0 1 2-2zm0 2v1h4V6h-4zm-8 9.2l6.2 2.89V19a1 1 0 0 0 1 1h5.6a1 1 0 0 0 1-1v-.91L22 15.2V19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-3.8z" />
            </svg>
            <span>Careers</span>
          </div>

          <h1 className="career-intro-heading">
            Build Your <span className="career-accent-word">Career</span> With Us
          </h1>

          <p className="career-intro-subtitle">
            Be a part of a dynamic team that builds innovative and impactful solutions.
          </p>

          <div className="career-icon-tiles">
            <div className="career-icon-tile" title="Dynamic Team">
              <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="7" r="3" fill="currentColor" fillOpacity="0.18" />
                <path d="M8 20v-2a4 4 0 0 1 8 0v2" />
                <circle cx="5.5" cy="9.5" r="2.2" />
                <path d="M2 20v-1.5a3 3 0 0 1 4-2.83" />
                <circle cx="18.5" cy="9.5" r="2.2" />
                <path d="M22 20v-1.5a3 3 0 0 0-4-2.83" />
              </svg>
            </div>
            <div className="career-icon-tile" title="Career Growth">
              <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 19V14h3v5H4z" fill="currentColor" fillOpacity="0.18" />
                <path d="M10.5 19V11h3v8h-3z" fill="currentColor" fillOpacity="0.28" />
                <path d="M17 19V7h3v12h-3z" fill="currentColor" fillOpacity="0.38" />
                <path d="M4 11l6-4 4 2 6-5" />
                <polyline points="16 4 20 4 20 8" />
              </svg>
            </div>
            <div className="career-icon-tile" title="Engineering Excellence">
              <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="4" width="18" height="12" rx="2" fill="currentColor" fillOpacity="0.12" />
                <path d="M2 19h20" />
                <polyline points="9 8 7 10 9 12" />
                <polyline points="15 8 17 10 15 12" />
                <line x1="12.5" y1="7.5" x2="11.5" y2="12.5" />
              </svg>
            </div>
            <div className="career-icon-tile" title="Impact & Recognition">
              <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M6 4h12v5a6 6 0 0 1-12 0V4z" fill="currentColor" fillOpacity="0.18" />
                <path d="M6 6H3.5a1.5 1.5 0 0 0 0 3H6" />
                <path d="M18 6h2.5a1.5 1.5 0 0 1 0 3H18" />
                <line x1="12" y1="15" x2="12" y2="19" />
                <path d="M8 20h8" />
              </svg>
            </div>
          </div>
        </div>

        <svg className="career-intro-wave" viewBox="0 0 1440 90" fill="none" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 45C240 85 480 5 720 45C960 85 1200 15 1440 50V90H0V45Z" fill="url(#careerWaveGrad)" fillOpacity="0.45" />
          <defs>
            <linearGradient id="careerWaveGrad" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
              <stop stopColor="#f5d0fe" />
              <stop offset="0.48" stopColor="#fde68a" />
              <stop offset="1" stopColor="#bae6fd" />
            </linearGradient>
          </defs>
        </svg>
      </section>

      <section className="career-hero" style={{ paddingTop: '4rem' }}>
        <div className="career-video-container delay-2 animate-fade-in">
          <DynamicMedia 
            page="CAREERS" 
            section="Careers Video" 
            title="A Career Built For" 
            className="career-video"
            fallbackSrc="https://res.cloudinary.com/df9q38m2a/video/upload/v1727027581/career_n737al.mp4"
            ref={videoRef}
            autoPlay
            loop
            muted
            controls
            playsInline
          />
        </div>
      </section>
    </>
  );
};

export default CareerHero;
