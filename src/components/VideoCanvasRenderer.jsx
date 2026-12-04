import React, { useRef, useEffect, useState, useCallback } from 'react';
import { Play, Pause, RotateCcw, Download, Maximize2, Sparkles, Volume2, VolumeX } from 'lucide-react';
import { globalMusicPlayer, soundEffects } from '../services/audioEngine';

export default function VideoCanvasRenderer({ project, autoPlay = true, onComplete }) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [loadedImages, setLoadedImages] = useState([]);
  const [isRecording, setIsRecording] = useState(false);
  const [downloadUrl, setDownloadUrl] = useState(null);

  const duration = project.duration || 30;
  const personName = project.personName || 'Birthday Star';
  const message = project.message || 'Wishing you the most magical birthday!';
  const senderName = project.senderName || '';
  const template = project.template || 'cinematic';
  const track = project.track || 'celebration';

  // Preload all photos into Image objects
  useEffect(() => {
    let isMounted = true;
    const promises = (project.photos || []).map((p) => {
      return new Promise((resolve) => {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => resolve({ id: p.id, img, caption: p.caption });
        img.onerror = () => resolve(null);
        img.src = p.url;
      });
    });

    Promise.all(promises).then((results) => {
      if (isMounted) {
        const valid = results.filter(Boolean);
        setLoadedImages(valid);
      }
    });

    return () => {
      isMounted = false;
      globalMusicPlayer.stop();
    };
  }, [project.photos]);

  // Handle Play / Pause
  const handlePlay = useCallback(() => {
    setIsPlaying(true);
    if (!isMuted) {
      globalMusicPlayer.start(track);
    }
  }, [isMuted, track]);

  const handlePause = useCallback(() => {
    setIsPlaying(false);
    globalMusicPlayer.stop();
  }, []);

  const handleRestart = useCallback(() => {
    setCurrentTime(0);
    handlePlay();
    soundEffects.playGiftOpen();
  }, [handlePlay]);

  const toggleMute = () => {
    if (isMuted) {
      setIsMuted(false);
      if (isPlaying) globalMusicPlayer.start(track);
    } else {
      setIsMuted(true);
      globalMusicPlayer.stop();
    }
  };

  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (document.fullscreenElement) {
      document.exitFullscreen();
    } else {
      containerRef.current.requestFullscreen();
    }
  };

  // Autoplay trigger once images are ready
  useEffect(() => {
    if (loadedImages.length > 0 && autoPlay) {
      handlePlay();
    }
  }, [loadedImages.length, autoPlay, handlePlay]);

  // Main Canvas Rendering Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let lastTimestamp = performance.now();

    // Floating celebratory elements (balloons and confetti)
    const balloons = Array.from({ length: 12 }, (_, i) => ({
      x: 100 + i * 95,
      y: 720 + Math.random() * 300,
      radius: 24 + Math.random() * 14,
      color: ['#ff2a8d', '#ffd700', '#00f0ff', '#a855f7', '#ff60a8'][i % 5],
      speed: 1.2 + Math.random() * 1.5,
      wobble: Math.random() * 6,
    }));

    const confettiPieces = Array.from({ length: 50 }, () => ({
      x: Math.random() * 1280,
      y: Math.random() * 720,
      w: 8 + Math.random() * 8,
      h: 5 + Math.random() * 5,
      color: ['#ff2a8d', '#f7c96b', '#00f0ff', '#ffffff', '#a855f7'][Math.floor(Math.random() * 5)],
      speedY: 1.5 + Math.random() * 2.5,
      speedX: (Math.random() - 0.5) * 1.5,
      rot: Math.random() * 360,
      rotSpeed: (Math.random() - 0.5) * 6,
    }));

    const render = (now) => {
      const dt = (now - lastTimestamp) / 1000;
      lastTimestamp = now;

      if (isPlaying) {
        setCurrentTime((prev) => {
          const next = prev + dt;
          if (next >= duration) {
            setIsPlaying(false);
            globalMusicPlayer.stop();
            if (onComplete) onComplete();
            return duration;
          }
          return next;
        });
      }

      // Clear Canvas
      ctx.clearRect(0, 0, 1280, 720);

      // 1. Draw Template Background
      drawBackground(ctx, template, currentTime);

      // 2. Timeline Breakdown:
      // Intro: 0 to 4s (Gift unboxing & Title reveal)
      // Main: 4 to duration - 4s (Photos with transitions)
      // Outro: duration - 4s to duration (Final message & confetti explosion)
      const introDuration = 4.0;
      const outroDuration = 4.5;
      const mainDuration = duration - introDuration - outroDuration;

      if (currentTime < introDuration) {
        // ACT 1: Intro Scene & Gift Unboxing
        drawIntroScene(ctx, currentTime, introDuration, personName, project.milestone, template);
      } else if (currentTime >= duration - outroDuration) {
        // ACT 3: Outro Scene (Heartfelt message, fireworks, sender)
        const outroTime = currentTime - (duration - outroDuration);
        drawOutroScene(ctx, outroTime, outroDuration, personName, message, senderName, template);
      } else {
        // ACT 2: Photo Slideshow
        const photoTime = currentTime - introDuration;
        drawPhotoSlideshow(ctx, photoTime, mainDuration, loadedImages, template);
      }

      // 3. Draw Floating Balloons
      balloons.forEach((b) => {
        b.y -= b.speed;
        b.x += Math.sin(currentTime * 2 + b.wobble) * 0.5;
        if (b.y < -80) b.y = 750 + Math.random() * 100;

        ctx.save();
        const balloonGradient = ctx.createRadialGradient(
          b.x - b.radius * 0.28,
          b.y - b.radius * 0.42,
          b.radius * 0.04,
          b.x,
          b.y,
          b.radius * 1.3
        );
        balloonGradient.addColorStop(0, 'rgba(255, 255, 255, 0.9)');
        balloonGradient.addColorStop(0.16, b.color);
        balloonGradient.addColorStop(0.72, b.color);
        balloonGradient.addColorStop(1, 'rgba(18, 12, 32, 0.72)');
        ctx.beginPath();
        ctx.ellipse(b.x, b.y, b.radius * 0.85, b.radius * 1.15, 0, 0, Math.PI * 2);
        ctx.fillStyle = balloonGradient;
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(
          b.x - b.radius * 0.24,
          b.y - b.radius * 0.38,
          b.radius * 0.13,
          b.radius * 0.25,
          -0.3,
          0,
          Math.PI * 2
        );
        ctx.fillStyle = 'rgba(255, 255, 255, 0.52)';
        ctx.fill();
        // Balloon knot and gently waving string
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
        ctx.lineWidth = 1.2;
        const stringWave = Math.sin(currentTime * 2 + b.wobble) * 5;
        ctx.beginPath();
        ctx.moveTo(b.x, b.y + b.radius * 1.15);
        ctx.bezierCurveTo(
          b.x + stringWave,
          b.y + b.radius * 1.15 + 12,
          b.x - stringWave,
          b.y + b.radius * 1.15 + 24,
          b.x + stringWave * 0.35,
          b.y + b.radius * 1.15 + 35
        );
        ctx.stroke();
        ctx.restore();
      });

      // 4. Draw Floating Confetti
      confettiPieces.forEach((c) => {
        c.y += c.speedY;
        c.x += c.speedX;
        c.rot += c.rotSpeed;
        if (c.y > 730) c.y = -10;
        if (c.x > 1290) c.x = -10;
        if (c.x < -10) c.x = 1290;

        ctx.save();
        ctx.translate(c.x, c.y);
        ctx.rotate((c.rot * Math.PI) / 180);
        ctx.fillStyle = c.color;
        ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
        ctx.restore();
      });

      // 5. Template Frame Accents (Letterbox or Borders)
      drawTemplateOverlay(ctx, template);

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animationFrameId);
  }, [isPlaying, duration, personName, message, senderName, template, loadedImages, onComplete]);

  // Download Video using MediaRecorder
  const handleDownloadVideo = async () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    try {
      setIsRecording(true);
      setCurrentTime(0);
      handlePlay();

      const stream = canvas.captureStream(30);
      const mediaRecorder = new MediaRecorder(stream, { mimeType: 'video/webm;codecs=vp9' });
      const chunks = [];

      mediaRecorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) chunks.push(e.data);
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunks, { type: 'video/webm' });
        const url = URL.createObjectURL(blob);
        setDownloadUrl(url);
        setIsRecording(false);
        soundEffects.playFanfare();

        // Trigger automatic download
        const a = document.createElement('a');
        a.href = url;
        a.download = `Birthday_Wishers_${personName.replace(/\s+/g, '_')}.webm`;
        a.click();
      };

      mediaRecorder.start();

      // Record for the full duration
      setTimeout(() => {
        if (mediaRecorder.state !== 'inactive') {
          mediaRecorder.stop();
        }
      }, duration * 1000 + 500);

    } catch (err) {
      console.error('Recording error:', err);
      setIsRecording(false);
    }
  };

  return (
    <div ref={containerRef} style={{ width: '100%', maxWidth: '960px', margin: '0 auto' }}>
      {/* Video Screen */}
      <div style={{
        position: 'relative',
        borderRadius: '24px',
        overflow: 'hidden',
        background: '#070311',
        boxShadow: '0 24px 60px rgba(0, 0, 0, 0.7), 0 0 30px rgba(255, 42, 141, 0.2)',
        border: '1px solid rgba(255, 255, 255, 0.14)',
      }}>
        <canvas
          ref={canvasRef}
          width={1280}
          height={720}
          style={{
            width: '100%',
            height: 'auto',
            display: 'block',
            aspectRatio: '16/9',
          }}
        />

        {/* Big Center Play Button if paused */}
        {!isPlaying && currentTime < duration && (
          <div
            onClick={handlePlay}
            style={{
              position: 'absolute',
              inset: 0,
              background: 'rgba(0, 0, 0, 0.4)',
              backdropFilter: 'blur(3px)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              zIndex: 10,
            }}
          >
            <div style={{
              width: '84px',
              height: '84px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, var(--accent-pink), var(--accent-gold))',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#090514',
              boxShadow: '0 0 35px var(--accent-pink-glow)',
              transition: 'transform 0.2s ease',
              marginBottom: '14px',
            }}>
              <Play size={40} fill="#090514" style={{ marginLeft: '4px' }} />
            </div>
            <span style={{ fontWeight: 800, fontSize: '18px', color: '#fff', textShadow: '0 2px 8px #000' }}>
              Tap to Play Your Birthday Wish ✨
            </span>
          </div>
        )}

        {/* Video Controls Bar */}
        <div style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          padding: '12px 18px',
          background: 'linear-gradient(to top, rgba(7, 3, 17, 0.95), transparent)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          zIndex: 20,
        }}>
          {/* Left: Play/Pause/Restart */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <button
              onClick={isPlaying ? handlePause : handlePlay}
              style={{
                background: 'rgba(255, 255, 255, 0.15)',
                border: 'none',
                color: '#fff',
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              {isPlaying ? <Pause size={18} /> : <Play size={18} fill="#fff" />}
            </button>

            <button
              onClick={handleRestart}
              style={{
                background: 'rgba(255, 255, 255, 0.1)',
                border: 'none',
                color: '#fff',
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
              title="Replay from start"
            >
              <RotateCcw size={16} />
            </button>

            <span style={{ fontSize: '13px', color: 'var(--text-muted)', fontFamily: 'monospace', marginLeft: '6px' }}>
              {formatTime(currentTime)} / {formatTime(duration)}
            </span>
          </div>

          {/* Center: Timeline Scrubber Bar */}
          <div
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const pos = (e.clientX - rect.left) / rect.width;
              setCurrentTime(pos * duration);
            }}
            style={{
              flex: 1,
              maxWidth: '380px',
              height: '6px',
              background: 'rgba(255, 255, 255, 0.2)',
              borderRadius: '999px',
              margin: '0 16px',
              cursor: 'pointer',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <div style={{
              height: '100%',
              width: `${(currentTime / duration) * 100}%`,
              background: 'linear-gradient(90deg, var(--accent-pink), var(--accent-gold))',
            }} />
          </div>

          {/* Right: Sound, Fullscreen */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <button
              onClick={toggleMute}
              style={{
                background: 'rgba(255, 255, 255, 0.1)',
                border: 'none',
                color: isMuted ? 'var(--accent-pink)' : '#fff',
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
            </button>

            <button
              onClick={toggleFullscreen}
              style={{
                background: 'rgba(255, 255, 255, 0.1)',
                border: 'none',
                color: '#fff',
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <Maximize2 size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Download Action Bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '16px', flexWrap: 'wrap', gap: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: 'var(--text-muted)' }}>
          <Sparkles size={16} color="var(--accent-gold)" />
          <span>Interactive Canvas HD Render • Style: <strong style={{ color: '#fff', textTransform: 'capitalize' }}>{template}</strong></span>
        </div>

        <button
          onClick={handleDownloadVideo}
          disabled={isRecording}
          className="btn-secondary"
          style={{ padding: '10px 18px', fontSize: '14px', gap: '8px' }}
        >
          <Download size={16} />
          {isRecording ? 'Capturing Video... Please wait' : 'Download Video (WebM)'}
        </button>
      </div>
    </div>
  );
}

// Canvas Drawing Helper Functions

function drawBackground(ctx, template, t) {
  const grad = ctx.createRadialGradient(640, 360, 50, 640, 360, 720);
  if (template === 'luxury') {
    grad.addColorStop(0, '#241a0b');
    grad.addColorStop(1, '#080603');
  } else if (template === 'party') {
    grad.addColorStop(0, '#2b0938');
    grad.addColorStop(1, '#090312');
  } else if (template === 'memories') {
    grad.addColorStop(0, '#2e1823');
    grad.addColorStop(1, '#0e060d');
  } else {
    grad.addColorStop(0, '#1c1038');
    grad.addColorStop(1, '#070311');
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1280, 720);
}

function drawIntroScene(ctx, t, introDuration, name, milestone, template) {
  const progress = t / introDuration;

  // Gift box animation
  const boxY = 320 - Math.sin(progress * Math.PI) * 20;
  const lidY = progress < 0.4 ? boxY - 30 : boxY - 30 - (progress - 0.4) * 120;
  const lidRot = progress < 0.4 ? 0 : -(progress - 0.4) * 0.5;

  ctx.save();
  // Gift Base Box
  ctx.fillStyle = '#ff2a8d';
  ctx.fillRect(570, boxY, 140, 130);
  // Gold Ribbon
  ctx.fillStyle = '#f7c96b';
  ctx.fillRect(630, boxY, 20, 130);
  ctx.fillRect(570, boxY + 55, 140, 20);

  // Gift Lid
  ctx.save();
  ctx.translate(640, lidY);
  ctx.rotate(lidRot);
  ctx.fillStyle = '#ff439a';
  ctx.fillRect(-75, 0, 150, 30);
  ctx.fillStyle = '#f7c96b';
  ctx.fillRect(-10, 0, 20, 30);
  // Bow
  ctx.beginPath();
  ctx.arc(-15, -10, 12, 0, Math.PI * 2);
  ctx.arc(15, -10, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  ctx.restore();

  // Text: Happy Birthday
  ctx.save();
  ctx.textAlign = 'center';

  if (progress > 0.3) {
    const textAlpha = Math.min(1, (progress - 0.3) * 3);
    ctx.globalAlpha = textAlpha;

    ctx.font = 'bold 32px "Outfit", sans-serif';
    ctx.fillStyle = '#f7c96b';
    ctx.fillText(milestone || 'CELEBRATING A VERY SPECIAL DAY', 640, 180);

    ctx.font = 'bold 68px "Playfair Display", serif';
    ctx.fillStyle = '#ffffff';
    ctx.shadowColor = 'rgba(255, 42, 141, 0.8)';
    ctx.shadowBlur = 25;
    ctx.fillText(`Happy Birthday, ${name}!`, 640, 540);
  }
  ctx.restore();
}

function drawPhotoSlideshow(ctx, photoTime, totalMainDuration, photos, template) {
  if (photos.length === 0) return;

  const count = photos.length;
  const timePerPhoto = totalMainDuration / count;
  const photoIndex = Math.min(count - 1, Math.floor(photoTime / timePerPhoto));
  const currentPhoto = photos[photoIndex];
  const photoProgress = (photoTime % timePerPhoto) / timePerPhoto;

  // Zoom & Pan (Ken-Burns)
  const scale = 1.0 + photoProgress * 0.12;

  ctx.save();

  // Template-based photo frame
  if (template === 'memories') {
    // Polaroid Style
    ctx.translate(640, 350);
    ctx.rotate(photoIndex % 2 === 0 ? -0.02 : 0.02);

    // White Polaroid Card
    ctx.fillStyle = '#fdfbf7';
    ctx.shadowColor = 'rgba(0, 0, 0, 0.6)';
    ctx.shadowBlur = 30;
    ctx.fillRect(-320, -250, 640, 500);

    // Inner Image Area
    ctx.save();
    ctx.beginPath();
    ctx.rect(-300, -230, 600, 380);
    ctx.clip();
    if (currentPhoto && currentPhoto.img) {
      drawImageKenBurns(ctx, currentPhoto.img, -300, -230, 600, 380, scale);
    }
    ctx.restore();

    // Caption on Polaroid
    ctx.fillStyle = '#222';
    ctx.font = 'italic 24px "Playfair Display", serif';
    ctx.textAlign = 'center';
    ctx.fillText(currentPhoto.caption || `Chapter #${photoIndex + 1}`, 0, 210);

  } else if (template === 'luxury') {
    // Luxury Gold Gilded Frame
    ctx.save();
    ctx.strokeStyle = '#ffd700';
    ctx.lineWidth = 10;
    ctx.strokeRect(200, 100, 880, 500);

    ctx.beginPath();
    ctx.rect(205, 105, 870, 490);
    ctx.clip();
    if (currentPhoto && currentPhoto.img) {
      drawImageKenBurns(ctx, currentPhoto.img, 205, 105, 870, 490, scale);
    }
    ctx.restore();

  } else {
    // Cinematic & Standard Frame
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(180, 80, 920, 530, 20);
    ctx.clip();
    if (currentPhoto && currentPhoto.img) {
      drawImageKenBurns(ctx, currentPhoto.img, 180, 80, 920, 530, scale);
    }
    ctx.restore();
  }

  // Caption Tag
  if (currentPhoto.caption && template !== 'memories') {
    ctx.save();
    ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
    ctx.fillRect(240, 560, 800, 44);
    ctx.fillStyle = '#f7c96b';
    ctx.font = '600 20px "Outfit", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(currentPhoto.caption, 640, 590);
    ctx.restore();
  }

  ctx.restore();
}

function drawOutroScene(ctx, t, outroDuration, name, message, senderName, template) {
  const alpha = Math.min(1, t * 1.5);

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.textAlign = 'center';

  // Title
  ctx.font = 'bold 54px "Playfair Display", serif';
  ctx.fillStyle = '#ffd700';
  ctx.shadowColor = 'rgba(255, 42, 141, 0.6)';
  ctx.shadowBlur = 20;
  ctx.fillText(`Happy Birthday, ${name}! 🎉`, 640, 210);

  // Message Card
  ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
  ctx.beginPath();
  ctx.roundRect(260, 260, 760, 240, 20);
  ctx.fill();
  ctx.strokeStyle = 'rgba(247, 201, 107, 0.3)';
  ctx.stroke();

  // Heartfelt Message Words (Word wrap)
  ctx.font = '400 22px "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = '#ffffff';
  ctx.shadowBlur = 0;
  wrapText(ctx, `"${message}"`, 640, 330, 680, 36);

  // Sender Sign-off
  if (senderName) {
    ctx.font = 'bold 20px "Outfit", sans-serif';
    ctx.fillStyle = '#ff68b2';
    ctx.fillText(`— ${senderName}`, 640, 460);
  }

  ctx.restore();
}

function drawTemplateOverlay(ctx, template) {
  if (template === 'cinematic') {
    // 21:9 Letterbox Black Bars Top and Bottom
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, 1280, 60);
    ctx.fillRect(0, 660, 1280, 60);
  }
}

function drawImageKenBurns(ctx, img, x, y, w, h, scale) {
  ctx.save();
  ctx.translate(x + w / 2, y + h / 2);
  ctx.scale(scale, scale);
  // Maintain aspect ratio cover
  const imgRatio = img.width / img.height;
  const boxRatio = w / h;
  let renderW = w;
  let renderH = h;
  if (imgRatio > boxRatio) {
    renderW = h * imgRatio;
  } else {
    renderH = w / imgRatio;
  }
  ctx.drawImage(img, -renderW / 2, -renderH / 2, renderW, renderH);
  ctx.restore();
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(' ');
  let line = '';
  let curY = y;

  for (let n = 0; n < words.length; n++) {
    const testLine = line + words[n] + ' ';
    const metrics = ctx.measureText(testLine);
    const testWidth = metrics.width;
    if (testWidth > maxWidth && n > 0) {
      ctx.fillText(line, x, curY);
      line = words[n] + ' ';
      curY += lineHeight;
    } else {
      line = testLine;
    }
  }
  ctx.fillText(line, x, curY);
}

function formatTime(sec) {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s < 10 ? '0' : ''}${s}`;
}
