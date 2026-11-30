import React from 'react';
import { User, Image, Palette, Music, Video, Check } from 'lucide-react';

const steps = [
  { id: 1, title: 'Details', icon: User, desc: 'Name & Message' },
  { id: 2, title: 'Photos', icon: Image, desc: 'Optional · max 10' },
  { id: 3, title: 'Style', icon: Palette, desc: 'Template & Length' },
  { id: 4, title: 'Music', icon: Music, desc: 'Soundtrack & SFX' },
  { id: 5, title: 'Create', icon: Video, desc: 'Review & Surprise' },
];

export default function StepIndicator({ currentStep, onStepClick, maxUnlockedStep }) {
  return (
    <div style={{ margin: '16px 0 28px' }}>
      <div className="step-indicator-grid" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(5, minmax(0, 1fr))',
        gap: '8px',
        alignItems: 'center',
      }}>
        {steps.map((s) => {
          const Icon = s.icon;
          const isActive = currentStep === s.id;
          const isCompleted = currentStep > s.id;
          const isClickable = s.id <= maxUnlockedStep;

          return (
            <button
              className="step-indicator-button"
              key={s.id}
              onClick={() => isClickable && onStepClick(s.id)}
              disabled={!isClickable}
              style={{
                background: isActive 
                  ? 'linear-gradient(135deg, rgba(255, 42, 141, 0.25), rgba(247, 201, 107, 0.2))' 
                  : (isCompleted ? 'rgba(56, 239, 125, 0.1)' : 'rgba(255, 255, 255, 0.04)'),
                border: isActive 
                  ? '1px solid var(--accent-gold)' 
                  : (isCompleted ? '1px solid rgba(56, 239, 125, 0.3)' : '1px solid rgba(255, 255, 255, 0.08)'),
                borderRadius: '16px',
                padding: '12px 8px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '6px',
                cursor: isClickable ? 'pointer' : 'not-allowed',
                opacity: isClickable ? 1 : 0.45,
                transition: 'all 0.25s ease',
                position: 'relative',
              }}
            >
              <div style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                background: isActive 
                  ? 'linear-gradient(135deg, var(--accent-pink), var(--accent-gold))' 
                  : (isCompleted ? '#38ef7d' : 'rgba(255, 255, 255, 0.1)'),
                color: (isActive || isCompleted) ? '#090514' : 'var(--text-muted)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 800,
                fontSize: '13px',
              }}>
                {isCompleted ? <Check size={16} strokeWidth={3} /> : <Icon size={16} />}
              </div>
              <div style={{ textAlign: 'center' }}>
                <div className="step-indicator-label" style={{
                  fontSize: '13px',
                  fontWeight: 700,
                  color: isActive ? '#fff' : (isCompleted ? '#bbf7d0' : 'var(--text-muted)'),
                  whiteSpace: 'nowrap',
                }}>
                  {s.title}
                </div>
                <div style={{
                  fontSize: '10px',
                  color: 'var(--text-dim)',
                  display: 'none',
                }}>
                  {s.desc}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
