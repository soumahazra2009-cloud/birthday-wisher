// Web Audio API Festive Sound Synthesizer & Music Engine
// Works 100% reliably in any modern browser without broken external audio files or CORS issues.

let audioCtx = null;

function getAudioContext() {
  if (!audioCtx) {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    audioCtx = new AudioContext();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

// Sound Effects
export const soundEffects = {
  playPop: () => {
    try {
      const audio = new Audio(`${import.meta.env.BASE_URL}audio/universfield-party-balloon-pop-323588.mp3`);
      audio.volume = 0.8;
      audio.play().catch((error) => {
        console.warn('Party pop sound effect error:', error);
      });
    } catch (e) {
      console.warn('Party pop sound effect error:', e);
    }
  },

  playGiftOpen: () => {
    try {
      const ctx = getAudioContext();
      const now = ctx.currentTime;
      
      // Magical ascending chime chord (C5, E5, G5, B5, C6)
      const freqs = [523.25, 659.25, 783.99, 987.77, 1046.5];
      freqs.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + idx * 0.06);
        gain.gain.setValueAtTime(0.2, now + idx * 0.06);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.06 + 0.8);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.06);
        osc.stop(now + idx * 0.06 + 0.85);
      });
    } catch (e) {
      console.warn('Audio SFX error:', e);
    }
  },

  playFanfare: () => {
    try {
      const ctx = getAudioContext();
      const now = ctx.currentTime;
      // Joyous celebration notes
      const melody = [
        { f: 523.25, d: 0.15 }, // C
        { f: 659.25, d: 0.15 }, // E
        { f: 783.99, d: 0.18 }, // G
        { f: 1046.5, d: 0.45 }, // C High
      ];
      let t = now;
      melody.forEach(note => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(note.f, t);
        gain.gain.setValueAtTime(0.25, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + note.d);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + note.d);
        t += note.d * 0.9;
      });
    } catch (e) {
      console.warn('Audio SFX error:', e);
    }
  },
};

export const MUSIC_TRACKS = [
  {
    id: 'romantic',
    name: 'Romantic Moments',
    genre: 'Romantic Instrumental',
    mood: 'Gentle, tender, heartfelt',
    tag: 'Romantic',
    file: 'nastelbom-romantic-romantic-music-602441.mp3',
  },
  {
    id: 'birthday-beat',
    name: 'Birthday Bounce',
    genre: 'Birthday Pop Beat',
    mood: 'Upbeat, playful, festive',
    tag: 'Birthday',
    file: 'kaazoom-my-happy-birthday-beat-version-2-birthday-song-adult-daughter-to-dad-400537.mp3',
  },
  {
    id: 'celebration',
    name: 'Celebration Memories',
    genre: 'Party & Celebration',
    mood: 'Joyful, warm, memorable',
    tag: 'Celebration',
    file: 'crystaleyeofficial-wedding-birthday-party-anniversary-celebration-background-music-587660.mp3',
  },
  {
    id: 'lifting-guitar',
    name: 'Uplifting Guitar',
    genre: 'Acoustic Guitar',
    mood: 'Warm, hopeful, inspiring',
    tag: 'Acoustic',
    file: 'samuelfjohanns-lifting-guitar-12549.mp3',
  },
  {
    id: 'summer-piano',
    name: 'Sunny Piano Pop',
    genre: 'Pop Piano Loop',
    mood: 'Bright, light, cheerful',
    tag: 'Feel-good',
    file: 'vicatestudio-inspiring-summer-pop-piano-loop-501572.mp3',
  },
].map((track) => ({
  ...track,
  src: `${import.meta.env.BASE_URL}audio/${track.file}`,
}));

const LEGACY_TRACK_IDS = {
  acoustic: 'lifting-guitar',
  cinematic: 'romantic',
  party: 'birthday-beat',
};

export class MusicPlayer {
  constructor() {
    this.isPlaying = false;
    this.audio = null;
  }

  start(trackId = 'birthday-beat') {
    this.stop();
    const resolvedTrackId = LEGACY_TRACK_IDS[trackId] || trackId;
    const track = MUSIC_TRACKS.find((item) => item.id === resolvedTrackId);
    if (!track) {
      throw new Error(`Unknown music track: ${trackId}`);
    }

    const audio = new Audio(track.src);
    audio.loop = true;
    audio.volume = 0.65;
    this.audio = audio;
    this.isPlaying = true;
    audio.play().catch((error) => {
      if (this.audio === audio) {
        this.isPlaying = false;
        this.audio = null;
        console.error(`Unable to play music track "${track.name}":`, error);
      }
    });
  }

  stop() {
    this.isPlaying = false;
    if (this.audio) {
      this.audio.pause();
      this.audio.currentTime = 0;
      this.audio = null;
    }
  }
}

export const globalMusicPlayer = new MusicPlayer();
