import React, { useState } from 'react';
import { User, Heart, Sparkles, ArrowRight, MessageSquareQuote, Calendar, Flame, Shuffle, RefreshCw } from 'lucide-react';
import { soundEffects } from '../services/audioEngine';
import { getBirthMemory } from '../services/birthMemory';

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

const FLIRTY_PRESET_SETS = [
  {
    vibe: "Are you tired? Because you've been running through my mind and looking effortlessly stunning all year long.",
    compliment: "Science confirms: 99% of your photos are a perfect 10/10, and the other 1% broke the camera.",
    aging: "Another year older, but somehow twice as gorgeous as last year. Explain yourself immediately.",
    promise: "My official birthday contract: I promise to steal 50% of your cake, take 200 candid photos of you, and always be your #1 fan."
  },
  {
    vibe: "If charm and good looks were a crime, you'd be serving a lifetime sentence with zero parole.",
    compliment: "You don't just light up a room; you make the sun look like it needs to step up its game.",
    aging: "Aged like the finest vintage champagne — sweet, intoxicating, and completely out of everyone's league.",
    promise: "Promise to always agree with you, cheer the loudest at your wins, and never let you celebrate alone."
  },
  {
    vibe: "I was going to get you the most beautiful gift in the world, but then I realized you already have a mirror.",
    compliment: "Your laugh is officially my favorite playlist. Warning: Highly addictive.",
    aging: "Leveling up like a queen today! The world is lucky to have your golden heart and fierce spirit.",
    promise: "Official promise: To hype you up in every outfit and eat as many slices of cake with you as possible."
  }
];

const INSPIRATION_PROMPTS = [
  "Happy Birthday to the one who brings sunshine wherever you go! May this year be as incredible as your heart.",
  "Cheers to another trip around the sun! Thank you for the endless memories, laughs, and late-night talks.",
  "To someone who makes the world brighter simply by being in it: Wishing you your happiest, most magical birthday yet!",
  "Happy Birthday! May your day be filled with endless cake, lots of love, and all the dreams you've been chasing."
];

