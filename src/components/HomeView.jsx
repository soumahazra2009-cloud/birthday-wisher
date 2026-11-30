import React, { useState } from 'react';
import { Sparkles, Gift, Flame, Cake, Heart, QrCode, ArrowRight, Play, CheckCircle2, Star, ShieldCheck, Palette, Music, Image as ImageIcon, MessageCircle, HelpCircle } from 'lucide-react';
import confetti from 'canvas-confetti';
import { soundEffects } from '../services/audioEngine';

const THEMES_SHOWCASE = [
  {
    id: 'cinematic',
    name: 'Cinematic',
    tag: 'Movie Magic',
    color: '#fbbf24',
    bg: 'linear-gradient(135deg, #1b122c, #0a0514)',
    desc: '21:9 letterbox movie framing, golden dust particles, and dramatic director scene cuts.',
    previewImg: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?w=600&auto=format&fit=crop&q=80',
    sampleTitle: 'The Opening Scene ✨',
    sampleCaption: 'Every great blockbuster starts with a legendary hero.'
  },
  {
    id: 'memories',
    name: 'Memories Polaroid',
    tag: 'Vintage Nostalgia',
    color: '#ff9ebb',
    bg: 'linear-gradient(135deg, #2b1424, #180914)',
    desc: 'Authentic tilted polaroids with washi tape, warm sunset glow, and heartfelt scrapbook notes.',
    previewImg: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=600&auto=format&fit=crop&q=80',
    sampleTitle: 'Pure Unfiltered Joy 📸',
    sampleCaption: 'Some memories are forever stamped into the scrapbook of our hearts.'
  },
  {
    id: 'luxury',
    name: 'Luxury 24K Gold',
    tag: 'Royal Elegance',
    color: '#ffd700',
    bg: 'linear-gradient(135deg, #1f1a0d, #080603)',
    desc: 'Royal velvet aesthetic, ornate gilded gold filigree borders, and imperial typography.',
    previewImg: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=600&auto=format&fit=crop&q=80',
    sampleTitle: 'A Royal Celebration ⚜️',
    sampleCaption: 'Fit for someone whose grace and elegance outshines 24K gold.'
  },
  {
    id: 'pastel',
    name: 'Cute Pastel Candy',
    tag: 'Sweet & Whimsical',
    color: '#38bdf8',
    bg: 'linear-gradient(135deg, #14213d, #091324)',
    desc: 'Cotton candy pink, mint, and lilac cards with floating hearts and playful bubbly lettering.',
    previewImg: 'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?w=600&auto=format&fit=crop&q=80',
    sampleTitle: 'Sweetest Human Alive 🍬',
    sampleCaption: 'Sending you endless rainbows, candy sprinkles, and giant hugs!'
  },
  {
    id: 'party',
    name: 'Party Fiesta',
    tag: 'Neon Club Vibe',
    color: '#ff2a8d',
    bg: 'linear-gradient(135deg, #240c2e, #0f0314)',
    desc: 'Cyber neon pink & laser cyan strobe lights, disco balloons, and high-energy party poppers.',
    previewImg: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?w=600&auto=format&fit=crop&q=80',
    sampleTitle: 'Turn Up the Bass! ⚡',
    sampleCaption: 'The official countdown to the wildest, happiest birthday of the decade.'
  }
];

const REVIEWS = [
  {
    name: "Emily R.",
    role: "Created for Best Friend",
    stars: 5,
    text: "She literally cried tears of joy when she blew out the candle on her phone and saw our photos scrolling down with music! The best birthday gesture ever."
  },
  {
    name: "Daniel K.",
    role: "Created for Girlfriend",
    stars: 5,
    text: "The 'Memory of the Day You Were Born' section was so clever and touching. She couldn't stop screenshotting and sharing the flirty quotes with her friends!"
  },
  {
    name: "Aisha M.",
    role: "Created for Sister",
    stars: 5,
    text: "I sent the QR code on a physical birthday card. When she scanned it, the 3D unboxing and cake cutting blew everyone away. 10/10 recommended!"
  }
];

