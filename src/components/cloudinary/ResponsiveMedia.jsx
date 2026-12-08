"use client";
import React, { useRef, useEffect, useState } from 'react';
import Image from 'next/image';
import { getCloudinaryPublicId, getOptimizedVideoUrl, getOptimizedImageUrl, getOptimizedPosterUrl } from '../../lib/cloudinary-client';

const ResponsiveMedia = React.forwardRef(({
  src,
  type = 'image',
  variant = 'content',
  alt = '',
  className = '',
  style,
  autoPlay = false,
  muted = false,
  loop = false,
  controls = false,
  priority = false,
  playOnHover = false,
  ...props
}, ref) => {
  // ALL HOOKS MUST BE AT THE TOP LEVEL BEFORE ANY EARLY RETURNS
  const internalVideoRef = useRef(null);
  const isInViewRef = useRef(false);
  const userMutedRef = useRef(false);
  const programmaticMuteRef = useRef(false);
  const programmaticPlayRef = useRef(false);
  const blockedByAutoplayRef = useRef(false);
  const [imgError, setImgError] = useState(false);

  const setVideoMuted = (video, shouldMute) => {
    if (!video || video.muted === shouldMute) return;
    programmaticMuteRef.current = true;
    video.muted = shouldMute;
    Promise.resolve().then(() => {
      programmaticMuteRef.current = false;
    });
  };

  const playVideoSafely = (video) => {
    if (!video) return undefined;
    programmaticPlayRef.current = true;
    const playPromise = video.play();
    Promise.resolve().then(() => {
      programmaticPlayRef.current = false;
    });
    return playPromise;
  };

  const playVideoWithSound = (video) => {
    if (!video) return;
    blockedByAutoplayRef.current = false;
    window.dispatchEvent(new CustomEvent('video-unmute', { detail: { element: video } }));
    setVideoMuted(video, false);
    const playPromise = playVideoSafely(video);
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // Browser autoplay policy blocked unmuted playback before user gesture; play muted fallback
        blockedByAutoplayRef.current = true;
        setVideoMuted(video, true);
        const mutedPromise = playVideoSafely(video);
        if (mutedPromise !== undefined) mutedPromise.catch(() => {});
      });
    }
  };
  
  useEffect(() => {
    setImgError(false);
  }, [src]);

  useEffect(() => {
    if (type !== 'video') return;
    const video = internalVideoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const currentVideo = internalVideoRef.current;
        if (!currentVideo) return;

        if (entry.isIntersecting) {
          isInViewRef.current = true;
          if (!playOnHover) {
            if (!userMutedRef.current) {
              playVideoWithSound(currentVideo);
            } else {
              window.dispatchEvent(new CustomEvent('video-unmute', { detail: { element: currentVideo } }));
              const p = playVideoSafely(currentVideo);
              if (p !== undefined) p.catch(() => {});
            }
          }
        } else {
          isInViewRef.current = false;
          userMutedRef.current = false;
          blockedByAutoplayRef.current = false;
          setVideoMuted(currentVideo, true);
          currentVideo.pause();
        }
      });
    }, { threshold: 0.35 });

    observer.observe(video);
    return () => {
      observer.disconnect();
    };
  }, [type, src, playOnHover]);

  useEffect(() => {
    if (type !== 'video') return;
    const handleGlobalUnmute = (e) => {
      if (e.detail.element !== internalVideoRef.current && internalVideoRef.current) {
        setVideoMuted(internalVideoRef.current, true);
        internalVideoRef.current.pause();
      }
    };
    const handleFirstInteraction = () => {
      const currentVideo = internalVideoRef.current;
      if (currentVideo && isInViewRef.current && blockedByAutoplayRef.current && !userMutedRef.current) {
        playVideoWithSound(currentVideo);
      }
    };
    window.addEventListener('video-unmute', handleGlobalUnmute);
    window.addEventListener('pointerdown', handleFirstInteraction, { passive: true });
    window.addEventListener('keydown', handleFirstInteraction, { passive: true });
    return () => {
      window.removeEventListener('video-unmute', handleGlobalUnmute);
      window.removeEventListener('pointerdown', handleFirstInteraction);
      window.removeEventListener('keydown', handleFirstInteraction);
    };
  }, [type]);

  if (!src) return null;

  const publicId = getCloudinaryPublicId(src);

  // Check if it's an external url (not cloudinary) or a relative url
  const isExternalOrRelativeUrl = (str) => str.startsWith('http') && !str.includes('cloudinary.com') || str.startsWith('/');
  const isCloudinaryId = src && !isExternalOrRelativeUrl(src) || src.includes('res.cloudinary.com');

  const setRefs = (element) => {
    internalVideoRef.current = element;
    if (typeof ref === 'function') ref(element);
    else if (ref) ref.current = element;
  };

  const handleMouseEnter = () => {
    if (type !== 'video' || !internalVideoRef.current) return;
    userMutedRef.current = false;
    playVideoWithSound(internalVideoRef.current);
  };

  const handleVideoPlay = () => {
    if (programmaticPlayRef.current || type !== 'video' || !internalVideoRef.current) return;
    window.dispatchEvent(new CustomEvent('video-unmute', { detail: { element: internalVideoRef.current } }));
    if (!userMutedRef.current) {
      setVideoMuted(internalVideoRef.current, false);
    }
  };

  const handleVolumeChange = () => {
    if (programmaticMuteRef.current || !internalVideoRef.current) return;
    if (isInViewRef.current) {
      userMutedRef.current = internalVideoRef.current.muted;
    }
  };

  // Video logic
  if (type === 'video') {
    if (isCloudinaryId && publicId) {
      const optimizedSrc = getOptimizedVideoUrl(publicId);
      const posterUrl = getOptimizedPosterUrl(publicId);
      return (
        <video
          src={optimizedSrc}
          poster={posterUrl}
          className={className}
          style={style}
          autoPlay={playOnHover ? false : autoPlay}
          muted={muted}
          loop={loop}
          playsInline
          controls={controls}
          preload={!playOnHover && autoPlay ? "auto" : "metadata"}
          ref={setRefs}
          onMouseEnter={handleMouseEnter}
          onPlay={handleVideoPlay}
          onVolumeChange={handleVolumeChange}
          {...props}
        />
      );
    } else {
      return (
        <video
          src={src}
          className={className}
          style={style}
          autoPlay={playOnHover ? false : autoPlay}
          muted={muted}
          loop={loop}
          playsInline
          controls={controls}
          preload={!playOnHover && autoPlay ? "auto" : "metadata"}
          ref={setRefs}
          onMouseEnter={handleMouseEnter}
          onPlay={handleVideoPlay}
          onVolumeChange={handleVolumeChange}
          {...props}
        />
      );
    }
  }

  // Image logic
  if (isCloudinaryId && publicId) {
    let sizes = "100vw";
    let width = 800;
    let height = 600;

    switch (variant) {
      case 'hero':
        sizes = "100vw";
        width = 1920;
        height = 1080;
        break;
      case 'card':
        sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw";
        width = 800;
        height = 500;
        break;
      case 'thumbnail':
        sizes = "(max-width: 768px) 50vw, 400px";
        width = 400;
        height = 300;
        break;
      case 'logo':
        width = 200;
        height = 100;
        sizes = "200px";
        break;
      case 'background':
        sizes = "100vw";
        width = 1920;
        height = 1080;
        break;
      default:
        sizes = "(max-width: 768px) 100vw, 50vw";
        width = 1200;
        height = 800;
    }

    // Use user-provided width/height if available
    const finalWidth = props.width || width;
    const finalHeight = props.height || height;

    // Remove width and height from props to avoid passing them to CldImage twice
    const { width: _w, height: _h, ...restProps } = props;

    // Use explicitly transformed URL
    const optimizedSrc = getOptimizedImageUrl(publicId, finalWidth);

    return (
      <img
        key={publicId}
        src={optimizedSrc}
        alt={alt}
        className={className}
        style={{ ...style, display: imgError ? 'none' : undefined }}
        width={finalWidth}
        height={finalHeight}
        loading={priority || variant === 'hero' ? 'eager' : 'lazy'}
        onError={() => setImgError(true)}
        {...restProps}
      />
    );
  }

  // Fallback for non-Cloudinary images
  const isLocalAsset = src && typeof src === 'string' && src.startsWith('/');

  if (isLocalAsset) {
    return (
      <Image
        src={src}
        alt={alt}
        className={className}
        style={{ ...style, display: imgError ? 'none' : undefined }}
        width={props.width || 800}
        height={props.height || 600}
        priority={priority}
        onError={() => setImgError(true)}
        {...props}
      />
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      style={{ ...style, display: imgError ? 'none' : undefined }}
      loading={priority ? "eager" : "lazy"}
      onError={() => setImgError(true)}
      ref={ref}
      {...props}
    />
  );
});

ResponsiveMedia.displayName = 'ResponsiveMedia';
export default ResponsiveMedia;
