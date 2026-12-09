import React, { useEffect, useState } from 'react';
import { ExternalLink, Sparkles } from 'lucide-react';
import { globalMusicPlayer, soundEffects } from '../services/audioEngine';

export default function GiftLandingView({
  surpriseId,
  senderName,
  project,
  isLoadingPhotos,
  photoError,
  isLoading,
  error,
  onContinue,
}) {
  const [isOpening, setIsOpening] = useState(false);
  const [isRevealed, setIsRevealed] = useState(false);
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const photos = Array.isArray(project?.photos)
    ? project.photos.filter((photo) => photo && typeof (photo.url || photo.imageDataUrl) === 'string')
    : [];

  useEffect(() => {
    globalMusicPlayer.stop();
  }, []);

  useEffect(() => {
    if (!isOpening) return undefined;
    const timer = window.setTimeout(() => setIsRevealed(true), 850);
    return () => window.clearTimeout(timer);
  }, [isOpening]);

  useEffect(() => {
    if (
      !isRevealed ||
      photos.length < 2 ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      setActivePhotoIndex((index) => (index + 1) % photos.length);
    }, 2100);

    return () => window.clearInterval(timer);
  }, [isRevealed, photos.length]);

  const handleOpenGift = () => {
    if (isOpening) return;
    setIsOpening(true);
    soundEffects.playGiftOpen();
  };

  return (
    <div className="app-shell gift-landing-view" style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: '24px' }}>
      <div className="gift-landing-starfield" aria-hidden="true">
        {Array.from({ length: 32 }, (_, index) => (
          <span
            className="gift-landing-star"
            key={index}
            style={{
              left: `${(index * 37 + 11) % 100}%`,
              top: `${(index * 53 + 7) % 100}%`,
              width: `${index % 5 === 0 ? 3 : 2}px`,
              height: `${index % 5 === 0 ? 3 : 2}px`,
              color: ['#ffffff', '#f9a8d4', '#7dd3fc'][index % 3],
              '--star-duration': `${2.5 + (index % 5) * 0.7}s`,
              '--star-delay': `${-((index * 1.3) % 5)}s`,
            }}
          />
        ))}
      </div>
      <main
        className="glass-panel"
        style={{
          width: '100%',
          maxWidth: isRevealed ? 'min(880px, calc(100vw - 48px))' : '560px',
          padding: 'clamp(24px, 6vw, 44px)',
          textAlign: 'center',
          transition: 'max-width 0.6s ease',
        }}
      >
        <div className="badge badge-gold" style={{ margin: '0 auto 16px', width: 'fit-content' }}>
          <Sparkles size={13} /> A little surprise for you
        </div>
        <h1 className="gradient-text-magic" style={{ fontSize: 'clamp(28px, 7vw, 40px)', marginBottom: '10px' }}>
          {isRevealed
            ? 'Your memories are in motion ✨'
            : `${senderName || 'Someone'} sent you a little magic!`}
        </h1>
        <p style={{ color: 'var(--text-muted)', marginBottom: '28px' }}>
          {error || (isRevealed
            ? 'Watch your favorite moments spin by, then continue when you’re ready for the full reveal.'
            : 'Open your gift to see a few memories and discover a birthday surprise made just for you.')}
        </p>

        {isRevealed && (
          <button
            type="button"
            className="btn-gold"
            onClick={() => onContinue(surpriseId, project)}
            disabled={isLoading}
            style={{
              width: '100%',
              padding: '14px',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              fontWeight: 800,
              cursor: isLoading ? 'wait' : 'pointer',
              opacity: isLoading ? 0.75 : 1,
              marginBottom: photos.length > 0 ? '18px' : '0',
            }}
          >
            <ExternalLink size={17} />
            {isLoading ? 'Opening Your Surprise…' : error ? 'Try Again' : 'Continue to reveal it'}
          </button>
        )}

        {isRevealed && photos.length > 0 && (
          <div className="gift-landing-photo-scene" aria-label="Photos from your birthday surprise">
            <div className="gift-landing-photo-orbit">
              {photos.map((photo, index) => {
                let offset = (index - activePhotoIndex + photos.length) % photos.length;
                if (offset > photos.length / 2) offset -= photos.length;
                const distance = Math.abs(offset);
                const isVisible = distance <= 2;
                const slotDistance = Math.min(115, window.innerWidth * 0.22);
                const cardWidth = Math.min(260, Math.max(180, window.innerWidth * 0.265));

                return (
                  <div
                    className="gift-landing-photo-card"
                    key={photo.id || photo.url || index}
                    style={{
                      '--photo-x': `${offset * slotDistance}px`,
                      '--photo-y': `${distance * 8}px`,
                      '--photo-depth': `${distance * -42}px`,
                      '--photo-scale': `${Math.max(0.58, 1 - distance * 0.16)}`,
                      '--photo-tilt': `${offset * -3}deg`,
                      '--photo-card-width': `${cardWidth}px`,
                      opacity: isVisible ? 1 : 0,
                      zIndex: photos.length - distance,
                    }}
                  >
                    <img src={photo.url || photo.imageDataUrl} alt="" draggable="false" />
                  </div>
                );
              })}
            </div>
          </div>
        )}
        {isRevealed && isLoadingPhotos && photos.length === 0 && (
          <p className="gift-landing-photo-status" role="status">Gathering your photos…</p>
        )}
        {isRevealed && photoError && photos.length === 0 && !isLoadingPhotos && (
          <p className="gift-landing-photo-status" role="status">
            Photos could not be loaded yet. You can still continue to your surprise.
          </p>
        )}

        {!isRevealed && (
          <button
            type="button"
            className={`bw-gift-box${isOpening ? ' gift-opening' : ''}`}
            onClick={handleOpenGift}
            disabled={isOpening}
            aria-label="Tap to unwrap your birthday gift"
            style={{ border: 0, background: 'transparent', padding: '0 0 16px' }}
          >
            <div className="bw-gift-glow" />
            <div className="gift-box-art gift-box-cinematic" aria-hidden="true">
              <div className="gift-box-cavity" />
              <div className="gift-box-body">
                <span className="gift-ribbon gift-ribbon-vertical" />
                <span className="gift-box-shine" />
              </div>
              <div className="gift-box-lid">
                <span className="gift-ribbon gift-ribbon-horizontal" />
                <span className="gift-bow gift-bow-left" />
                <span className="gift-bow gift-bow-right" />
                <span className="gift-bow-knot" />
              </div>
            </div>
            <span style={{ display: 'block', color: 'var(--gold-light)', fontWeight: 700, marginTop: '8px' }}>
              {isOpening ? 'Unwrapping your gift…' : 'Tap to unwrap'}
            </span>
          </button>
        )}
      </main>
    </div>
  );
}