const FAQS = [
  {
    q: "Does the birthday person need an app or account to open it?",
    a: "No! It opens seamlessly in any mobile or desktop web browser directly via your unique link or QR code."
  },
  {
    q: "How does the interactive candle and cake cutting work?",
    a: "Your recipient taps the screen to blow out the flickering candle (triggering smoke & confetti) and then slices the birthday cake with a golden knife to reveal their scroll story!"
  },
  {
    q: "Can I customize the quotes, messages, and music?",
    a: "Yes! Every single photo has its own customizable story caption, flirty lines can be personalized or shuffled, and you can choose from celebratory music tracks."
  }
];

export default function HomeView({ onStartCreate, onOpenDemo, onSelectThemeDemo }) {
  const [activeTheme, setActiveTheme] = useState('cinematic');
  const [teaserUnboxed, setTeaserUnboxed] = useState(false);

  const handleTeaserClick = () => {
    soundEffects.playGiftOpen();
    confetti({
      particleCount: 50,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#ff6b9d', '#fbbf24', '#c084fc', '#38bdf8'],
    });
    setTeaserUnboxed(true);
  };

  return (
    <div style={{ paddingBottom: '80px' }}>
      {/* HERO SECTION */}
      <section style={{
        textAlign: 'center',
        padding: '50px 16px 40px',
        maxWidth: '920px',
        margin: '0 auto',
        position: 'relative',
        zIndex: 10,
      }}>
        {/* Eyebrow Badge */}
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          background: 'rgba(251, 191, 36, 0.12)',
          border: '1px solid rgba(251, 191, 36, 0.35)',
          borderRadius: '999px',
          padding: '6px 18px',
          marginBottom: '20px',
          boxShadow: '0 4px 20px rgba(251, 191, 36, 0.15)',
        }}>
          <Sparkles size={14} color="#fbbf24" />
          <span style={{ fontSize: '13px', fontWeight: 700, color: '#fbbf24', letterSpacing: '0.3px' }}>
            The #1 Free Interactive Birthday Surprise Platform
          </span>
        </div>

        {/* Hero Title */}
        <h1 style={{
          fontFamily: 'var(--f-display)',
          fontSize: 'clamp(2.6rem, 7vw, 4.8rem)',
          lineHeight: 1.08,
          fontWeight: 800,
          margin: '0 0 20px',
        }} className="magic-text">
          Turn Precious Memories into an Unforgettable Birthday Surprise ✨
        </h1>

        {/* Hero Subtitle */}
        <p style={{
          fontSize: 'clamp(1.05rem, 3vw, 1.35rem)',
          lineHeight: 1.6,
          color: 'var(--text-muted)',
          maxWidth: '680px',
          margin: '0 auto 36px',
          fontFamily: 'var(--f-body)',
        }}>
          Create an interactive 3D gift unbox, cake candle blowing, cake slicing ceremony, and an emotional memory photo scroll in seconds. Share instantly as a link & QR code!
        </p>

        {/* Call to Actions */}
        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '44px' }}>
          <button
            type="button"
            onClick={onStartCreate}
            className="btn-primary"
            style={{
              padding: '16px 36px',
              fontSize: '17px',
              fontWeight: 800,
              borderRadius: '999px',
              boxShadow: '0 10px 35px rgba(255, 107, 157, 0.45)',
            }}
          >
            <Sparkles size={19} /> Create a Birthday Surprise (Free)
          </button>

          <button
            type="button"
            onClick={onOpenDemo}
            className="btn-secondary"
            style={{
              padding: '16px 30px',
              fontSize: '16px',
              fontWeight: 700,
              borderRadius: '999px',
              background: 'rgba(255, 255, 255, 0.08)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
            }}
          >
            <Play size={17} fill="currentColor" /> Watch Live Demo Experience
          </button>
        </div>

        {/* Value Prop Feature Pills */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '12px',
          flexWrap: 'wrap',
          fontSize: '13px',
          color: '#e2d5f3',
        }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: 'rgba(255, 255, 255, 0.05)', padding: '6px 14px', borderRadius: '999px', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
            <Gift size={14} color="#ff6b9d" /> 3D Gift Box Reveal
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: 'rgba(255, 255, 255, 0.05)', padding: '6px 14px', borderRadius: '999px', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
            <Flame size={14} color="#fbbf24" /> Tap to Blow Candle
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: 'rgba(255, 255, 255, 0.05)', padding: '6px 14px', borderRadius: '999px', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
            <Cake size={14} color="#c084fc" /> Interactive Cake Slice
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: 'rgba(255, 255, 255, 0.05)', padding: '6px 14px', borderRadius: '999px', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
            <QrCode size={14} color="#38bdf8" /> Instant QR Code Share
          </span>
        </div>
      </section>

      {/* INTERACTIVE MINI TEASER SHOWCASE */}
      <section style={{
        maxWidth: '820px',
        margin: '20px auto 60px',
        padding: '0 16px',
        position: 'relative',
        zIndex: 10,
      }}>
        <div className="glass-panel" style={{
          padding: '40px 24px',
          textAlign: 'center',
          border: '1.5px solid rgba(251, 191, 36, 0.35)',
          background: 'linear-gradient(135deg, rgba(22, 12, 38, 0.85) 0%, rgba(32, 16, 52, 0.9) 100%)',
          boxShadow: '0 25px 70px rgba(0, 0, 0, 0.7), 0 0 40px rgba(251, 191, 36, 0.15)',
          position: 'relative',
          overflow: 'hidden',
        }}>
          <span className="badge badge-gold" style={{ marginBottom: '14px' }}>
            Interactive Demo Teaser
          </span>

          <h3 style={{
            fontFamily: 'var(--f-display)',
            fontSize: 'clamp(1.5rem, 4vw, 2.2rem)',
            color: '#fff',
            margin: '0 0 10px',
          }}>
            {!teaserUnboxed ? "Tap the Box Below to Feel the Magic ✨" : "Surprise Unwrapped! 🎉"}
          </h3>

          <p style={{ color: 'var(--text-muted)', fontSize: '14px', maxWidth: '480px', margin: '0 auto 28px' }}>
            {!teaserUnboxed
              ? "See how your recipient experiences the unboxing when they open your custom surprise link."
              : "Next comes the birthday wish candle, cake cutting, and memory photo scroll story!"}
          </p>

          {!teaserUnboxed ? (
            <div
              className="bw-gift-box"
              onClick={handleTeaserClick}
              style={{ display: 'inline-block', margin: '0 auto' }}
              title="Click to unwrap!"
            >
              <div className="bw-gift-glow" />
              <div style={{
                width: '160px',
                height: '46px',
                background: 'linear-gradient(135deg, rgb(251, 191, 36), rgb(251, 113, 133), rgb(255, 107, 157))',
                borderRadius: '10px 10px 4px 4px',
                margin: '0 auto -3px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                zIndex: 2,
              }}>
                <span style={{ fontSize: '2rem', position: 'relative', top: '-18px' }}>🎀</span>
              </div>
              <div style={{
                width: '160px',
                height: '110px',
                background: 'linear-gradient(135deg, rgb(255, 107, 157) 0%, rgb(192, 132, 252) 55%, rgb(167, 139, 250) 100%)',
                borderRadius: '4px 4px 16px 16px',
                position: 'relative',
                overflow: 'hidden',
              }}>
                <div style={{ position: 'absolute', top: 0, bottom: 0, left: '50%', width: '14px', background: 'rgba(255, 255, 255, 0.3)', transform: 'translateX(-50%)' }} />
                <div style={{ position: 'absolute', left: 0, right: 0, top: '50%', height: '14px', background: 'rgba(255, 255, 255, 0.3)', transform: 'translateY(-50%)' }} />
              </div>
            </div>
          ) : (
            <div style={{ animation: 'scaleIn 0.5s ease' }}>
              <div style={{ fontSize: '3.6rem', marginBottom: '14px' }}>🎂✨🍰</div>
              <button
                type="button"
                onClick={onOpenDemo}
                className="btn-primary"
                style={{ padding: '12px 28px', fontSize: '15px', borderRadius: '999px' }}
              >
                Experience Full Scroll Story →
              </button>
            </div>
          )}
        </div>
      </section>

      {/* HOW THE MAGIC WORKS (3 SIMPLE STEPS) */}
      <section style={{
        maxWidth: '920px',
        margin: '0 auto 70px',
        padding: '0 16px',
        position: 'relative',
        zIndex: 10,
      }}>
        <div style={{ textAlign: 'center', marginBottom: '36px' }}>
          <span className="badge badge-pink" style={{ marginBottom: '8px' }}>
            Simple & Fast
          </span>
          <h2 style={{
            fontFamily: 'var(--f-display)',
            fontSize: 'clamp(1.8rem, 5vw, 2.8rem)',
            color: '#fff',
            margin: 0,
          }}>
            How to Use Birthday Wishers in 3 Steps
          </h2>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '20px',
        }}>
          {/* Step 1 */}
          <div className="glass-panel" style={{ padding: '28px', position: 'relative' }}>
            <div style={{
              width: '42px',
              height: '42px',
              borderRadius: '12px',
              background: 'rgba(251, 191, 36, 0.15)',
              color: 'var(--gold)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 800,
              fontSize: '18px',
              marginBottom: '16px',
              border: '1px solid rgba(251, 191, 36, 0.3)',
            }}>
              1
            </div>
            <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#fff', marginBottom: '8px' }}>
              Enter Details & Birth Date
            </h3>
            <p style={{ fontSize: '14px', color: 'var(--text-muted)', lineHeight: 1.5, margin: 0 }}>
              Provide their name and birth date to unlock nostalgic "Day You Were Born" facts, zodiac traits, and flirty charm lines.
            </p>
          </div>

          {/* Step 2 */}
          <div className="glass-panel" style={{ padding: '28px', position: 'relative' }}>
            <div style={{
              width: '42px',
              height: '42px',
              borderRadius: '12px',
              background: 'rgba(255, 107, 157, 0.15)',
              color: 'var(--pink)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 800,
              fontSize: '18px',
              marginBottom: '16px',
              border: '1px solid rgba(255, 107, 157, 0.3)',
            }}>
              2
            </div>
            <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#fff', marginBottom: '8px' }}>
              Add Photos (Optional)
            </h3>
            <p style={{ fontSize: '14px', color: 'var(--text-muted)', lineHeight: 1.5, margin: 0 }}>
              Add up to 10 photos for a memory story, or continue with a message-only surprise if you don't have photos.
            </p>
          </div>

          {/* Step 3 */}
          <div className="glass-panel" style={{ padding: '28px', position: 'relative' }}>
            <div style={{
              width: '42px',
              height: '42px',
              borderRadius: '12px',
              background: 'rgba(56, 189, 248, 0.15)',
              color: 'var(--cyan)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 800,
              fontSize: '18px',
              marginBottom: '16px',
              border: '1px solid rgba(56, 189, 248, 0.3)',
            }}>
              3
            </div>
            <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#fff', marginBottom: '8px' }}>
              Share Instant QR Code & Link
            </h3>
            <p style={{ fontSize: '14px', color: 'var(--text-muted)', lineHeight: 1.5, margin: 0 }}>
              Get a shareable WhatsApp link and a high-res scannable QR Code ready to print on birthday cards or send on mobile!
            </p>
          </div>
        </div>
      </section>

      {/* 5 DISTINCT THEMES SHOWCASE */}
      <section style={{
        maxWidth: '920px',
        margin: '0 auto 70px',
        padding: '0 16px',
        position: 'relative',
        zIndex: 10,
      }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <span className="badge badge-purple" style={{ marginBottom: '8px' }}>
            5 Completely Distinct Themes
          </span>
          <h2 style={{
            fontFamily: 'var(--f-display)',
            fontSize: 'clamp(1.8rem, 5vw, 2.8rem)',
            color: '#fff',
            margin: '0 0 10px',
          }}>
            Every Style is 100% Unique
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '14px', margin: 0 }}>
            No two themes look or feel the same. Pick the aesthetic that matches their personality.
          </p>
        </div>

        {/* Theme tabs */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '24px' }}>
          {THEMES_SHOWCASE.map((t) => (
            <button
              key={t.id}
              onClick={() => setActiveTheme(t.id)}
              style={{
                padding: '8px 18px',
                borderRadius: '999px',
                background: activeTheme === t.id ? 'rgba(255, 255, 255, 0.15)' : 'rgba(255, 255, 255, 0.04)',
                border: activeTheme === t.id ? `1.5px solid ${t.color}` : '1px solid rgba(255, 255, 255, 0.1)',
                color: activeTheme === t.id ? t.color : 'var(--text-muted)',
                fontWeight: 700,
                fontSize: '13px',
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
            >
              {t.name}
            </button>
          ))}
        </div>

        {/* Selected Theme Card & Live Mockup */}
        {(() => {
          const t = THEMES_SHOWCASE.find(item => item.id === activeTheme) || THEMES_SHOWCASE[0];
          return (
            <div style={{
              background: t.bg,
              border: `2px solid ${t.color}`,
              borderRadius: '24px',
              padding: '36px 28px',
              boxShadow: `0 20px 60px ${t.color}26`,
              transition: 'all 0.3s',
            }}>
              <div style={{ textAlign: 'center', marginBottom: '24px' }}>
                <span style={{
                  background: `${t.color}22`,
                  color: t.color,
                  border: `1px solid ${t.color}55`,
                  padding: '4px 14px',
                  borderRadius: '999px',
                  fontSize: '12px',
                  fontWeight: 800,
                  textTransform: 'uppercase',
                  display: 'inline-block',
                  marginBottom: '12px',
                }}>
                  {t.tag}
                </span>
                <h3 style={{ fontSize: '24px', fontWeight: 800, color: '#fff', margin: '0 0 10px' }}>
                  {t.name} Experience
                </h3>
                <p style={{ fontSize: '15px', color: '#e5dbf2', maxWidth: '520px', margin: '0 auto', lineHeight: 1.6 }}>
                  {t.desc}
                </p>
              </div>

              {/* Visual Card Preview Mockup */}
              <div style={{
                maxWidth: '560px',
                margin: '0 auto 28px',
                padding: '16px',
                borderRadius: t.id === 'pastel' ? '30px' : (t.id === 'memories' ? '12px' : '18px'),
                background: t.id === 'memories' ? '#fffdfa' : (t.id === 'pastel' ? '#fdf2f8' : 'rgba(0,0,0,0.5)'),
                color: (t.id === 'memories' || t.id === 'pastel') ? '#1e1b4b' : '#fff',
                border: t.id === 'luxury' ? '2px solid #ffd700' : (t.id === 'party' ? '2px solid #00f0ff' : '1px solid rgba(255,255,255,0.15)'),
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
                boxShadow: '0 12px 30px rgba(0,0,0,0.4)',
              }}>
                <img
                  src={t.previewImg}
                  alt={t.sampleTitle}
                  style={{
                    width: '110px',
                    height: '110px',
                    borderRadius: t.id === 'pastel' ? '22px' : (t.id === 'memories' ? '4px' : '12px'),
                    objectFit: 'cover',
                    flexShrink: 0,
                    border: t.id === 'memories' ? '6px solid #fff' : undefined,
                    boxShadow: t.id === 'memories' ? '0 4px 12px rgba(0,0,0,0.2)' : undefined,
                  }}
                />
                <div>
                  <div style={{ fontSize: '11px', fontWeight: 700, color: t.color, textTransform: 'uppercase', marginBottom: '4px' }}>
                    Photo Story Preview
                  </div>
                  <div style={{ fontSize: '16px', fontWeight: 800, marginBottom: '6px' }}>
                    {t.sampleTitle}
                  </div>
                  <div style={{ fontSize: '13px', opacity: 0.85, lineHeight: 1.4 }}>
                    "{t.sampleCaption}"
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'center', gap: '14px', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  onClick={onStartCreate}
                  className="btn-primary"
                  style={{ padding: '12px 28px', fontSize: '15px', borderRadius: '999px' }}
                >
                  <Sparkles size={16} /> Create in {t.name} Style
                </button>
                {onSelectThemeDemo && (
                  <button
                    type="button"
                    onClick={() => onSelectThemeDemo(t.id)}
                    className="btn-secondary"
                    style={{ padding: '12px 22px', fontSize: '14px', borderRadius: '999px' }}
                  >
                    <Play size={15} fill="currentColor" /> Preview {t.name} Demo
                  </button>
                )}
              </div>
            </div>
          );
        })()}
      </section>

      {/* REVIEWS & REACTIONS */}
      <section style={{
        maxWidth: '920px',
        margin: '0 auto 70px',
        padding: '0 16px',
        position: 'relative',
        zIndex: 10,
      }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <span className="badge badge-gold" style={{ marginBottom: '8px' }}>
            Loved by Thousands
          </span>
          <h2 style={{
            fontFamily: 'var(--f-display)',
            fontSize: 'clamp(1.8rem, 5vw, 2.8rem)',
            color: '#fff',
            margin: 0,
          }}>
            Real Birthday Reactions
          </h2>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '20px',
        }}>
          {REVIEWS.map((rev, i) => (
            <div key={i} className="glass-panel" style={{ padding: '24px' }}>
              <div style={{ display: 'flex', gap: '4px', marginBottom: '12px' }}>
                {[...Array(rev.stars)].map((_, s) => (
                  <Star key={s} size={15} color="#fbbf24" fill="#fbbf24" />
                ))}
              </div>
              <p style={{ fontSize: '14px', color: '#e5dbf2', lineHeight: 1.6, fontStyle: 'italic', marginBottom: '16px' }}>
                "{rev.text}"
              </p>
              <div>
                <div style={{ fontSize: '14px', fontWeight: 800, color: '#fff' }}>{rev.name}</div>
                <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{rev.role}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FREQUENTLY ASKED QUESTIONS */}
      <section style={{
        maxWidth: '820px',
        margin: '0 auto 70px',
        padding: '0 16px',
        position: 'relative',
        zIndex: 10,
      }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <span className="badge badge-pink" style={{ marginBottom: '8px' }}>
            Got Questions?
          </span>
          <h2 style={{
            fontFamily: 'var(--f-display)',
            fontSize: 'clamp(1.8rem, 5vw, 2.6rem)',
            color: '#fff',
            margin: 0,
          }}>
            Frequently Asked Questions
          </h2>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {FAQS.map((faq, idx) => (
            <div key={idx} className="glass-panel" style={{ padding: '20px 24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '16px', fontWeight: 700, color: '#fff', marginBottom: '8px' }}>
                <HelpCircle size={18} color="var(--pink)" />
                <span>{faq.q}</span>
              </div>
              <p style={{ fontSize: '14px', color: 'var(--text-muted)', lineHeight: 1.5, margin: '0 0 0 28px' }}>
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* FINAL BOTTOM CTA */}
      <section style={{
        textAlign: 'center',
        padding: '40px 16px',
        maxWidth: '720px',
        margin: '0 auto',
      }}>
        <div className="glass-panel" style={{
          padding: '44px 24px',
          background: 'linear-gradient(135deg, rgba(255, 107, 157, 0.12) 0%, rgba(251, 191, 36, 0.1) 100%)',
          border: '1px solid rgba(251, 191, 36, 0.35)',
          borderRadius: '30px',
        }}>
          <h2 style={{
            fontFamily: 'var(--f-display)',
            fontSize: 'clamp(2rem, 5vw, 3rem)',
            color: '#fff',
            margin: '0 0 12px',
          }}>
            Ready to Make Them Smile?
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '15px', marginBottom: '28px' }}>
            It takes less than 2 minutes to make someone's birthday unforgettable.
          </p>
          <button
            type="button"
            onClick={onStartCreate}
            className="btn-primary"
            style={{ padding: '16px 36px', fontSize: '17px', borderRadius: '999px' }}
          >
            <Sparkles size={18} /> Start Creating Now — It's Free
          </button>
        </div>
      </section>
    </div>
  );
}
