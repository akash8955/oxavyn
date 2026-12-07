'use client';
import React, { useState } from 'react';
import { Upload, Trash2, Edit2, Link as LinkIcon, Monitor, Smartphone } from 'lucide-react';
import { toast } from 'react-hot-toast';
import UploadModal from './UploadModal';
import { mediaStructure } from './mediaStructure';
import { getOptimizedImageUrl, getOptimizedVideoUrl } from '../../../lib/cloudinary-client';

export default function MediaEditor({ slot, mediaList, onSuccess }) {
  const [modalTarget, setModalTarget] = useState(null); // { slot, existingMedia }
  const [deletingId, setDeletingId] = useState(null);

  const findMediaForSlot = (targetSlot) =>
    mediaList.find(
      (m) =>
        m.page === targetSlot.page &&
        m.section === targetSlot.section &&
        m.title === targetSlot.title
    );

  // Check if this slot belongs to a responsive banner section (Laptop + Mobile pair)
  const pageObj = mediaStructure.find((p) => p.title === slot.page);
  const sectionObj = pageObj?.children.find((s) => s.title === slot.section);
  const isResponsiveBannerSection = Boolean(sectionObj?.isResponsiveBanner);

  const bannerSlots = isResponsiveBannerSection
    ? sectionObj.slots.map((s) => ({
        page: slot.page,
        section: slot.section,
        title: s.title,
        label: s.label,
        device: s.device,
        type: s.type,
      }))
    : [slot];

  const handleDelete = async (existingMedia) => {
    if (!existingMedia) return;
    const confirm = window.confirm(
      'Are you sure you want to delete this media? This will remove it from Cloudinary and the website.'
    );
    if (!confirm) return;

    try {
      setDeletingId(existingMedia._id);
      const res = await fetch(`/api/admin/media/${existingMedia._id}`, {
        method: 'DELETE',
      });
      if (!res.ok) throw new Error('Failed to delete media');

      toast.success('Media deleted successfully');
      onSuccess();
    } catch (error) {
      toast.error(error.message);
    } finally {
      setDeletingId(null);
    }
  };

  const renderSlotCard = (targetSlot) => {
    const existingMedia = findMediaForSlot(targetSlot);
    const isDeleting = deletingId === existingMedia?._id;
    const isHighlighted = isResponsiveBannerSection && targetSlot.title === slot.title;
    const isMobileBanner = targetSlot.device === 'mobile';
    const isLaptopBanner = targetSlot.device === 'laptop';

    return (
      <div
        key={`${targetSlot.page}-${targetSlot.section}-${targetSlot.title}`}
        className={
          isResponsiveBannerSection
            ? `responsive-banner-card ${isHighlighted ? 'active' : ''}`
            : ''
        }
      >
        {isResponsiveBannerSection && (
          <div className="banner-card-header">
            <div className="banner-card-title-row">
              {isMobileBanner ? <Smartphone size={18} /> : <Monitor size={18} />}
              <h3>{targetSlot.label || targetSlot.title}</h3>
            </div>
            <span className={`device-pill ${isMobileBanner ? 'mobile' : 'laptop'}`}>
              {isMobileBanner ? 'Mobile View (<= 768px)' : 'Laptop / Desktop (>= 769px)'}
            </span>
          </div>
        )}

        {isResponsiveBannerSection && (
          <p className="banner-hint">
            {isMobileBanner
              ? 'Recommended: Vertical/portrait image (e.g. 768x1024). Falls back to Laptop banner if empty.'
              : 'Recommended: Wide landscape image (e.g. 1920x1080) for desktop and laptop screens.'}
          </p>
        )}

        {!existingMedia ? (
          <div className="empty-media-card">
            <p>
              {isMobileBanner
                ? 'No mobile banner uploaded yet (currently using Laptop banner as fallback).'
                : isLaptopBanner
                ? 'No laptop banner uploaded for this page yet.'
                : 'No media uploaded for this slot.'}
            </p>
            <button
              className="btn-primary"
              onClick={() => setModalTarget({ slot: targetSlot, existingMedia: null })}
            >
              <Upload size={16} style={{ marginRight: '8px' }} />
              {isResponsiveBannerSection ? `Upload ${targetSlot.label || targetSlot.title}` : 'Upload Media'}
            </button>
          </div>
        ) : (
          <div className="active-media-card">
            <div className="media-preview-container">
              {existingMedia.mediaType === 'video' ? (
                <video
                  src={
                    getOptimizedVideoUrl(existingMedia.publicId || existingMedia.cloudinaryUrl) ||
                    existingMedia.cloudinaryUrl
                  }
                  controls
                  autoPlay
                  muted
                  loop
                  className="media-preview"
                />
              ) : (
                <img
                  src={
                    getOptimizedImageUrl(existingMedia.publicId || existingMedia.cloudinaryUrl, 400) ||
                    existingMedia.cloudinaryUrl
                  }
                  alt={existingMedia.altText || existingMedia.title}
                  className="media-preview"
                />
              )}
            </div>

            <div className="media-details">
              <div className="detail-item">
                <span className="label">Slot Key:</span>
                <span className="value">{existingMedia.title}</span>
              </div>
              <div className="detail-item">
                <span className="label">Page:</span>
                <span className="value">{existingMedia.page}</span>
              </div>
              <div className="detail-item">
                <span className="label">Section:</span>
                <span className="value">{existingMedia.section}</span>
              </div>
              <div className="detail-item">
                <span className="label">Status:</span>
                <span className="value">
                  {existingMedia.isActive ? (
                    <span className="badge badge-success">Active</span>
                  ) : (
                    <span className="badge badge-error">Inactive</span>
                  )}
                </span>
              </div>
              <div className="detail-item">
                <span className="label">Cloudinary URL:</span>
                <span className="value truncate">
                  <a href={existingMedia.cloudinaryUrl} target="_blank" rel="noreferrer">
                    <LinkIcon size={14} style={{ marginRight: '4px', display: 'inline' }} />
                    {existingMedia.cloudinaryUrl}
                  </a>
                </span>
              </div>
            </div>

            <div className="editor-actions">
              <button
                className="btn-secondary"
                onClick={() => setModalTarget({ slot: targetSlot, existingMedia })}
              >
                <Edit2 size={16} style={{ marginRight: '8px' }} />
                Update Media
              </button>
              <button
                className="btn-danger"
                onClick={() => handleDelete(existingMedia)}
                disabled={isDeleting}
              >
                <Trash2 size={16} style={{ marginRight: '8px' }} />
                {isDeleting ? 'Deleting...' : 'Delete Media'}
              </button>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="media-editor">
      <div className="editor-header">
        <p className="breadcrumb">
          {slot.page} / {slot.section} / <span className="font-bold">{slot.label || slot.title}</span>
        </p>
        <h2>{isResponsiveBannerSection ? `${slot.section} — Laptop & Mobile Banners` : slot.label || slot.title}</h2>
      </div>

      {isResponsiveBannerSection ? (
        <div className="responsive-banner-grid">
          {bannerSlots.map((bannerSlot) => renderSlotCard(bannerSlot))}
        </div>
      ) : (
        renderSlotCard(slot)
      )}

      {modalTarget && (
        <UploadModal
          slot={modalTarget.slot}
          existingMedia={modalTarget.existingMedia}
          onClose={() => setModalTarget(null)}
          onSuccess={() => {
            setModalTarget(null);
            onSuccess();
          }}
        />
      )}
    </div>
  );
}
