import React, { useState } from 'react';
import { Sparkles, ArrowLeft, Palette, Music, Gift, Flame, Cake, Image as ImageIcon } from 'lucide-react';
import { MUSIC_TRACKS, soundEffects } from '../services/audioEngine';

export default function Step5Generate({ formData, photos, template, selectedTrack, onGenerateLocal, onBack }) {
  const [isGenerating, setIsGenerating] = useState(false);
  const selectedTrackName = MUSIC_TRACKS.find((track) => track.id === selectedTrack)?.name || selectedTrack;

  const handleCreateClick = () => {
    soundEffects.playFanfare();
    setIsGenerating(true);

    setTimeout(() => {
      setIsGenerating(false);
      onGenerateLocal();
    }, 900);
  };

  return (
    <div className="glass-panel" style={{ padding: '32px' }}>
      <div style={{ marginBottom: '24px' }}>
        <div className="badge badge-gold" style={{ marginBottom: '10px' }}>
          <Sparkles size={13} /> Step 5: Final Review & Surprise Magic
        </div>
        <h2 style={{ fontSize: '26px', fontWeight: 800, margin: '4px 0 8px' }} className="gradient-text-magic">
          Ready to Craft Your Birthday Surprise!
        </h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '14px', lineHeight: 1.5 }}>
          Your surprise begins with an interactive 3D gift unbox, cake candle blowing, cake slicing, followed by an emotional scroll memory timeline & luxury wish letter.
        </p>
      </div>

      {/* Review Card */}
      <div style={{
        background: 'rgba(255, 255, 255, 0.03)',
        borderRadius: '18px',
        padding: '24px',
        border: '1px solid rgba(255, 255, 255, 0.08)',
        marginBottom: '28px',
      }}>
        <h3 style={{ fontSize: '16px', fontWeight: 700, color: 'var(--gold)', marginBottom: '16px' }}>
          Surprise Story Summary
        </h3>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '20px' }}>
          <div>
            <div style={{ fontSize: '12px', color: 'var(--text-dim)' }}>Birthday Star</div>
            <div style={{ fontSize: '17px', fontWeight: 700, color: '#fff' }}>{formData.personName || 'Special One'}</div>
            {formData.milestone && <div style={{ fontSize: '12px', color: 'var(--pink)' }}>{formData.milestone}</div>}
          </div>

          <div>
            <div style={{ fontSize: '12px', color: 'var(--text-dim)' }}>Style Theme</div>
            <div style={{ fontSize: '15px', fontWeight: 700, color: '#fff', textTransform: 'capitalize' }}>
              <Palette size={14} style={{ display: 'inline', marginRight: '4px' }} /> {template}
            </div>
          </div>

          <div>
            <div style={{ fontSize: '12px', color: 'var(--text-dim)' }}>Soundtrack</div>
            <div style={{ fontSize: '15px', fontWeight: 700, color: '#fff', textTransform: 'capitalize' }}>
              <Music size={14} style={{ display: 'inline', marginRight: '4px' }} /> {selectedTrackName}
            </div>
          </div>

          <div>
            <div style={{ fontSize: '12px', color: 'var(--text-dim)' }}>Memory Photos</div>
            <div style={{ fontSize: '15px', fontWeight: 700, color: '#34d399' }}>
              <ImageIcon size={14} style={{ display: 'inline', marginRight: '4px' }} /> {photos.length === 0 ? 'Message-only surprise' : `${photos.length} Photos Selected`}
            </div>
          </div>
        </div>

        {/* 4-Stage Surprise Flow Preview */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.04)',
          borderRadius: '14px',
          padding: '14px 18px',
          border: '1px solid rgba(251, 191, 36, 0.25)',
          marginBottom: '20px',
        }}>
          <div style={{ fontSize: '12px', color: 'var(--gold)', fontWeight: 700, marginBottom: '8px' }}>
            ✨ Interactive Surprise Sequence
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap', fontSize: '13px', color: '#f5f0ff' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
              <Gift size={14} color="var(--pink)" /> 1. Open Gift Box
            </span>
            <span>➔</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
              <Flame size={14} color="var(--gold)" /> 2. Blow Candle
            </span>
            <span>➔</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
              <Cake size={14} color="var(--purple)" /> 3. Cut Cake
            </span>
            <span>➔</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
              <Sparkles size={14} color="#34d399" /> {photos.length > 0 ? '4. Scroll Story & Photos' : '4. Read Birthday Story'}
            </span>
          </div>
        </div>

        {/* Message preview */}
        <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.08)', paddingTop: '14px', marginBottom: '16px' }}>
          <div style={{ fontSize: '12px', color: 'var(--text-dim)', marginBottom: '4px' }}>Wish Letter Message</div>
          <p style={{ fontSize: '14px', fontStyle: 'italic', color: '#e5dbf2', margin: 0 }}>
            "{formData.message || 'Happy Birthday! May your day be filled with joy and laughter!'}"
          </p>
          {formData.senderName && (
            <div style={{ fontSize: '12px', color: 'var(--gold)', marginTop: '4px', textAlign: 'right' }}>
              — {formData.senderName}
            </div>
          )}
        </div>

        {/* Photo Strip */}
        {photos.length > 0 && (
          <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.08)', paddingTop: '14px' }}>
            <div style={{ fontSize: '12px', color: 'var(--text-dim)', marginBottom: '10px' }}>
              Uploaded Photos ({photos.length})
            </div>
            <div style={{ display: 'flex', gap: '10px', overflowX: 'auto', paddingBottom: '6px' }}>
              {photos.map((p, i) => (
                <img
                  key={p.id || i}
                  src={p.url}
                  alt={`Photo ${i + 1}`}
                  style={{
                    width: '64px',
                    height: '64px',
                    borderRadius: '10px',
                    objectFit: 'cover',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    flexShrink: 0,
                  }}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Progress Box during generation */}
      {isGenerating && (
        <div style={{
          background: 'rgba(255, 255, 255, 0.05)',
          border: '1px solid var(--gold)',
          borderRadius: '16px',
          padding: '20px',
          textAlign: 'center',
          marginBottom: '24px',
        }}>
          <div style={{ fontSize: '16px', fontWeight: 700, color: 'var(--gold)', marginBottom: '8px' }}>
            ✨ Assembling Your Surprise Journey...
          </div>
          <p style={{ fontSize: '13px', color: 'var(--text-muted)', margin: 0 }}>
            Preparing the 3D gift box, cake candle, and memory scroll story...
          </p>
        </div>
      )}

      {/* Navigation & Action */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <button
          type="button"
          onClick={onBack}
          disabled={isGenerating}
          className="btn-secondary"
        >
          <ArrowLeft size={18} /> Back
        </button>

        <button
          type="button"
          onClick={handleCreateClick}
          disabled={isGenerating}
          className="btn-primary"
          style={{
            padding: '16px 36px',
            fontSize: '17px',
            fontWeight: 800,
          }}
        >
          <Sparkles size={20} />
          {isGenerating ? 'Launching Magic...' : 'Create Birthday Surprise ✨'}
        </button>
      </div>
    </div>
  );
}
