import React, { useState, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import { Volume2, VolumeX, Share2, RotateCcw, ArrowLeft, ArrowDown, Sparkles, Heart, Gift, Flame, Cake, Calendar, PartyPopper, Film, Crown, Camera } from 'lucide-react';
import { globalMusicPlayer, soundEffects } from '../services/audioEngine';
import { getBirthMemory } from '../services/birthMemory';
import { getStoryForPhoto } from '../services/photoStories';

function getAgeFromBirthDate(dayValue, monthValue, yearValue) {
  const day = Number.parseInt(dayValue, 10);
  const year = Number.parseInt(yearValue, 10);
  const month = new Date(`${monthValue} 1, 2000`).getMonth();
  const birthDate = new Date(year, month, day);

  if (
    !Number.isInteger(day) ||
    !Number.isInteger(year) ||
    Number.isNaN(month) ||
    birthDate.getFullYear() !== year ||
    birthDate.getMonth() !== month ||
    birthDate.getDate() !== day
  ) {
    return 0;
  }

  const today = new Date();
  let age = today.getFullYear() - year;
  if (
    today.getMonth() < month ||
    (today.getMonth() === month && today.getDate() < day)
  ) {
    age -= 1;
  }
  return Math.max(0, age);
}

function BirthdayCake({ candlesBlown, age, cakeCut = false }) {
  const ageDigits = String(age).split('');
  const candleCount = ageDigits.length;

  return (
    <div className={`birthday-cake${cakeCut ? ' is-cut' : ''}`} aria-label={`Birthday cake with age ${age} shown on ${candleCount} numeral candle${candleCount === 1 ? '' : 's'}, ${candlesBlown ? 'blown out' : 'lit'}${cakeCut ? ' with a slice removed' : ''}`}>
      <div className="cake-candles" aria-hidden="true">
        {ageDigits.map((digit, index) => (
          <div className={`cake-candle ${candlesBlown ? 'is-blown' : ''}`} key={`${digit}-${index}`}>
            {!candlesBlown && <span className="cake-flame" />}
            {candlesBlown && <span className="cake-smoke" />}
            <span className="cake-candle-digit">{digit}</span>
          </div>
        ))}
      </div>
      <div className="cake-upper-tier">
        <div className="cake-upper-top">
          <div className="cake-cherries" aria-hidden="true">
            {Array.from({ length: 6 }, (_, index) => <span key={index} />)}
          </div>
        </div>
        <div className="cake-chocolate-drip" />
      </div>
      <div className="cake-lower-tier"><div className="cake-lower-drip" /></div>
      <div className="cake-cream-decorations" aria-hidden="true">
        {Array.from({ length: 6 }, (_, index) => <span key={index} />)}
      </div>
      {cakeCut && (
        <>
          <div className="cake-cut-gap" aria-hidden="true" />
          <div className="cake-slice-piece" aria-label="A slice of birthday cake">
            <span className="cake-slice-side" />
            <span className="cake-slice-chocolate" />
            <span className="cake-slice-cream" />
          </div>
        </>
      )}
      <div className="cake-board" />
    </div>
  );
}

export default function SurpriseView({
  project,
  onExit,
  onOpenShare,
  isPreparingShare = false,
  isRecipientView = false,
}) {
  // Sequence steps: 'gift' -> 'candle' -> 'cake' -> 'story'
  const [currentStep, setCurrentStep] = useState('gift');
  const [candleBlown, setCandleBlown] = useState(false);
  const [cakeCut, setCakeCut] = useState(false);
  const [isGiftOpening, setIsGiftOpening] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  const storyRef = useRef(null);

  const personName = project.personName || 'Special One';
  const milestone = project.milestone || 'Special Celebration';
  const message = project.message || 'May your birthday be filled with endless joy, magic, and unforgettable memories!';
  const senderName = project.senderName || '';
  const template = project.template || 'cinematic';
  const birthdayAge = getAgeFromBirthDate(
    project.birthDay || '15',
    project.birthMonth || 'August',
    project.birthYear || '2000'
  );
  const birthdayCandleCount = String(birthdayAge).length;

  const photos = Array.isArray(project.photos) ? project.photos : [];
  const giftPhotos = photos.filter((photo) =>
    photo && typeof (photo.url || photo.imageDataUrl) === 'string'
  );

  // Birthday Memory calculation from birth date
  const birthMemory = getBirthMemory(
    project.birthDay || '15',
    project.birthMonth || 'August',
    project.birthYear || '2000'
  );

  // Flirty customizable lines
  const flirtyLine1 = project.flirtyLine1 || "Are you tired? Because you've been running through my mind and looking effortlessly stunning all year long.";
  const flirtyLine2 = project.flirtyLine2 || "Science confirms: 99% of your photos are a perfect 10/10, and the other 1% broke the camera.";
  const flirtyLine3 = project.flirtyLine3 || "Another year older, but somehow twice as gorgeous as last year. Explain yourself immediately.";
  const flirtyLine4 = project.flirtyLine4 || "My official birthday contract: I promise to steal 50% of your cake, take 200 candid photos of you, and always be your #1 fan.";

  // Generate 60 starry points
  const stars = useRef(
    Array.from({ length: 60 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 1,
      duration: Math.random() * 3 + 2,
      delay: Math.random() * 3,
      opacity: Math.random() * 0.7 + 0.3,
    }))
  ).current;

  // Drifting festive balloons
  const floatingBalloons = useRef(
    Array.from({ length: 14 }, (_, i) => ({
      id: i,
      left: 5 + i * 7,
      color: ['#ff2a8d', '#ffd700', '#00f0ff', '#a855f7', '#ff60a8', '#38ef7d'][i % 6],
      speed: 12 + (i % 6) * 2.5,
      delay: (i % 7) * 2,
      rot: ((i % 5) - 2) * 8,
      size: 34 + (i % 4) * 8,
    }))
  ).current;

  // Audio Toggle
  const toggleMute = () => {
    if (isMuted) {
      setIsMuted(false);
      globalMusicPlayer.start(project.track || 'celebration');
    } else {
      setIsMuted(true);
      globalMusicPlayer.stop();
    }
  };

  // Trigger party popper confetti anywhere!
  const triggerPartyPopper = (x = 0.5, y = 0.5) => {
    soundEffects.playPop();
    confetti({
      particleCount: 50,
      spread: 75,
      origin: { x, y },
      colors: ['#ff6b9d', '#fbbf24', '#c084fc', '#38bdf8', '#ffffff', '#34d399'],
    });
  };

  // 1. STEP 1: OPEN THE GIFT
  const handleOpenGift = () => {
    if (isGiftOpening || currentStep !== 'gift') return;
    setIsGiftOpening(true);
    soundEffects.playGiftOpen();
    if (!isMuted) {
      globalMusicPlayer.start(project.track || 'celebration');
    }

    triggerPartyPopper(0.5, 0.5);

    const giftRevealDuration = isRecipientView && giftPhotos.length
      ? Math.max(4200, 2500 + giftPhotos.length * 480)
      : 4200;

    setTimeout(() => {
      setCurrentStep('candle');
    }, giftRevealDuration);
  };

  // 2. STEP 2: BLOW THE CANDLE
  const handleBlowCandle = () => {
    if (candleBlown) return;
    setCandleBlown(true);
    soundEffects.playFanfare();

    triggerPartyPopper(0.5, 0.45);

    setTimeout(() => {
      setCurrentStep('cake');
    }, 1300);
  };

  // 3. STEP 3: CUT THE CAKE
  const handleCutCake = () => {
    if (cakeCut || !candleBlown) return;
    setCakeCut(true);
    soundEffects.playGiftOpen();

    triggerPartyPopper(0.2, 0.5);
    setTimeout(() => triggerPartyPopper(0.8, 0.5), 200);
  };

  const handleContinueToStory = () => {
    setCurrentStep('story');
    setTimeout(() => {
      storyRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 500);
  };

  const handleRestart = () => {
    setCurrentStep('gift');
    setCandleBlown(false);
    setCakeCut(false);
    setIsGiftOpening(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const buntingLetters = ['H', 'A', 'P', 'P', 'Y', '🎂', 'B', 'I', 'R', 'T', 'H', 'D', 'A', 'Y', '✨'];
  const flagColors = ['#ff6b9d', '#fbbf24', '#c084fc', '#38bdf8', '#34d399', '#f43f5e', '#a855f7'];

  // Theme-specific styles & badges
  const getThemeBadge = () => {
    if (template === 'memories') return { text: 'Polaroid Memories Edition', color: '#ff9ebb', icon: Camera };
    if (template === 'luxury') return { text: '24K Royal Gold Edition', color: '#ffd700', icon: Crown };
    if (template === 'pastel') return { text: 'Cute Pastel Candy Edition', color: '#38bdf8', icon: Sparkles };
    if (template === 'party') return { text: 'Cyber Neon Fiesta Edition', color: '#ff2a8d', icon: PartyPopper };
    return { text: 'Cinematic Movie Edition', color: '#fbbf24', icon: Film };
  };

  const currentTheme = getThemeBadge();
  const ThemeIcon = currentTheme.icon;

  return (
    <div className={`pv-root${isRecipientView ? ' pv-recipient-view' : ''} theme-${template}${currentStep === 'story' ? ' pv-story-open' : ''}`}>
      {/* 1. Starfield Background */}
      <div className="starfield">
        {stars.map((s) => (
          <div
            key={s.id}
            className="star"
            style={{
              left: `${s.x}%`,
              top: `${s.y}%`,
              width: `${s.size}px`,
              height: `${s.size}px`,
              '--duration': `${s.duration}s`,
              '--delay': `${s.delay}s`,
              '--opacity': s.opacity,
            }}
          />
        ))}
      </div>

      {/* 2. Floating Ambient Glow Orbs */}
      <div className="orb-layer">
        <div style={{
          position: 'absolute',
          left: '8%',
          top: '15%',
          width: '340px',
          height: '340px',
          borderRadius: '50%',
          background: template === 'luxury'
            ? 'radial-gradient(circle, rgba(255, 215, 0, 0.1) 0%, transparent 70%)'
            : (template === 'party' ? 'radial-gradient(circle, rgba(0, 240, 255, 0.12) 0%, transparent 70%)' : 'radial-gradient(circle, rgba(255, 107, 157, 0.08) 0%, transparent 70%)'),
          animation: 'orbFloat 20s ease-in-out infinite',
          filter: 'blur(40px)',
        }} />
        <div style={{
          position: 'absolute',
          left: '85%',
          top: '10%',
          width: '320px',
          height: '320px',
          borderRadius: '50%',
          background: template === 'pastel'
            ? 'radial-gradient(circle, rgba(110, 231, 183, 0.1) 0%, transparent 70%)'
            : 'radial-gradient(circle, rgba(192, 132, 252, 0.09) 0%, transparent 70%)',
          animation: 'orbFloat 25s ease-in-out 4s infinite',
          filter: 'blur(40px)',
        }} />
      </div>

      <div className={`theme-effect-layer theme-effect-${template}`} aria-hidden="true">
        {Array.from({ length: 14 }, (_, index) => (
          <span
            className="theme-effect-particle"
            key={index}
            style={{
              left: `${(index * 37 + 8) % 100}%`,
              '--effect-size': `${12 + (index % 4) * 4}px`,
              '--effect-duration': `${18 + (index % 4) * 2}s`,
              '--effect-delay': `${-((index * 1.7) % 20)}s`,
            }}
          />
        ))}
      </div>

      {/* 3. Continuous Floating Balloons */}
      <div className="balloons-drift-layer">
        {floatingBalloons.map((b) => (
          <div
            key={b.id}
            className="drifting-balloon"
            onClick={(e) => {
              triggerPartyPopper(e.clientX / window.innerWidth, e.clientY / window.innerHeight);
            }}
            title="Tap to pop balloon! 🎈"
            style={{
              left: `${b.left}%`,
              '--speed': `${b.speed}s`,
              '--rot': `${b.rot}deg`,
              animationDelay: `${b.delay}s`,
            }}
          >
            <div className="drifting-balloon-body" style={{
              width: `${b.size}px`,
              height: `${b.size * 1.3}px`,
              background: `radial-gradient(circle at 35% 30%, #ffffff 0%, ${b.color} 55%, #000 100%)`,
              borderRadius: '50% 50% 50% 50% / 40% 40% 60% 60%',
              boxShadow: `inset 4px 5px 8px rgba(255, 255, 255, 0.4), inset -6px -9px 10px rgba(0, 0, 0, 0.32), 0 8px 20px ${b.color}66`,
              border: '1px solid rgba(255, 255, 255, 0.24)',
              position: 'relative',
            }}>
              <div style={{
                position: 'absolute',
                bottom: '-4px',
                left: '50%',
                transform: 'translateX(-50%)',
                width: '6px',
                height: '4px',
                background: b.color,
                borderRadius: '2px',
              }} />
              <svg className="balloon-string" viewBox="0 0 16 48" aria-hidden="true">
                <path d="M8 0 C8 10 14 14 10 23 S2 35 8 48" />
              </svg>
            </div>
          </div>
        ))}
      </div>

      {/* 4. Top Chrome Bar */}
      <div className="pv-chrome">
        <div className="pv-top-bar">
          {!isRecipientView && (
            <button type="button" onClick={onExit} className="pv-back-btn">
              <ArrowLeft size={14} /> ← Edit Surprise
            </button>
          )}

          {!isRecipientView && (
            <div className="pv-badge">
              <span className="pv-dot" />
              <ThemeIcon size={13} color={currentTheme.color} />
              <span>{currentTheme.text}</span>
            </div>
          )}

          <div
            onClick={toggleMute}
            className="bw-music-pill"
            title={isMuted ? 'Unmute Audio' : 'Mute Audio'}
          >
            <div className="music-waves">
              <span className="music-bar" />
              <span className="music-bar" />
              <span className="music-bar" />
              <span className="music-bar" />
            </div>
            {isMuted ? <VolumeX size={15} color="#ff6b9d" /> : <Volume2 size={15} color="#fbbf24" />}
          </div>
        </div>
      </div>

      {/* Floating Party Popper Button */}
      <button
        type="button"
        className="side-party-popper"
        onClick={(e) => triggerPartyPopper(0.85, 0.85)}
        title="Tap to pop party popper! 🎉"
      >
        🎉
      </button>

      {/* ========================================================
          STEP 1: OPEN THE GIFT BOX
      ======================================================== */}
      {currentStep === 'gift' && (
        <div className="interactive-stage-container">
          <div className="bw-rings">
            <span />
            <span />
            <span />
            <span />
          </div>

          <div style={{ maxWidth: '520px', marginBottom: '24px' }}>
            <p className="bw-eyebrow" style={{ fontSize: 'clamp(1.1rem, 3.5vw, 1.6rem)', marginBottom: '8px' }}>
              A little piece of magic for someone special ✨
            </p>
            <h2 style={{
              fontFamily: 'var(--f-display)',
              fontStyle: 'italic',
              fontSize: 'clamp(1.8rem, 6vw, 2.8rem)',
              color: '#ffe4b5',
              margin: '0 0 10px',
            }}>
              Surprise for {personName}!
            </h2>
            <p style={{
              fontFamily: 'var(--f-tap)',
              fontStyle: 'italic',
              fontSize: 'clamp(1.1rem, 3.5vw, 1.45rem)',
              color: 'var(--gold)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
            }}>
              <span style={{ animation: 'tapBounce 1.5s ease-in-out infinite', display: 'inline-block' }}>⏬👇</span>
              {isGiftOpening ? 'Your birthday cake is coming! 🎂' : 'Tap the gift to unwrap your surprise!'}
            </p>
          </div>

          {/* 3D Animated Gift Box */}
          <div
            className={`bw-gift-box ${isGiftOpening ? 'gift-opening' : ''}`}
            role="button"
            tabIndex={0}
            onClick={handleOpenGift}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                handleOpenGift();
              }
            }}
            aria-label="Tap to reveal your surprise"
          >
            <div className="bw-gift-glow" />
            <div className={`gift-box-art gift-box-${template}`}>
              <div className="gift-box-cavity" />
              <div className="gift-cake-emerge">
                <BirthdayCake candlesBlown={false} age={birthdayAge} />
              </div>
              {isRecipientView && isGiftOpening && giftPhotos.length > 0 && (
                <div className="gift-photo-pop-out" aria-hidden="true">
                  {giftPhotos.map((photo, index) => {
                    const delay = 0.85 + index * 0.36;
                    const tilt = ((index % 5) - 2) * 2;
                    const offset = (index - (giftPhotos.length - 1) / 2) * 10;

                    return (
                      <div
                        className="gift-photo-pop"
                        key={photo.id || photo.url || index}
                        style={{
                          '--photo-delay': `${delay}s`,
                          '--photo-sway-delay': `${delay + 1.2}s`,
                          '--photo-tilt': `${tilt}deg`,
                          '--photo-offset': `${offset}px`,
                          '--photo-bottom': `${index * 3}px`,
                          zIndex: index + 1,
                        }}
                      >
                        <div className="gift-photo-card">
                          <img src={photo.url || photo.imageDataUrl} alt="" draggable="false" />
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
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
          </div>
        </div>
      )}

      {/* ========================================================
          STEP 2: BLOW THE CANDLE
      ======================================================== */}
      {currentStep === 'candle' && (
        <div className="interactive-stage-container">
          <div className="candle-stage">
            <span className="badge badge-gold" style={{ marginBottom: '8px' }}>
              Step 2 of 3 · Make a Wish 🕯️
            </span>

            <h2 className="bw-hero-h" style={{ fontSize: 'clamp(2rem, 6vw, 3.2rem)' }}>
              Make a Birthday Wish!
            </h2>

            <p style={{
              fontFamily: 'var(--f-tap)',
              fontStyle: 'italic',
              fontSize: 'clamp(1.15rem, 3.8vw, 1.55rem)',
              color: '#ffe4b5',
              maxWidth: '460px',
            }}>
              Close your eyes, think of your biggest dream, then tap the cake to blow out your age numeral candle{birthdayCandleCount === 1 ? '' : 's'}!
            </p>

            <div
              onClick={handleBlowCandle}
              role="button"
              tabIndex={0}
              aria-label={candleBlown
                ? `All ${birthdayCandleCount} age numeral candle${birthdayCandleCount === 1 ? '' : 's'} have been blown out`
                : `Tap to blow out the ${birthdayCandleCount} age numeral candle${birthdayCandleCount === 1 ? '' : 's'} for age ${birthdayAge}`}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  handleBlowCandle();
                }
              }}
              style={{
                position: 'relative',
                cursor: 'pointer',
                padding: '24px clamp(12px, 5vw, 32px)',
                borderRadius: '32px',
                background: 'rgba(255, 255, 255, 0.04)',
                border: '1px solid rgba(251, 191, 36, 0.3)',
                boxShadow: '0 20px 60px rgba(0, 0, 0, 0.6), 0 0 30px rgba(251, 191, 36, 0.2)',
                marginTop: '16px',
                transition: 'transform 0.25s ease',
              }}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.04)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
            >
              <BirthdayCake candlesBlown={candleBlown} age={birthdayAge} cakeCut={cakeCut} />

              <div style={{
                marginTop: '14px',
                color: candleBlown ? '#34d399' : 'var(--gold)',
                fontSize: '14px',
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
              }}>
                {!candleBlown ? (
                  <>🌬️ Tap to blow out the age numeral candle{birthdayCandleCount === 1 ? '' : 's'}</>
                ) : (
                  <>✨ All age numeral candles are out! Your wish is made 🎉</>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================
          STEP 3: CUT THE CAKE
      ======================================================== */}
      {currentStep === 'cake' && (
        <div className="interactive-stage-container">
          <div className="cake-cutting-stage">
            <span className="badge badge-pink" style={{ marginBottom: '8px' }}>
              Step 3 of 3 · Cut The Cake 🍰
            </span>

            <h2 className="bw-hero-h" style={{ fontSize: 'clamp(2rem, 6vw, 3.2rem)' }}>
              Time to Cut the Cake!
            </h2>

            <p style={{
              fontFamily: 'var(--f-tap)',
              fontStyle: 'italic',
              fontSize: 'clamp(1.15rem, 3.8vw, 1.55rem)',
              color: '#ffe4b5',
              maxWidth: '460px',
            }}>
              Tap the cake with the golden knife to slice your birthday cake! 🍰
            </p>

            <div
              className={`cake-slice-interactive ${cakeCut ? 'cake-cut-anim' : ''}`}
              onClick={handleCutCake}
              role="button"
              tabIndex={0}
              aria-label="Cut the birthday cake"
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  handleCutCake();
                }
              }}
              style={{
                borderRadius: '32px',
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1.5px solid rgba(251, 191, 36, 0.4)',
                boxShadow: '0 20px 60px rgba(0, 0, 0, 0.6), 0 0 40px rgba(255, 107, 157, 0.3)',
                padding: '30px clamp(12px, 5vw, 48px)',
                marginTop: '16px',
              }}
            >
              <div className="knife-indicator">
                🔪
              </div>

              <BirthdayCake candlesBlown={candleBlown} age={birthdayAge} cakeCut={cakeCut} />

              <div style={{
                marginTop: '16px',
                color: cakeCut ? '#34d399' : 'var(--gold)',
                fontSize: '15px',
                fontWeight: 800,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
              }}>
                {cakeCut ? (
                  <>🍰 Your cake slice is ready! Continue when you’re ready ⬇️</>
                ) : (
                  <>🔪 Tap to cut the cake slice!</>
                )}
              </div>
            </div>
            {cakeCut && (
              <button
                type="button"
                className="btn-primary cake-story-continue"
                onClick={handleContinueToStory}
              >
                Continue to the Birthday Story <ArrowDown size={16} />
              </button>
            )}
          </div>
        </div>
      )}

      {/* ========================================================
          STEP 4: LONG DECORATED SCROLL STORY EXPERIENCE
      ======================================================== */}
      {currentStep === 'story' && (
        <div ref={storyRef} className="scroll-story-container">
          
          {/* Hanging Birthday Bunting Garland */}
          <div className="bunting-garland">
            {buntingLetters.map((char, idx) => (
              <div
                key={idx}
                className="bunting-flag"
                style={{
                  background: flagColors[idx % flagColors.length],
                  animationDelay: `${idx * 0.15}s`,
                }}
              >
                {char}
              </div>
            ))}
          </div>

          {/* Section 1: Hero Banner */}
          <section className="scroll-hero-section">
            <div className="bw-eyebrow">
              A celebration of you, your smiles, and your story ✨
            </div>
            <h1 className="bw-hero-h">
              Happy Birthday
            </h1>
            <div className="bw-hero-name">
              {personName}
            </div>
            {milestone && (
              <span className="badge badge-gold" style={{ fontSize: '13px', padding: '6px 18px', marginTop: '4px' }}>
                🎉 {milestone}
              </span>
            )}
            <div className="memory-seal-caption" style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              color: 'var(--text-muted)',
              fontSize: '14px',
              marginTop: '10px',
            }}>
              <ArrowDown size={16} color="var(--gold)" />
              <span>Scroll down to explore your memory journey</span>
              <ArrowDown size={16} color="var(--gold)" />
            </div>
          </section>

          {/* Section 2: MEMORY OF THE DAY OF BIRTH */}
          <section>
            <div className="birth-memory-card" style={{
              border: template === 'luxury'
                ? '2px solid #ffd700'
                : (template === 'party' ? '2px solid #00f0ff' : '1.5px solid rgba(251, 191, 36, 0.45)')
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--gold)', fontWeight: 800, fontSize: '13px', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '10px' }}>
                <Calendar size={18} />
                <span>The Day Earth Got Lucky · {birthMemory.formattedDate}</span>
              </div>

              <h2 style={{
                fontFamily: 'var(--f-display)',
                fontSize: 'clamp(1.6rem, 4.5vw, 2.3rem)',
                color: '#ffffff',
                marginBottom: '10px',
              }}>
                {birthMemory.memoryHeadline}
              </h2>

              <p style={{
                fontSize: '16px',
                lineHeight: 1.7,
                color: '#fff3db',
                fontFamily: 'var(--f-body)',
                marginBottom: '20px',
              }}>
                On that special day, the world welcomed someone completely irreplaceable. You have been walking under the stars, blessing people with your smile, and lighting up lives for:
              </p>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                gap: '14px',
              }}>
                <div style={{ background: 'rgba(0, 0, 0, 0.4)', padding: '16px', borderRadius: '18px', border: '1px solid rgba(251, 191, 36, 0.3)' }}>
                  <div style={{ fontSize: '12px', color: 'var(--text-dim)', marginBottom: '4px' }}>Days on Earth</div>
                  <div style={{ fontSize: '24px', fontWeight: 800, color: 'var(--gold)' }}>
                    {birthMemory.daysOnEarth.toLocaleString()}
                  </div>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Days of pure magic</div>
                </div>

                <div style={{ background: 'rgba(0, 0, 0, 0.4)', padding: '16px', borderRadius: '18px', border: '1px solid rgba(255, 107, 157, 0.3)' }}>
                  <div style={{ fontSize: '12px', color: 'var(--text-dim)', marginBottom: '4px' }}>Sunsets Witnessed</div>
                  <div style={{ fontSize: '24px', fontWeight: 800, color: 'var(--pink)' }}>
                    ~{birthMemory.sunsets.toLocaleString()}
                  </div>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Golden evening skies</div>
                </div>

                <div style={{ background: 'rgba(0, 0, 0, 0.4)', padding: '16px', borderRadius: '18px', border: '1px solid rgba(192, 132, 252, 0.3)' }}>
                  <div style={{ fontSize: '12px', color: 'var(--text-dim)', marginBottom: '4px' }}>Zodiac Vibe</div>
                  <div style={{ fontSize: '20px', fontWeight: 800, color: 'var(--purple)' }}>
                    {birthMemory.zodiac.symbol} {birthMemory.zodiac.sign}
                  </div>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{birthMemory.zodiac.trait}</div>
                </div>
              </div>
            </div>
          </section>

          {/* Section 3: FLIRTY & CHARMING VIBE CHECK */}
          <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '18px' }}>
            <div className="flirty-quote-card">
              <span className="badge badge-pink" style={{ marginBottom: '8px' }}>
                🔥 The Magnetic Vibe
              </span>
              <p style={{
                fontFamily: 'var(--f-display)',
                fontStyle: 'italic',
                fontSize: '18px',
                color: '#fff',
                lineHeight: 1.6,
                margin: '8px 0 0',
              }}>
                "{flirtyLine1}"
              </p>
            </div>

            <div className="flirty-quote-card">
              <span className="badge badge-gold" style={{ marginBottom: '8px' }}>
                📸 The Official Truth
              </span>
              <p style={{
                fontFamily: 'var(--f-display)',
                fontStyle: 'italic',
                fontSize: '18px',
                color: '#fff',
                lineHeight: 1.6,
                margin: '8px 0 0',
              }}>
                "{flirtyLine2}"
              </p>
            </div>
          </section>

          {/* Section 4: PHOTO MEMORIES TIMELINE (EACH PHOTO GETS ITS OWN UNIQUE STORY MESSAGE!) */}
          {photos.length > 0 && (
            <section className="scroll-memories-section">
            <div style={{ textAlign: 'center', marginBottom: '10px' }}>
              <span className="badge badge-purple" style={{ marginBottom: '8px' }}>
                📸 Chapters of Joy
              </span>
              <h2 style={{
                fontFamily: 'var(--f-display)',
                fontSize: 'clamp(1.8rem, 5vw, 2.8rem)',
                color: '#fff',
                margin: 0,
              }}>
                Precious Moments Together
              </h2>
            </div>

            {photos.map((photo, index) => {
              const isEven = index % 2 === 0;
              const photoStory = getStoryForPhoto(photo, index);

              // Template styling for photo frame
              const isPolaroid = template === 'memories';
              const isLuxury = template === 'luxury';

              return (
                <div
                  key={photo.id || index}
                  className={`memory-scroll-card ${isEven ? '' : 'reverse'}`}
                  style={{
                    background: isPolaroid ? '#fdfbf7' : undefined,
                    color: isPolaroid ? '#222' : '#fff',
                    border: isLuxury ? '2px solid #ffd700' : undefined,
                    transform: isPolaroid ? (index % 2 === 0 ? 'rotate(-1.5deg)' : 'rotate(1.5deg)') : undefined,
                  }}
                >
                  {/* Image Container */}
                  <div
                    className="memory-image-container"
                    style={{
                      border: isPolaroid ? '8px solid #fff' : undefined,
                      boxShadow: isPolaroid ? '0 10px 25px rgba(0,0,0,0.25)' : undefined,
                    }}
                  >
                    <img
                      src={photo.url}
                      alt={photoStory.title}
                      loading="lazy"
                    />
                    <div style={{
                      position: 'absolute',
                      top: '12px',
                      left: '12px',
                      background: 'rgba(0, 0, 0, 0.75)',
                      backdropFilter: 'blur(6px)',
                      color: 'var(--gold)',
                      borderRadius: '8px',
                      padding: '4px 10px',
                      fontSize: '12px',
                      fontWeight: 800,
                    }}>
                      #{index + 1}
                    </div>
                  </div>

                  {/* Story Text (Unique per photo!) */}
                  <div className="memory-text-content">
                    <div className="memory-index-badge" style={{
                      background: isPolaroid ? '#f3e8ff' : undefined,
                      color: isPolaroid ? '#7e22ce' : undefined,
                    }}>
                      <Sparkles size={13} /> {photoStory.tag} · {photoStory.emoji}
                    </div>

                    <h3 className="memory-title" style={{ color: isPolaroid ? '#1e1b4b' : '#ffffff' }}>
                      {photoStory.title}
                    </h3>

                    <p className="memory-caption" style={{ color: isPolaroid ? '#475569' : 'var(--text-muted)' }}>
                      {photoStory.caption}
                    </p>

                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      color: isPolaroid ? '#e11d48' : 'var(--pink)',
                      fontSize: '13px',
                      fontWeight: 600,
                      marginTop: '8px',
                    }}>
                      <Heart size={16} fill="currentColor" /> Sealed in our memory book forever
                    </div>
                  </div>
                </div>
              );
            })}
            </section>
          )}

          {/* Section 5: MORE FLIRTY CHARM & PINKY PROMISE */}
          <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '18px' }}>
            <div className="flirty-quote-card" style={{ borderLeft: '4px solid var(--purple)' }}>
              <span className="badge badge-purple" style={{ marginBottom: '8px' }}>
                ✨ Unstoppable Glow-up
              </span>
              <p style={{
                fontFamily: 'var(--f-display)',
                fontStyle: 'italic',
                fontSize: '18px',
                color: '#fff',
                lineHeight: 1.6,
                margin: '8px 0 0',
              }}>
                "{flirtyLine3}"
              </p>
            </div>

            <div className="flirty-quote-card" style={{ borderLeft: '4px solid #38bdf8' }}>
              <span className="badge badge-cyan" style={{ marginBottom: '8px', color: '#38bdf8', borderColor: '#38bdf8' }}>
                🤝 The Birthday Pinky Promise
              </span>
              <p style={{
                fontFamily: 'var(--f-display)',
                fontStyle: 'italic',
                fontSize: '18px',
                color: '#fff',
                lineHeight: 1.6,
                margin: '8px 0 0',
              }}>
                "{flirtyLine4}"
              </p>
            </div>
          </section>

          {/* Section 6: THE LUXURY WISH LETTER */}
          <section style={{ margin: '20px 0' }}>
            <div className="bw-letter" style={{
              border: template === 'luxury' ? '2px solid #ffd700' : undefined,
              boxShadow: template === 'luxury' ? '0 25px 60px rgba(0,0,0,0.8), 0 0 40px rgba(255,215,0,0.3)' : undefined,
            }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                color: '#fbbf24',
                fontSize: '13px',
                fontWeight: 700,
                letterSpacing: '1.5px',
                textTransform: 'uppercase',
                marginBottom: '14px',
              }}>
                <Sparkles size={16} /> A Heartfelt Wish Letter <Sparkles size={16} />
              </div>

              <p className="bw-letter-body">
                "{message}"
              </p>

              {senderName && (
                <div className="bw-letter-sign">
                  — {senderName}
                </div>
              )}
            </div>
          </section>

          {/* Section 7: FINAL CELEBRATION & ACTIONS */}
          <section style={{
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '20px',
            paddingTop: '20px',
          }}>
            <h3 style={{
              fontFamily: 'var(--f-display)',
              fontStyle: 'italic',
              fontSize: 'clamp(1.8rem, 4.5vw, 2.6rem)',
              color: '#ffe4b5',
            }}>
              Wishing You The Happiest Birthday, {personName}! 🎂✨
            </h3>

            <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', justifyContent: 'center' }}>
              <button
                type="button"
                onClick={onOpenShare}
                disabled={isPreparingShare}
                className="pv-unlock-trigger"
                style={{ fontSize: '15px', padding: '14px 32px' }}
              >
                <Share2 size={16} /> {isPreparingShare ? 'Preparing Share Link…' : 'Share Wish & QR Code'}
              </button>

              <button
                type="button"
                onClick={handleRestart}
                className="btn-secondary"
                style={{ borderRadius: '999px', padding: '14px 28px' }}
              >
                <RotateCcw size={16} /> Replay Surprise from Start 🎁
              </button>
            </div>
          </section>

        </div>
      )}

      {/* Floating Bottom Bar: Unlock / Share when in story mode */}
      {currentStep === 'story' && (
        <div className="pv-share-float" style={{
          position: 'fixed',
          bottom: '20px',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 90,
        }}>
          <button
            type="button"
            onClick={onOpenShare}
            disabled={isPreparingShare}
            className="pv-unlock-trigger"
          >
            {isPreparingShare ? 'Saving Surprise…' : '🎁 Share This Wish & QR Code'}
          </button>
        </div>
      )}
    </div>
  );
}
