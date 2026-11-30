import React, { useEffect, useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { ExternalLink, MessageCircle, QrCode, Sparkles } from 'lucide-react';
import { soundEffects } from '../services/audioEngine';

export default function GiftLandingView({ surpriseId, senderName }) {
  const [isOpening, setIsOpening] = useState(false);
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    if (!isOpening) return undefined;
    const timer = window.setTimeout(() => setIsRevealed(true), 850);
    return () => window.clearTimeout(timer);
  }, [isOpening]);

  const surpriseUrl = new URL(window.location.pathname, window.location.origin);
  surpriseUrl.searchParams.set('surprise', surpriseId);
  const shareOnWhatsAppUrl = `https://wa.me/?text=${encodeURIComponent(`A birthday surprise for you 🎁 ${surpriseUrl.href}`)}`;

  const handleOpenGift = () => {
    if (isOpening) return;
    setIsOpening(true);
    soundEffects.playGiftOpen();
  };

  return (
    <div className="app-shell" style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: '24px' }}>
      <main
        className="glass-panel"
        style={{
          width: '100%',
          maxWidth: '560px',
          padding: 'clamp(24px, 6vw, 44px)',
          textAlign: 'center',
          border: '1px solid rgba(247, 201, 107, 0.3)',
          boxShadow: '0 25px 70px rgba(0, 0, 0, 0.55), 0 0 40px var(--accent-pink-glow)',
        }}
      >
        <div className="badge badge-gold" style={{ margin: '0 auto 16px', width: 'fit-content' }}>
          <Sparkles size={13} /> A little surprise for you
        </div>
        <h1 className="gradient-text-magic" style={{ fontSize: 'clamp(28px, 7vw, 40px)', marginBottom: '10px' }}>
          {isRevealed
            ? 'Your birthday surprise is ready!'
            : `${senderName || 'Someone'} sent you a gift!`}
        </h1>
        <p style={{ color: 'var(--text-muted)', marginBottom: '28px' }}>
          {isRevealed
            ? 'Scan the QR code or open the link to discover your birthday surprise.'
            : 'Tap the gift to unwrap it and reveal what’s inside.'}
        </p>

        {!isRevealed ? (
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
        ) : (
          <>
            <div
              style={{
                background: '#fff',
                padding: '14px',
                borderRadius: '18px',
                width: 'fit-content',
                margin: '0 auto 16px',
              }}
            >
              <QRCodeSVG value={surpriseUrl.href} size={180} level="H" includeMargin />
            </div>
            <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
              <input
                type="text"
                readOnly
                aria-label="Birthday surprise link"
                value={surpriseUrl.href}
                onFocus={(event) => event.target.select()}
                style={{
                  minWidth: 0,
                  flex: 1,
                  padding: '12px',
                  borderRadius: '10px',
                  border: '1px solid rgba(255,255,255,0.18)',
                  background: 'rgba(12, 6, 24, 0.8)',
                  color: '#fff',
                  fontSize: '12px',
                }}
              />
              <a
                href={surpriseUrl.href}
                className="btn-gold"
                style={{ padding: '12px', borderRadius: '10px', display: 'inline-flex', alignItems: 'center' }}
                aria-label="Open your birthday surprise"
              >
                <ExternalLink size={18} />
              </a>
            </div>
            <a
              href={surpriseUrl.href}
              className="btn-gold"
              style={{
                width: '100%',
                padding: '14px',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                textDecoration: 'none',
                fontWeight: 800,
                marginBottom: '10px',
              }}
            >
              <ExternalLink size={17} /> Open Your Surprise
            </a>
            <a
              href={shareOnWhatsAppUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-secondary"
              style={{
                width: '100%',
                padding: '12px',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                textDecoration: 'none',
              }}
            >
              <MessageCircle size={17} /> Share the link on WhatsApp
            </a>
            <p style={{ color: 'var(--text-dim)', fontSize: '12px', marginTop: '14px' }}>
              <QrCode size={13} style={{ verticalAlign: 'middle', marginRight: '5px' }} />
              Scan with a phone camera to open the surprise.
            </p>
          </>
        )}
      </main>
    </div>
  );
}
