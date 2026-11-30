import React from 'react';
import { Sparkles, Gift, Home, Play, RefreshCw } from 'lucide-react';

export default function Header({ currentView, onGoHome, onGoCreate, onGoDemo, onReset }) {
  return (
    <header className="app-header" style={{
      padding: '20px 0 16px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: '16px',
      position: 'relative',
      zIndex: 20,
    }}>
      {/* Brand Logo */}
      <div
        style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}
        onClick={onGoHome}
        title="Go to Home"
      >
        <div style={{
          width: '44px',
          height: '44px',
          borderRadius: '14px',
          background: 'linear-gradient(135deg, #ff6b9d, #fbbf24)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 8px 24px rgba(255, 107, 157, 0.4)',
        }}>
          <Gift size={24} color="#030014" strokeWidth={2.4} />
        </div>
        <div>
          <div style={{ fontSize: '22px', fontWeight: 800, margin: 0, letterSpacing: '-0.5px' }} className="magic-text">
            Birthday Wishers ✨
          </div>
          <div style={{ margin: 0, fontSize: '11px', color: 'var(--text-muted)' }}>
            Interactive Digital Birthday Surprises
          </div>
        </div>
      </div>

      {/* Nav Tabs */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
        <button
          type="button"
          onClick={onGoHome}
          style={{
            background: currentView === 'home' ? 'rgba(255, 255, 255, 0.15)' : 'transparent',
            border: currentView === 'home' ? '1px solid rgba(255, 255, 255, 0.25)' : '1px solid transparent',
            color: currentView === 'home' ? '#fff' : 'var(--text-muted)',
            borderRadius: '999px',
            padding: '7px 16px',
            fontSize: '13px',
            fontWeight: 700,
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            transition: 'all 0.2s',
          }}
        >
          <Home size={14} /> Home
        </button>

        <button
          type="button"
          onClick={onGoCreate}
          style={{
            background: currentView === 'create' ? 'rgba(251, 191, 36, 0.15)' : 'transparent',
            border: currentView === 'create' ? '1px solid rgba(251, 191, 36, 0.4)' : '1px solid transparent',
            color: currentView === 'create' ? 'var(--gold)' : 'var(--text-muted)',
            borderRadius: '999px',
            padding: '7px 16px',
            fontSize: '13px',
            fontWeight: 700,
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            transition: 'all 0.2s',
          }}
        >
          <Sparkles size={14} /> Create Surprise
        </button>

        <button
          type="button"
          onClick={onGoDemo}
          style={{
            background: 'rgba(255, 107, 157, 0.12)',
            border: '1px solid rgba(255, 107, 157, 0.35)',
            color: 'var(--pink)',
            borderRadius: '999px',
            padding: '7px 16px',
            fontSize: '13px',
            fontWeight: 700,
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            transition: 'all 0.2s',
          }}
        >
          <Play size={13} fill="currentColor" /> Live Demo
        </button>
      </div>
    </header>
  );
}
