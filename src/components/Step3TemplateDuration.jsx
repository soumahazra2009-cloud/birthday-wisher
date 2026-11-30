import React from 'react';
import { Palette, Film, Sparkles, Heart, PartyPopper, Crown, ArrowLeft, ArrowRight, Check, Compass } from 'lucide-react';
import { soundEffects } from '../services/audioEngine';

const TEMPLATES = [
  {
    id: 'cinematic',
    name: 'Cinematic',
    icon: Film,
    tagline: 'Letterbox framing, dramatic dark gold glow, and cinematic particle dust',
    badge: 'Popular',
    accentColor: '#fbbf24',
    gradient: 'linear-gradient(135deg, #1b122c, #2d1847)',
  },
  {
    id: 'memories',
    name: 'Memories',
    icon: Heart,
    tagline: 'Polaroid style photo cards, warm sunset tones, and nostalgic gentle bokeh',
    badge: 'Heartfelt',
    accentColor: '#ff9ebb',
    gradient: 'linear-gradient(135deg, #2b1424, #3d1c31)',
  },
  {
    id: 'luxury',
    name: 'Luxury Gold',
    icon: Crown,
    tagline: '24k gold gilded borders, regal serif typography, and obsidian elegance',
    badge: 'Premium',
    accentColor: '#ffd700',
    gradient: 'linear-gradient(135deg, #1f1a0d, #332711)',
  },
  {
    id: 'pastel',
    name: 'Cute Pastel',
    icon: Sparkles,
    tagline: 'Floating pastel balloons, playful typography, and soft candy glow',
    badge: 'Sweet',
    accentColor: '#38bdf8',
    gradient: 'linear-gradient(135deg, #14213d, #1c2e4a)',
  },
  {
    id: 'party',
    name: 'Party Fiesta',
    icon: PartyPopper,
    tagline: 'High-energy neon disco lasers, electric pink & cyan balloons, and confetti poppers',
    badge: 'Festive',
    accentColor: '#ff2a8d',
    gradient: 'linear-gradient(135deg, #240c2e, #3d124c)',
  },
];

const PACING_OPTIONS = [
  { id: 'smooth', title: 'Smooth & Emotional', desc: 'Gentle scroll pacing with rich photo highlights' },
  { id: 'festive', title: 'Festive & Energetic', desc: 'Balloons, confetti pops, and vibrant memory cards' },
  { id: 'royal', title: 'Grand Milestone', desc: 'Regal serif typography and golden wax-sealed letter' },
];

export default function Step3TemplateDuration({ template, setTemplate, onNext, onBack }) {
  const handleSelectTemplate = (id) => {
    setTemplate(id);
    soundEffects.playGiftOpen();
  };

  return (
    <div className="glass-panel" style={{ padding: '32px' }}>
      <div style={{ marginBottom: '28px' }}>
        <div className="badge badge-gold" style={{ marginBottom: '10px' }}>
          <Palette size={13} /> Step 3: Visual Theme & Styling
        </div>
        <h2 style={{ fontSize: '26px', fontWeight: 800, margin: '4px 0 8px' }} className="gradient-text-magic">
          Choose a Surprise Theme Style
        </h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '14px', lineHeight: 1.5 }}>
          Pick the visual mood for the interactive gift box, cake celebration, and scroll memory timeline.
        </p>
      </div>

      {/* Template Selection */}
      <div style={{ marginBottom: '32px' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '14px',
        }}>
          {TEMPLATES.map((tmpl) => {
            const Icon = tmpl.icon;
            const isSelected = template === tmpl.id;

            return (
              <div
                key={tmpl.id}
                onClick={() => handleSelectTemplate(tmpl.id)}
                style={{
                  background: tmpl.gradient,
                  border: isSelected ? `2px solid ${tmpl.accentColor}` : '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '18px',
                  padding: '18px',
                  cursor: 'pointer',
                  position: 'relative',
                  transition: 'all 0.25s ease',
                  boxShadow: isSelected ? `0 10px 30px ${tmpl.accentColor}33` : 'none',
                  transform: isSelected ? 'translateY(-2px)' : 'none',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                  <div style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '10px',
                    background: `${tmpl.accentColor}22`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: tmpl.accentColor,
                  }}>
                    <Icon size={20} />
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <span style={{
                      fontSize: '10px',
                      fontWeight: 800,
                      textTransform: 'uppercase',
                      padding: '2px 8px',
                      borderRadius: '999px',
                      background: 'rgba(255, 255, 255, 0.1)',
                      color: tmpl.accentColor,
                    }}>
                      {tmpl.badge}
                    </span>
                    {isSelected && (
                      <div style={{
                        width: '20px',
                        height: '20px',
                        borderRadius: '50%',
                        background: tmpl.accentColor,
                        color: '#000',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}>
                        <Check size={12} strokeWidth={3} />
                      </div>
                    )}
                  </div>
                </div>

                <h4 style={{ fontSize: '17px', fontWeight: 700, margin: '0 0 6px', color: '#fff' }}>
                  {tmpl.name}
                </h4>
                <p style={{ fontSize: '12px', color: 'var(--text-muted)', lineHeight: 1.4, margin: 0 }}>
                  {tmpl.tagline}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Navigation */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <button
          type="button"
          onClick={onBack}
          className="btn-secondary"
        >
          <ArrowLeft size={18} /> Back
        </button>

        <button
          type="button"
          onClick={() => {
            soundEffects.playGiftOpen();
            onNext();
          }}
          className="btn-primary"
          style={{ width: 'auto', minWidth: '190px' }}
        >
          Next: Soundtrack <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
}
