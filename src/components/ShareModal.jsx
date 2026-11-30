import React, { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { Copy, Check, ExternalLink, X, Sparkles, Share2 } from 'lucide-react';
import { soundEffects } from '../services/audioEngine';

export default function ShareModal({ project, shareUrl, onClose, onOpenSurpriseView }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    soundEffects.playGiftOpen();
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      background: 'rgba(5, 2, 12, 0.82)',
      backdropFilter: 'blur(8px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
      padding: '16px',
    }}>
      <div className="glass-panel" style={{
        maxWidth: '520px',
        width: '100%',
        padding: '32px',
        maxHeight: 'calc(100vh - 32px)',
        overflowY: 'auto',
        position: 'relative',
        boxShadow: '0 25px 70px rgba(0, 0, 0, 0.7), 0 0 40px var(--accent-pink-glow)',
        border: '1px solid rgba(247, 201, 107, 0.3)',
      }}>
        {/* Close Button */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
            background: 'rgba(255, 255, 255, 0.1)',
            border: 'none',
            color: '#fff',
            width: '32px',
            height: '32px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
          }}
        >
          <X size={18} />
        </button>

        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <div className="badge badge-gold" style={{ marginBottom: '10px' }}>
            <Sparkles size={13} /> Your Surprise is Ready!
          </div>
          <h2 style={{ fontSize: '26px', fontWeight: 800, margin: '4px 0 8px' }} className="gradient-text-magic">
            Share the Birthday Magic ✨
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>
            Send this link or QR code to <strong>{project.personName}</strong>. They’ll tap a gift box to reveal the surprise!
          </p>
        </div>

        {/* QR Code Container */}
        <div style={{
          background: '#ffffff',
          padding: '16px',
          borderRadius: '20px',
          width: 'fit-content',
          margin: '0 auto 20px',
          boxShadow: '0 8px 30px rgba(0, 0, 0, 0.5)',
        }}>
          <QRCodeSVG
            value={shareUrl}
            size={180}
            level="H"
            includeMargin={true}
          />
        </div>

        <p style={{ textAlign: 'center', fontSize: '12px', color: 'var(--text-dim)', margin: '0 0 20px' }}>
          📱 Point any phone camera at the QR code to reveal the gift and surprise link
        </p>

        {/* Shareable URL Box */}
        <div style={{
          display: 'flex',
          gap: '8px',
          background: 'rgba(12, 6, 24, 0.8)',
          border: '1px solid rgba(255, 255, 255, 0.14)',
          borderRadius: '14px',
          padding: '6px 6px 6px 14px',
          alignItems: 'center',
          marginBottom: '20px',
        }}>
          <input
            type="text"
            readOnly
            value={shareUrl}
            style={{
              background: 'transparent',
              border: 'none',
              color: '#fff',
              fontSize: '13px',
              fontFamily: 'monospace',
              width: '100%',
              outline: 'none',
            }}
          />
          <button
            onClick={handleCopy}
            className="btn-primary"
            style={{
              padding: '8px 16px',
              fontSize: '13px',
              fontWeight: 700,
              whiteSpace: 'nowrap',
              borderRadius: '10px',
            }}
          >
            {copied ? (
              <>
                <Check size={14} /> Copied!
              </>
            ) : (
              <>
                <Copy size={14} /> Copy Link
              </>
            )}
          </button>
        </div>

        <a
          href={`https://wa.me/?text=${encodeURIComponent(`A birthday surprise for you 🎁 ${shareUrl}`)}`}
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
            marginBottom: '16px',
          }}
        >
          <Share2 size={16} /> Send on WhatsApp
        </a>

        {/* Test Recipient View Action */}
        <button
          onClick={onOpenSurpriseView}
          className="btn-gold"
          style={{
            width: '100%',
            padding: '14px',
            fontSize: '15px',
            fontWeight: 800,
            borderRadius: '14px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            border: 'none',
            cursor: 'pointer',
          }}
        >
          <ExternalLink size={16} /> Open Recipient Surprise Page
        </button>
      </div>
    </div>
  );
}