export default function Step1Details({ formData, updateFormData, onNext }) {
  const [error, setError] = useState('');

  // Auto-calculated birth memory
  const birthMemory = getBirthMemory(
    formData.birthDay || '15',
    formData.birthMonth || 'August',
    formData.birthYear || '2000'
  );

  const handleNext = () => {
    if (!formData.personName.trim()) {
      setError("Please enter the birthday person's name to continue.");
      return;
    }
    setError('');
    soundEffects.playGiftOpen();
    onNext();
  };

  const applyPrompt = (prompt) => {
    updateFormData({ message: prompt });
    soundEffects.playGiftOpen();
  };

  const shuffleFlirtyLines = () => {
    const randomSet = FLIRTY_PRESET_SETS[Math.floor(Math.random() * FLIRTY_PRESET_SETS.length)];
    updateFormData({
      flirtyLine1: randomSet.vibe,
      flirtyLine2: randomSet.compliment,
      flirtyLine3: randomSet.aging,
      flirtyLine4: randomSet.promise,
    });
    soundEffects.playGiftOpen();
  };

  return (
    <div className="glass-panel step-details-panel" style={{ padding: '32px' }}>
      <div style={{ marginBottom: '24px' }}>
        <div className="badge badge-gold" style={{ marginBottom: '10px' }}>
          <Sparkles size={13} /> Step 1: Birthday Star & Date of Birth
        </div>
        <h2 style={{ fontSize: '26px', fontWeight: 800, margin: '4px 0 8px' }} className="gradient-text-magic">
          Personal Details & Flirty Story Lines
        </h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '14px', lineHeight: 1.5 }}>
          Enter their name and birth date to unlock nostalgic birth day memories, and customize the charming lines for their scroll story!
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
        {/* Name and Milestone */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '16px' }}>
          <div>
            <label className="input-label" htmlFor="personName">
              <span>Birthday Person's Name *</span>
              <span style={{ fontSize: '12px', color: 'var(--gold)' }}>Required</span>
            </label>
            <input
              id="personName"
              type="text"
              className="text-input"
              placeholder="e.g. Maya, Lucas, Sarah..."
              maxLength={50}
              value={formData.personName}
              onChange={(e) => {
                setError('');
                updateFormData({ personName: e.target.value });
              }}
              autoFocus
            />
          </div>

          <div>
            <label className="input-label" htmlFor="milestone">
              <span>Milestone / Age (Optional)</span>
              <span style={{ fontSize: '12px', color: 'var(--text-dim)' }}>e.g. 21st, 25th, Sweet 16</span>
            </label>
            <input
              id="milestone"
              type="text"
              className="text-input"
              placeholder="e.g. 21st Birthday ✨"
              maxLength={30}
              value={formData.milestone || ''}
              onChange={(e) => updateFormData({ milestone: e.target.value })}
            />
          </div>
        </div>

        {/* DATE OF BIRTH SELECTOR */}
        <div className="birth-date-panel" style={{
          background: 'rgba(251, 191, 36, 0.06)',
          border: '1px solid rgba(251, 191, 36, 0.3)',
          borderRadius: '18px',
          padding: '18px 20px',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px', flexWrap: 'wrap', gap: '8px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--gold)', fontWeight: 700, fontSize: '14px' }}>
              <Calendar size={18} />
              <span>Date of Birth (Unlocks "Memory of the Day You Were Born")</span>
            </div>
            <span style={{ fontSize: '12px', color: '#34d399', fontWeight: 600 }}>
              {birthMemory.zodiac.symbol} {birthMemory.zodiac.sign} · {birthMemory.dayOfWeek}
            </span>
          </div>

          <div className="birth-date-grid" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1.6fr) minmax(0, 1.2fr)', gap: '10px' }}>
            {/* Day */}
            <div>
              <label style={{ fontSize: '11px', color: 'var(--text-dim)', display: 'block', marginBottom: '4px' }}>Day</label>
              <select
                className="select-input"
                value={formData.birthDay || '15'}
                onChange={(e) => updateFormData({ birthDay: e.target.value })}
              >
                {Array.from({ length: 31 }, (_, i) => i + 1).map((d) => (
                  <option key={d} value={d} style={{ background: '#110822', color: '#fff' }}>
                    {d}
                  </option>
                ))}
              </select>
            </div>

            {/* Month */}
            <div>
              <label style={{ fontSize: '11px', color: 'var(--text-dim)', display: 'block', marginBottom: '4px' }}>Month</label>
              <select
                className="select-input"
                value={formData.birthMonth || 'August'}
                onChange={(e) => updateFormData({ birthMonth: e.target.value })}
              >
                {MONTHS.map((m) => (
                  <option key={m} value={m} style={{ background: '#110822', color: '#fff' }}>
                    {m}
                  </option>
                ))}
              </select>
            </div>

            {/* Year */}
            <div>
              <label style={{ fontSize: '11px', color: 'var(--text-dim)', display: 'block', marginBottom: '4px' }}>Year</label>
              <input
                type="number"
                min="1940"
                max="2026"
                className="text-input"
                placeholder="2000"
                value={formData.birthYear || '2000'}
                onChange={(e) => updateFormData({ birthYear: e.target.value })}
              />
            </div>
          </div>

          {/* Live Birth Memory Badge */}
          <div style={{ marginTop: '12px', fontSize: '12px', color: '#ffe4b5', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Sparkles size={14} color="var(--gold)" />
            <span>
              Born on a <strong>{birthMemory.dayOfWeek}</strong> · Over <strong>{birthMemory.daysOnEarth.toLocaleString()} days</strong> of spreading smiles on Earth!
            </span>
          </div>
        </div>

        {/* FLIRTY & CHARMING STORY LINES (EDITABLE BY USER) */}
        <div style={{
          background: 'rgba(255, 107, 157, 0.06)',
          border: '1px solid rgba(255, 107, 157, 0.3)',
          borderRadius: '18px',
          padding: '18px 20px',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px', flexWrap: 'wrap', gap: '8px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--pink)', fontWeight: 700, fontSize: '14px' }}>
              <Flame size={18} />
              <span>Flirty & Charming Story Lines (You Can Edit Any Line!)</span>
            </div>
            <button
              type="button"
              onClick={shuffleFlirtyLines}
              className="btn-secondary"
              style={{ padding: '4px 12px', fontSize: '11px', gap: '5px', borderRadius: '999px' }}
            >
              <Shuffle size={13} /> Shuffle Ideas
            </button>
          </div>

          <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '14px' }}>
            These charming lines appear throughout the long scroll story. Customize them to fit your friend, crush, or partner:
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div>
              <label style={{ fontSize: '11px', color: 'var(--gold)', fontWeight: 700, display: 'block', marginBottom: '4px' }}>
                1. The Magnetic Vibe Check
              </label>
              <input
                type="text"
                className="text-input"
                value={formData.flirtyLine1 || "Are you tired? Because you've been running through my mind and looking effortlessly stunning all year long."}
                onChange={(e) => updateFormData({ flirtyLine1: e.target.value })}
              />
            </div>

            <div>
              <label style={{ fontSize: '11px', color: 'var(--pink)', fontWeight: 700, display: 'block', marginBottom: '4px' }}>
                2. The Photo Compliment
              </label>
              <input
                type="text"
                className="text-input"
                value={formData.flirtyLine2 || "Science confirms: 99% of your photos are a perfect 10/10, and the other 1% broke the camera."}
                onChange={(e) => updateFormData({ flirtyLine2: e.target.value })}
              />
            </div>

            <div>
              <label style={{ fontSize: '11px', color: 'var(--purple)', fontWeight: 700, display: 'block', marginBottom: '4px' }}>
                3. The Age & Glow-up Line
              </label>
              <input
                type="text"
                className="text-input"
                value={formData.flirtyLine3 || "Another year older, but somehow twice as gorgeous as last year. Explain yourself immediately."}
                onChange={(e) => updateFormData({ flirtyLine3: e.target.value })}
              />
            </div>

            <div>
              <label style={{ fontSize: '11px', color: '#38bdf8', fontWeight: 700, display: 'block', marginBottom: '4px' }}>
                4. The Birthday Contract / Pinky Promise
              </label>
              <input
                type="text"
                className="text-input"
                value={formData.flirtyLine4 || "My official birthday contract: I promise to steal 50% of your cake, take 200 candid photos of you, and always be your #1 fan."}
                onChange={(e) => updateFormData({ flirtyLine4: e.target.value })}
              />
            </div>
          </div>
        </div>

        {/* Sender Name */}
        <div>
          <label className="input-label" htmlFor="senderName">
            <span>Your Name / From (Optional)</span>
            <span style={{ fontSize: '12px', color: 'var(--text-dim)' }}>Shown on the final wish letter</span>
          </label>
          <input
            id="senderName"
            type="text"
            className="text-input"
            placeholder="e.g. From Sarah, Your Secret Admirer, The Dream Team..."
            maxLength={60}
            value={formData.senderName || ''}
            onChange={(e) => updateFormData({ senderName: e.target.value })}
          />
        </div>

        {/* Personal Message */}
        <div>
          <div className="input-label">
            <span>Heartfelt Wish Letter</span>
            <span style={{ fontSize: '12px', color: formData.message.length > 250 ? 'var(--pink)' : 'var(--text-dim)' }}>
              {formData.message.length} / 400 characters
            </span>
          </div>
          <textarea
            className="textarea-input"
            rows={4}
            maxLength={400}
            placeholder="Write words that make them smile, cry happy tears, or remember your favorite shared moments..."
            value={formData.message}
            onChange={(e) => updateFormData({ message: e.target.value })}
          />
        </div>

        {/* Quick Inspiration Prompts */}
        <div style={{ background: 'rgba(255, 255, 255, 0.03)', padding: '16px', borderRadius: '14px', border: '1px solid rgba(255, 255, 255, 0.06)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', fontWeight: 700, color: 'var(--gold)', marginBottom: '10px' }}>
            <MessageSquareQuote size={15} /> Need inspiration? Click to insert:
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {INSPIRATION_PROMPTS.map((prompt, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => applyPrompt(prompt)}
                style={{
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  borderRadius: '10px',
                  padding: '8px 12px',
                  color: 'var(--text-muted)',
                  fontSize: '12px',
                  textAlign: 'left',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                }}
                onMouseOver={(e) => e.currentTarget.style.borderColor = 'var(--pink)'}
                onMouseOut={(e) => e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.08)'}
              >
                "{prompt}"
              </button>
            ))}
          </div>
        </div>

        {error && (
          <div style={{
            background: 'rgba(255, 42, 141, 0.15)',
            border: '1px solid rgba(255, 42, 141, 0.4)',
            color: '#ff94c2',
            padding: '12px 16px',
            borderRadius: '12px',
            fontSize: '14px',
            fontWeight: 600,
          }}>
            {error}
          </div>
        )}

        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '10px' }}>
          <button
            onClick={handleNext}
            className="btn-primary"
            style={{ width: 'auto', minWidth: '180px' }}
          >
            Next: Add Photos <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
