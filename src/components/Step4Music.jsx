import React, { useState, useEffect } from 'react';
import { Music, Play, Square, Volume2, Sparkles, Check, ArrowLeft, ArrowRight, BellRing } from 'lucide-react';
import { globalMusicPlayer, MUSIC_TRACKS, soundEffects } from '../services/audioEngine';

export default function Step4Music({ selectedTrack, setSelectedTrack, sfxEnabled, setSfxEnabled, onNext, onBack }) {
  const [playingPreview, setPlayingPreview] = useState(null);

  // Stop preview when unmounting
  useEffect(() => {
    return () => {
      globalMusicPlayer.stop();
    };
  }, []);

  const togglePreview = (trackId) => {
    if (playingPreview === trackId) {
      globalMusicPlayer.stop();
      setPlayingPreview(null);
    } else {
      globalMusicPlayer.start(trackId);
      setPlayingPreview(trackId);
    }
  };

  const handleSelectTrack = (trackId) => {
    setSelectedTrack(trackId);
    soundEffects.playGiftOpen();
  };

  const testSfx = (type) => {
    if (type === 'gift') soundEffects.playGiftOpen();
    if (type === 'popper') soundEffects.playPop();
    if (type === 'fanfare') soundEffects.playFanfare();
  };

  return (
    <div className="glass-panel" style={{ padding: '32px' }}>
      <div style={{ marginBottom: '28px' }}>
        <div className="badge badge-cyan" style={{ marginBottom: '10px' }}>
          <Music size={13} /> Step 4: Music & Sound FX
        </div>
        <h2 style={{ fontSize: '26px', fontWeight: 800, margin: '4px 0 8px' }} className="gradient-text-magic">
          Select Soundtrack & Sound Effects
        </h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '14px', lineHeight: 1.5 }}>
          Music elevates the emotion of every memory. Choose a soundtrack to set the mood for your birthday surprise.
        </p>
      </div>

      {/* Music Tracks */}
      <div style={{ marginBottom: '32px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
          <h3 style={{ fontSize: '16px', fontWeight: 700, color: 'var(--accent-gold)' }}>
            1. Background Music
          </h3>
          <span style={{ fontSize: '12px', color: 'var(--text-dim)' }}>
            Click play to preview
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {MUSIC_TRACKS.map((track) => {
            const isSelected = selectedTrack === track.id;
            const isPreviewing = playingPreview === track.id;

            return (
              <div
                key={track.id}
                onClick={() => handleSelectTrack(track.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '16px 20px',
                  borderRadius: '16px',
                  background: isSelected 
                    ? 'linear-gradient(135deg, rgba(0, 240, 255, 0.12), rgba(157, 78, 221, 0.15))' 
                    : 'rgba(255, 255, 255, 0.03)',
                  border: isSelected 
                    ? '1.5px solid var(--accent-cyan)' 
                    : '1px solid rgba(255, 255, 255, 0.08)',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  flexWrap: 'wrap',
                  gap: '12px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      togglePreview(track.id);
                    }}
                    style={{
                      width: '42px',
                      height: '42px',
                      borderRadius: '50%',
                      background: isPreviewing ? 'var(--accent-pink)' : 'rgba(255, 255, 255, 0.1)',
                      color: isPreviewing ? '#fff' : 'var(--accent-cyan)',
                      border: 'none',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                      boxShadow: isPreviewing ? '0 0 16px var(--accent-pink)' : 'none',
                    }}
                    title={isPreviewing ? 'Stop Preview' : 'Play Preview'}
                  >
                    {isPreviewing ? <Square size={16} fill="#fff" /> : <Play size={18} fill="currentColor" />}
                  </button>

                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ fontWeight: 700, fontSize: '16px', color: '#fff' }}>{track.name}</span>
                      <span className="badge badge-gold" style={{ fontSize: '10px', padding: '1px 6px' }}>{track.tag}</span>
                    </div>
                    <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '2px' }}>
                      {track.genre} • {track.mood}
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                  {isSelected && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--accent-cyan)', fontSize: '13px', fontWeight: 700 }}>
                      <Check size={16} strokeWidth={3} /> Selected
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Sound Effects Toggles */}
      <div style={{
        background: 'rgba(255, 255, 255, 0.03)',
        padding: '20px',
        borderRadius: '16px',
        border: '1px solid rgba(255, 255, 255, 0.08)',
        marginBottom: '28px',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <BellRing size={18} color="var(--accent-gold)" />
            <span style={{ fontWeight: 700, fontSize: '15px', color: '#fff' }}>Interactive Sound Effects</span>
          </div>
          <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '13px', color: 'var(--text-muted)' }}>
            <input
              type="checkbox"
              checked={sfxEnabled}
              onChange={(e) => setSfxEnabled(e.target.checked)}
              style={{ accentColor: 'var(--accent-gold)', width: '16px', height: '16px' }}
            />
            Enable SFX
          </label>
        </div>

        <p style={{ fontSize: '12px', color: 'var(--text-dim)', marginBottom: '14px' }}>
          Test the sound effects that will play when the recipient taps and opens their gift box surprise:
        </p>

        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={() => testSfx('gift')}
            className="btn-secondary"
            style={{ fontSize: '12px', padding: '6px 12px' }}
          >
            🔊 Test Gift Box Chime
          </button>
          <button
            type="button"
            onClick={() => testSfx('popper')}
            className="btn-secondary"
            style={{ fontSize: '12px', padding: '6px 12px' }}
          >
            🎉 Test Party Popper
          </button>
          <button
            type="button"
            onClick={() => testSfx('fanfare')}
            className="btn-secondary"
            style={{ fontSize: '12px', padding: '6px 12px' }}
          >
            🎺 Test Joyous Fanfare
          </button>
        </div>
      </div>

      {/* Navigation */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <button
          type="button"
          onClick={() => {
            globalMusicPlayer.stop();
            onBack();
          }}
          className="btn-secondary"
        >
          <ArrowLeft size={18} /> Back
        </button>

        <button
          type="button"
          onClick={() => {
            globalMusicPlayer.stop();
            soundEffects.playGiftOpen();
            onNext();
          }}
          className="btn-primary"
          style={{ width: 'auto', minWidth: '190px' }}
        >
          Next: Review & Create <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
}
