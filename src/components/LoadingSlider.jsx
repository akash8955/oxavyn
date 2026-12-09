'use client';

import React, { useEffect, useState } from 'react';
import './LoadingSlider.css';

export default function LoadingSlider({
  message = 'Loading Experience...',
  isDone = false,
  isExiting = false,
}) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (isDone) {
      setProgress(100);
      return;
    }

    let rafId;
    const start = performance.now();
    setProgress(8);

    const tick = (now) => {
      const elapsed = now - start;
      // Smooth exponential approach from 8% toward 94% while waiting for ready/route completion
      const next = Math.min(94, Math.max(8, Math.round(94 * (1 - Math.exp(-elapsed / 950)))));
      setProgress(next);

      if (next < 94) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isDone]);

  return (
    <div
      className={`loading-slider-overlay ${isExiting ? 'is-exiting' : ''}`}
      role="status"
      aria-busy={!isDone}
      aria-live="polite"
      aria-label={message}
    >
      {/* Top-Left Flowing Orange Ribbon Waves */}
      <svg
        className="loading-wave loading-wave-top"
        viewBox="0 0 600 320"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="topWaveGrad1" x1="0" y1="0" x2="500" y2="260" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ff6a00" stopOpacity="0.65" />
            <stop offset="55%" stopColor="#ff9f43" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#ffd7a8" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="topWaveGrad2" x1="0" y1="0" x2="420" y2="200" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ff7b1c" stopOpacity="0.45" />
            <stop offset="70%" stopColor="#ffb76b" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M0 0H480C360 95 265 40 165 135C95 200 50 250 0 300V0Z" fill="url(#topWaveGrad1)" />
        <path d="M0 0H340C250 75 190 120 115 170C55 210 25 225 0 245V0Z" fill="url(#topWaveGrad2)" />
        <path
          d="M0 240C70 190 125 140 205 105C285 70 345 65 445 0"
          stroke="rgba(255, 165, 89, 0.55)"
          strokeWidth="1.5"
        />
      </svg>

      {/* Bottom Flowing Orange Silk Waves */}
      <svg
        className="loading-wave loading-wave-bottom"
        viewBox="0 0 1440 260"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="botWaveGrad1" x1="0" y1="130" x2="1440" y2="120" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ff8c38" stopOpacity="0.32" />
            <stop offset="45%" stopColor="#ffbe76" stopOpacity="0.24" />
            <stop offset="82%" stopColor="#ff7b1c" stopOpacity="0.58" />
            <stop offset="100%" stopColor="#ff6200" stopOpacity="0.72" />
          </linearGradient>
          <linearGradient id="botWaveGrad2" x1="0" y1="160" x2="1440" y2="90" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ff7315" stopOpacity="0.45" />
            <stop offset="35%" stopColor="#ffc88c" stopOpacity="0.2" />
            <stop offset="75%" stopColor="#ff9f43" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#ffb366" stopOpacity="0.55" />
          </linearGradient>
        </defs>
        <path
          d="M0 165C220 115 410 185 680 175C940 165 1130 60 1440 35V260H0V165Z"
          fill="url(#botWaveGrad1)"
        />
        <path
          d="M0 195C190 135 385 135 595 190C805 245 1045 215 1235 125C1320 85 1385 75 1440 78V260H0V195Z"
          fill="url(#botWaveGrad2)"
        />
        <path
          d="M0 175C225 112 425 190 695 175C965 160 1155 55 1440 32"
          stroke="rgba(255, 255, 255, 0.78)"
          strokeWidth="2"
        />
        <path
          d="M0 202C210 142 400 142 605 195C815 250 1055 210 1255 118C1335 80 1390 72 1440 74"
          stroke="rgba(255, 184, 108, 0.55)"
          strokeWidth="1.5"
        />
      </svg>

      {/* Main Center Rotating Loader + Progress Bar */}
      <div className="loading-slider-center">
        <div className="loading-rings-stage">
          {/* Concentric Hairline Tracks */}
          <div className="loading-track loading-track-outer" aria-hidden="true" />
          <div className="loading-track loading-track-mid" aria-hidden="true" />
          <div className="loading-track loading-track-inner" aria-hidden="true" />

          {/* Smooth Rotating Segmented Orange Arcs */}
          <svg
            className="loading-arc loading-arc-outer"
            viewBox="0 0 320 320"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="arcGradOuter" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ff5e00" />
                <stop offset="60%" stopColor="#ff9a2e" />
                <stop offset="100%" stopColor="#ffd180" stopOpacity="0.2" />
              </linearGradient>
            </defs>
            <circle
              cx="160"
              cy="160"
              r="146"
              stroke="url(#arcGradOuter)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray="150 767"
            />
            <circle
              cx="160"
              cy="160"
              r="146"
              stroke="url(#arcGradOuter)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray="120 797"
              strokeDashoffset="-455"
            />
            <circle cx="291" cy="96" r="4" fill="#fff7ed" stroke="#ff7a1a" strokeWidth="1.5" />
          </svg>

          <svg
            className="loading-arc loading-arc-mid"
            viewBox="0 0 320 320"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="arcGradMid" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ff5500" />
                <stop offset="50%" stopColor="#ff7b00" />
                <stop offset="100%" stopColor="#ffc168" />
              </linearGradient>
            </defs>
            <circle
              cx="160"
              cy="160"
              r="122"
              stroke="url(#arcGradMid)"
              strokeWidth="5.5"
              strokeLinecap="round"
              strokeDasharray="125 641"
              strokeDashoffset="40"
            />
            <circle
              cx="160"
              cy="160"
              r="122"
              stroke="url(#arcGradMid)"
              strokeWidth="5.5"
              strokeLinecap="round"
              strokeDasharray="115 651"
              strokeDashoffset="-342"
            />
          </svg>

          <svg
            className="loading-arc loading-arc-inner"
            viewBox="0 0 320 320"
            fill="none"
            aria-hidden="true"
          >
            <circle
              cx="160"
              cy="160"
              r="98"
              stroke="rgba(255, 132, 36, 0.55)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray="95 520"
              strokeDashoffset="-120"
            />
            <circle
              cx="160"
              cy="160"
              r="98"
              stroke="rgba(255, 179, 92, 0.45)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray="80 535"
              strokeDashoffset="-425"
            />
          </svg>

          {/* Center Oxavyn Logo */}
          <div className="loading-logo-badge">
            <img
              src="/images/logo1.png"
              alt="Oxavyn"
              className="loading-slider-logo"
            />
          </div>
        </div>

        {/* Loading Caption */}
        <p className="loading-slider-message">{message}</p>

        {/* Smooth Progress Slider & Percentage */}
        <div className="loading-progress-row">
          <div
            className="loading-progress-track"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress}
          >
            <div
              className="loading-progress-fill"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="loading-progress-percent">{progress}%</span>
        </div>
      </div>
    </div>
  );
}
