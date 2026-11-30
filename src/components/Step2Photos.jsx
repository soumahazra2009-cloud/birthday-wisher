import React, { useRef, useState } from 'react';
import { UploadCloud, Image as ImageIcon, Trash2, ArrowLeft, ArrowRight, AlertCircle, CheckCircle2 } from 'lucide-react';
import { soundEffects } from '../services/audioEngine';
import { UNIQUE_PHOTO_STORIES } from '../services/photoStories';

const MAX_PHOTOS = 10;

export default function Step2Photos({ photos, updatePhotos, onNext, onBack }) {
  const fileInputRef = useRef(null);
  const [dragActive, setDragActive] = useState(false);
  const [warningMessage, setWarningMessage] = useState('');

  const photoCount = photos.length;
  const isAtPhotoLimit = photoCount >= MAX_PHOTOS;
  const remainingPhotoSlots = Math.max(0, MAX_PHOTOS - photoCount);

  const handleFiles = (files) => {
    if (isAtPhotoLimit) {
      setWarningMessage(`You can add up to ${MAX_PHOTOS} photos. Remove a photo before adding another.`);
      return;
    }

    const validImageFiles = Array.from(files).filter(file => file.type.startsWith('image/'));
    if (validImageFiles.length === 0) {
      setWarningMessage('Please select valid image files (JPG, PNG, WebP).');
      return;
    }

    const currentTotal = photos.length;
    const filesToAdd = validImageFiles.slice(0, remainingPhotoSlots);
    const newPhotos = filesToAdd.map((file, idx) => {
      const storyTemplate = UNIQUE_PHOTO_STORIES[(currentTotal + idx) % UNIQUE_PHOTO_STORIES.length];
      return {
        id: 'photo_' + Date.now() + '_' + Math.random().toString(36).substring(2, 7) + '_' + idx,
        url: URL.createObjectURL(file),
        file: file,
        name: file.name,
        caption: storyTemplate.title,
        storyText: storyTemplate.caption,
      };
    });

    const combined = [...photos, ...newPhotos];
    updatePhotos(combined);
    soundEffects.playGiftOpen();
    setWarningMessage(validImageFiles.length > filesToAdd.length
      ? `Only ${filesToAdd.length} of the selected photos fit within the ${MAX_PHOTOS}-photo limit.`
      : '');
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFiles(e.dataTransfer.files);
    }
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const removePhoto = (id) => {
    const filtered = photos.filter(p => p.id !== id);
    updatePhotos(filtered);
    setWarningMessage('');
    soundEffects.playGiftOpen();
  };

  const updatePhotoTitle = (id, caption) => {
    updatePhotos(photos.map(p => p.id === id ? { ...p, caption } : p));
  };

  const updatePhotoStory = (id, storyText) => {
    updatePhotos(photos.map(p => p.id === id ? { ...p, storyText } : p));
  };

  const handleNextClick = () => {
    setWarningMessage('');
    soundEffects.playGiftOpen();
    onNext();
  };

  return (
    <div className="glass-panel" style={{ padding: '32px' }}>
      <div style={{ marginBottom: '24px' }}>
        <div className="badge badge-pink" style={{ marginBottom: '10px' }}>
          <ImageIcon size={13} /> Step 2: Photo Memories
        </div>
        <h2 style={{ fontSize: '26px', fontWeight: 800, margin: '4px 0 8px' }} className="gradient-text-magic">
          Add Photos (Optional)
        </h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '14px', lineHeight: 1.5 }}>
          Continue without photos or add up to {MAX_PHOTOS} favorites. Each photo gets its own unique story line, which you can edit below.
        </p>
      </div>

      {/* Validation Status Banner */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '12px',
        padding: '16px 20px',
        borderRadius: '16px',
        marginBottom: '20px',
        background: photoCount > 0
          ? 'linear-gradient(135deg, rgba(56, 239, 125, 0.12), rgba(0, 240, 255, 0.08))'
          : 'linear-gradient(135deg, rgba(255, 107, 157, 0.15), rgba(251, 191, 36, 0.1))',
        border: photoCount > 0
          ? '1px solid rgba(56, 239, 125, 0.4)'
          : '1px solid rgba(255, 107, 157, 0.35)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {photoCount > 0 ? (
            <div style={{ color: '#38ef7d', display: 'flex', alignItems: 'center' }}>
              <CheckCircle2 size={24} />
            </div>
          ) : (
            <div style={{ color: 'var(--pink)', display: 'flex', alignItems: 'center' }}>
              <ImageIcon size={24} />
            </div>
          )}
          <div>
            <div style={{ fontWeight: 800, fontSize: '15px', color: photoCount > 0 ? '#bbf7d0' : '#ffd5e5' }}>
              {isAtPhotoLimit
                ? `✓ ${MAX_PHOTOS} photos added — maximum reached`
                : photoCount === 0
                  ? 'Photos are optional'
                  : `${photoCount} of ${MAX_PHOTOS} photos selected`}
            </div>
            <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
              {isAtPhotoLimit
                ? 'Remove a photo below to make room for another.'
                : photoCount === 0
                  ? `Continue with a message-only surprise or add up to ${MAX_PHOTOS} photos.`
                  : 'Each photo gets its own custom story line in the memory scroll.'}
            </div>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div style={{
        width: '100%',
        height: '6px',
        background: 'rgba(255, 255, 255, 0.08)',
        borderRadius: '999px',
        overflow: 'hidden',
        marginBottom: '24px',
      }}>
        <div style={{
          height: '100%',
          width: `${Math.min(100, (photoCount / MAX_PHOTOS) * 100)}%`,
          background: isAtPhotoLimit
            ? 'linear-gradient(90deg, #38ef7d, #00f0ff)'
            : 'linear-gradient(90deg, #ff6b9d, #fbbf24)',
          transition: 'width 0.4s ease',
        }} />
      </div>

      {/* Drag & Drop Upload Zone */}
      <div
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={() => {
          if (isAtPhotoLimit) {
            setWarningMessage(`You can add up to ${MAX_PHOTOS} photos. Remove a photo before adding another.`);
            return;
          }
          fileInputRef.current?.click();
        }}
        style={{
          border: dragActive ? '2px dashed var(--gold)' : '2px dashed rgba(255, 255, 255, 0.2)',
          borderRadius: '20px',
          padding: '36px 20px',
          textAlign: 'center',
          cursor: isAtPhotoLimit ? 'not-allowed' : 'pointer',
          background: dragActive ? 'rgba(251, 191, 36, 0.08)' : 'rgba(255, 255, 255, 0.02)',
          transition: 'all 0.25s ease',
          marginBottom: '24px',
        }}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          multiple
          disabled={isAtPhotoLimit}
          style={{ display: 'none' }}
          onChange={(e) => {
            if (e.target.files && e.target.files.length > 0) {
              handleFiles(e.target.files);
              e.target.value = '';
            }
          }}
        />

        <div style={{
          width: '56px',
          height: '56px',
          borderRadius: '50%',
          background: 'rgba(255, 107, 157, 0.15)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 14px',
          color: 'var(--pink)',
        }}>
          <UploadCloud size={30} />
        </div>

        <h3 style={{ fontSize: '17px', fontWeight: 700, marginBottom: '6px' }}>
          {isAtPhotoLimit ? `Maximum of ${MAX_PHOTOS} Photos Reached` : 'Click or Drag & Drop Photos Here'}
        </h3>
        <p style={{ color: 'var(--text-muted)', fontSize: '13px', maxWidth: '420px', margin: '0 auto' }}>
          {isAtPhotoLimit
            ? 'Remove a photo below if you want to replace it.'
            : `Select JPG, PNG, or WebP images. You can choose multiple files at once (${remainingPhotoSlots} slots remaining).`}
        </p>
      </div>

      {warningMessage && (
        <div style={{
          background: 'rgba(255, 107, 157, 0.18)',
          border: '1px solid rgba(255, 107, 157, 0.5)',
          color: '#ffb3d6',
          padding: '12px 16px',
          borderRadius: '12px',
          fontSize: '14px',
          fontWeight: 600,
          marginBottom: '20px',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
        }}>
          <AlertCircle size={18} />
          {warningMessage}
        </div>
      )}

      {/* PHOTO PREVIEWS & UNIQUE STORY EDITORS */}
      {photos.length > 0 && (
        <div style={{ marginBottom: '24px' }}>
          <h4 style={{ fontSize: '16px', fontWeight: 700, color: 'var(--gold)', marginBottom: '14px' }}>
            Customize Story Messages for Each Photo ({photos.length} of {MAX_PHOTOS})
          </h4>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {photos.map((photo, index) => (
              <div
                key={photo.id || index}
                style={{
                  display: 'flex',
                  gap: '16px',
                  background: 'rgba(18, 10, 36, 0.7)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '18px',
                  padding: '16px',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                }}
              >
                {/* Photo Thumbnail */}
                <div style={{
                  width: '100px',
                  height: '100px',
                  borderRadius: '14px',
                  overflow: 'hidden',
                  position: 'relative',
                  flexShrink: 0,
                  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.5)',
                }}>
                  <img
                    src={photo.url}
                    alt={`Photo ${index + 1}`}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                  <div style={{
                    position: 'absolute',
                    top: '6px',
                    left: '6px',
                    background: 'rgba(0, 0, 0, 0.8)',
                    color: 'var(--gold)',
                    borderRadius: '6px',
                    padding: '2px 6px',
                    fontSize: '10px',
                    fontWeight: 800,
                  }}>
                    #{index + 1}
                  </div>
                </div>

                {/* Unique Story Inputs */}
                <div style={{ flex: 1, minWidth: '220px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <div>
                    <label style={{ fontSize: '11px', color: 'var(--gold)', fontWeight: 700, display: 'block', marginBottom: '2px' }}>
                      Photo Title #{index + 1}
                    </label>
                    <input
                      type="text"
                      className="text-input"
                      placeholder="e.g. The Day We Couldn't Stop Laughing"
                      value={photo.caption || ''}
                      onChange={(e) => updatePhotoTitle(photo.id, e.target.value)}
                      style={{ padding: '8px 12px', fontSize: '13px' }}
                    />
                  </div>

                  <div>
                    <label style={{ fontSize: '11px', color: 'var(--text-dim)', fontWeight: 600, display: 'block', marginBottom: '2px' }}>
                      Emotional Memory Story
                    </label>
                    <input
                      type="text"
                      className="text-input"
                      placeholder="Write a sweet memory or let our unique auto-story tell it..."
                      value={photo.storyText || ''}
                      onChange={(e) => updatePhotoStory(photo.id, e.target.value)}
                      style={{ padding: '8px 12px', fontSize: '13px' }}
                    />
                  </div>
                </div>

                {/* Delete Button */}
                <button
                  type="button"
                  onClick={() => removePhoto(photo.id)}
                  style={{
                    background: 'rgba(255, 107, 157, 0.15)',
                    color: '#ff6b9d',
                    border: '1px solid rgba(255, 107, 157, 0.3)',
                    borderRadius: '10px',
                    width: '36px',
                    height: '36px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                  }}
                  title="Remove photo"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Navigation */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <button
          type="button"
          onClick={onBack}
          className="btn-secondary"
        >
          <ArrowLeft size={18} /> Back
        </button>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '6px' }}>
          <button
            type="button"
            onClick={handleNextClick}
            className="btn-primary"
            style={{ width: 'auto', minWidth: '190px' }}
          >
            {photoCount === 0 ? 'Continue without Photos' : 'Next: Choose Style'} <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
