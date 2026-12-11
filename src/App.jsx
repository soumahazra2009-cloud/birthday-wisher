import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import HomeView from './components/HomeView';
import StepIndicator from './components/StepIndicator';
import Step1Details from './components/Step1Details';
import Step2Photos from './components/Step2Photos';
import Step3TemplateDuration from './components/Step3TemplateDuration';
import Step4Music from './components/Step4Music';
import Step5Generate from './components/Step5Generate';
import SurpriseView from './components/SurpriseView';
import ShareModal from './components/ShareModal';
import GiftLandingView from './components/GiftLandingView';
import { checkBackendStatus, getProjectCloud, saveProjectCloud } from './services/api';
import { saveProjectLocal, getProjectLocal, generateProjectId } from './services/storage';
import { Eye } from 'lucide-react';

const SAMPLE_DEMO_PHOTOS = [
  {
    id: 'sample-1',
    url: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80',
    caption: "The Day We Couldn't Stop Laughing",
    storyText: "Some memories are stamped into the heart forever. This was one of those days where my stomach literally hurt from laughing so hard with you.",
  },
  {
    id: 'sample-2',
    url: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800&auto=format&fit=crop&q=80',
    caption: "Proof That You Make Everything Better",
    storyText: "No matter how ordinary the day started, your chaotic good energy and radiant smile turned it into an unforgettable adventure.",
  },
  {
    id: 'sample-3',
    url: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=800&auto=format&fit=crop&q=80',
    caption: "Effortlessly Stunning (As Always)",
    storyText: "Not to be dramatic, but this photo belongs in a world-class art gallery under the category 'Priceless Masterpieces'.",
  },
  {
    id: 'sample-4',
    url: 'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?w=800&auto=format&fit=crop&q=80',
    caption: "The Ultimate Partner in Crime",
    storyText: "Life is simply 100x more fun, colorful, and thrilling with you by my side. Thanks for being the best kind of trouble.",
  }
];

const getSeededRandom = (seed) => {
  const value = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return value - Math.floor(value);
};

const HOME_CONSTELLATIONS = Array.from({ length: 8 }, (_, constellationIndex) => ({
  left: `${getSeededRandom(constellationIndex * 2 + 1) * 96}%`,
  top: `${getSeededRandom(constellationIndex * 2 + 2) * 86 + 6}%`,
  stars: Array.from({ length: 7 }, (_, starIndex) => ({
    left: `${getSeededRandom((constellationIndex + 1) * 31 + starIndex * 17) * 84}px`,
    top: `${getSeededRandom((constellationIndex + 1) * 43 + starIndex * 23) * 62}px`,
    size: starIndex === 0 ? 2 : 1,
    delay: `${getSeededRandom((constellationIndex + 1) * 59 + starIndex * 29) * 5}s`,
  })),
}));

const getBirthYearForAgeOnDate = (age, birthMonth, birthDay) => {
  const month = new Date(`${birthMonth} 1, 2000`).getMonth();
  const today = new Date();
  const birthdayHasPassed =
    today.getMonth() > month ||
    (today.getMonth() === month && today.getDate() >= Number(birthDay));
  return String(today.getFullYear() - age - (birthdayHasPassed ? 0 : 1));
};

const readFileAsDataUrl = (file) => new Promise((resolve, reject) => {
  const reader = new FileReader();
  reader.onload = () => {
    if (typeof reader.result === 'string') {
      resolve(reader.result);
    } else {
      reject(new Error(`Could not read photo "${file.name}".`));
    }
  };
  reader.onerror = () => reject(reader.error || new Error(`Could not read photo "${file.name}".`));
  reader.readAsDataURL(file);
});

const prepareProjectForCloud = async (project) => ({
  ...project,
  photos: await Promise.all((project.photos || []).map(async (photo) => {
    const { file, ...photoData } = photo;
    if (file && typeof file.arrayBuffer === 'function') {
      return {
        ...photoData,
        imageDataUrl: await readFileAsDataUrl(file),
        imageName: file.name,
      };
    }
    return photoData;
  })),
});

export default function App() {
  // Navigation View: 'home' | 'create'
  const [currentView, setCurrentView] = useState('home');
  const [currentStep, setCurrentStep] = useState(1);
  const [maxUnlockedStep, setMaxUnlockedStep] = useState(1);

  // Form State
  const [formData, setFormData] = useState({
    personName: '',
    message: '',
    senderName: '',
    birthDay: '15',
    birthMonth: 'August',
    birthYear: '2000',
    flirtyLine1: "Are you tired? Because you've been running through my mind and looking effortlessly stunning all year long.",
    flirtyLine2: "Science confirms: 99% of your photos are a perfect 10/10, and the other 1% broke the camera.",
    flirtyLine3: "Another year older, but somehow twice as gorgeous as last year. Explain yourself immediately.",
    flirtyLine4: "My official birthday contract: I promise to steal 50% of your cake, take 200 candid photos of you, and always be your #1 fan.",
  });

  const [photos, setPhotos] = useState([]);
  const [template, setTemplate] = useState('cinematic');
  const [selectedTrack, setSelectedTrack] = useState('birthday-beat');
  const [sfxEnabled, setSfxEnabled] = useState(true);

  // Project & Surprise State
  const [createdProject, setCreatedProject] = useState(null);
  const [activeSurpriseProject, setActiveSurpriseProject] = useState(null);
  const [previewGiftLandingProject, setPreviewGiftLandingProject] = useState(null);
  const [showShareModal, setShowShareModal] = useState(false);
  const [backendStatus, setBackendStatus] = useState(null);
  const [isPreparingShare, setIsPreparingShare] = useState(false);
  const [shareError, setShareError] = useState('');
  const [isLoadingSurprise, setIsLoadingSurprise] = useState(
    () => new URLSearchParams(window.location.search).has('surprise')
  );
  const [surpriseError, setSurpriseError] = useState('');
  const [giftLandingProject, setGiftLandingProject] = useState(null);
  const [isLoadingGiftLandingProject, setIsLoadingGiftLandingProject] = useState(false);
  const [giftLandingPhotoError, setGiftLandingPhotoError] = useState('');
  const [fullscreenNotice, setFullscreenNotice] = useState('');
  const urlParams = new URLSearchParams(window.location.search);
  const giftId = urlParams.get('gift');
  const isRecipientView = urlParams.has('surprise');
  const giftSenderName = urlParams.get('from') || (giftId ? getProjectLocal(giftId)?.senderName : '');

  // Check backend server status on mount
  useEffect(() => {
    checkBackendStatus().then(status => setBackendStatus(status));
  }, []);

  useEffect(() => {
    if (!giftId) {
      setGiftLandingProject(null);
      setIsLoadingGiftLandingProject(false);
      setGiftLandingPhotoError('');
      return undefined;
    }

    let isCurrent = true;
    setGiftLandingProject(null);
    setGiftLandingPhotoError('');
    setIsLoadingGiftLandingProject(true);

    getProjectCloud(giftId)
      .then(result => {
        if (!result.project || result.project.id !== giftId) {
          throw new Error('This birthday surprise could not be found.');
        }
        if (isCurrent) {
          saveProjectLocal(result.project);
          setGiftLandingProject(result.project);
        }
      })
      .catch(error => {
        if (isCurrent) {
          setGiftLandingPhotoError(error.message || 'The surprise photos could not be loaded.');
        }
      })
      .finally(() => {
        if (isCurrent) setIsLoadingGiftLandingProject(false);
      });

    return () => {
      isCurrent = false;
    };
  }, [giftId]);

  // Shared surprise data must be loaded from the backend on the recipient's device.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const surpriseId = params.get('surprise');
    if (!surpriseId) return undefined;

    let isCurrent = true;
    const loadSurprise = async () => {
      try {
        const result = await getProjectCloud(surpriseId);
        if (!result.project || result.project.id !== surpriseId) {
          throw new Error('This birthday surprise could not be found.');
        }
        if (isCurrent) {
          saveProjectLocal(result.project);
          setActiveSurpriseProject(result.project);
        }
      } catch (error) {
        const localProject = getProjectLocal(surpriseId);
        if (isCurrent && localProject) {
          setActiveSurpriseProject(localProject);
        } else if (isCurrent) {
          setSurpriseError(error.message || 'This birthday surprise could not be loaded.');
        }
      } finally {
        if (isCurrent) setIsLoadingSurprise(false);
      }
    };

    loadSurprise();
    return () => {
      isCurrent = false;
    };
  }, []);

  const updateFormData = (fields) => {
    setFormData(prev => ({ ...prev, ...fields }));
  };

  const updatePhotos = (newPhotos) => {
    setPhotos(newPhotos);
  };

  const goToStep = (step) => {
    setCurrentStep(step);
    if (step > maxUnlockedStep) {
      setMaxUnlockedStep(step);
    }
  };

  const buildCurrentProject = () => {
    return {
      id: generateProjectId(),
      personName: formData.personName || 'Alex',
      birthDay: formData.birthDay || '15',
      birthMonth: formData.birthMonth || 'August',
      birthYear: formData.birthYear || '2000',
      flirtyLine1: formData.flirtyLine1 || "Are you tired? Because you've been running through my mind and looking effortlessly stunning all year long.",
      flirtyLine2: formData.flirtyLine2 || "Science confirms: 99% of your photos are a perfect 10/10, and the other 1% broke the camera.",
      flirtyLine3: formData.flirtyLine3 || "Another year older, but somehow twice as gorgeous as last year. Explain yourself immediately.",
      flirtyLine4: formData.flirtyLine4 || "My official birthday contract: I promise to steal 50% of your cake, take 200 candid photos of you, and always be your #1 fan.",
      message: formData.message || 'Happy Birthday! 🎂 May your day be filled with endless joy and laughter!',
      senderName: formData.senderName || '',
      photos: photos.map(p => ({
        id: p.id,
        url: p.url,
        caption: p.caption,
        storyText: p.storyText || p.caption,
        file: p.file,
        name: p.name,
      })),
      template,
      track: selectedTrack,
      sfxEnabled,
      createdAt: new Date().toISOString(),
    };
  };

  const handleGenerateLocal = () => {
    const newProject = buildCurrentProject();
    saveProjectLocal(newProject);
    setCreatedProject(newProject);
    setActiveSurpriseProject(newProject);
  };

  const handleInstantPreview = () => {
    const previewProj = buildCurrentProject();
    saveProjectLocal(previewProj);
    setCreatedProject(previewProj);
    setActiveSurpriseProject(previewProj);
  };

  const handleDemoSurprise = (chosenTemplate = 'cinematic') => {
    const demoProj = {
      id: 'demo-magic-' + Date.now().toString(36),
      personName: 'Sophia',
      milestone: '23rd Birthday ✨',
      birthDay: '24',
      birthMonth: 'September',
      birthYear: getBirthYearForAgeOnDate(23, 'September', 24),
      flirtyLine1: "Are you tired? Because you've been running through my mind and looking effortlessly stunning all year long.",
      flirtyLine2: "Science confirms: 99% of your photos are a perfect 10/10, and the other 1% broke the camera.",
      flirtyLine3: "Another year older, but somehow twice as gorgeous as last year. Explain yourself immediately.",
      flirtyLine4: "My official birthday contract: I promise to steal 50% of your cake, take 200 candid photos of you, and always be your #1 fan.",
      message: "Happy Birthday Sophia! 🎂 You bring so much light and laughter wherever you go. May this year be your most extraordinary adventure yet!",
      senderName: 'With love, Liam',
      photos: SAMPLE_DEMO_PHOTOS,
      template: chosenTemplate,
      track: 'birthday-beat',
      sfxEnabled: true,
      createdAt: new Date().toISOString(),
    };
    saveProjectLocal(demoProj);
    setCreatedProject(null);
    setActiveSurpriseProject(demoProj);
  };

  const handleOpenShare = async () => {
    const project = activeSurpriseProject || createdProject;
    if (!project || isPreparingShare) return;

    setIsPreparingShare(true);
    setShareError('');
    try {
      const result = await saveProjectCloud(await prepareProjectForCloud(project));
      if (!result.project) {
        throw new Error('The server did not return the saved surprise.');
      }
      saveProjectLocal(result.project);
      setCreatedProject(result.project);
      setActiveSurpriseProject(result.project);
      setShowShareModal(true);
    } catch (error) {
      setShareError(error.message || 'Could not prepare the share link.');
    } finally {
      setIsPreparingShare(false);
    }
  };

  const handleContinueToSurprise = async (surpriseId, loadedProject) => {
    setIsLoadingSurprise(true);
    setSurpriseError('');
    setFullscreenNotice('');

    const rootElement = document.documentElement;
    if (!document.fullscreenElement) {
      if (typeof rootElement.requestFullscreen === 'function') {
        try {
          rootElement.requestFullscreen().catch(() => {
            setFullscreenNotice('Your browser blocked full-screen mode; the surprise will still fill the page.');
          });
        } catch {
          setFullscreenNotice('Your browser blocked full-screen mode; the surprise will still fill the page.');
        }
      } else {
        setFullscreenNotice('Full-screen mode is not supported by this browser; the surprise will still fill the page.');
      }
    }

    try {
      const project = loadedProject && loadedProject.id === surpriseId
        ? loadedProject
        : (await getProjectCloud(surpriseId)).project;
      if (!project || project.id !== surpriseId) {
        throw new Error('This birthday surprise could not be found.');
      }

      saveProjectLocal(project);
      const surpriseUrl = new URL(window.location.href);
      surpriseUrl.searchParams.delete('gift');
      surpriseUrl.searchParams.delete('from');
      surpriseUrl.searchParams.set('surprise', surpriseId);
      window.history.replaceState({}, '', surpriseUrl);
      setActiveSurpriseProject(project);
    } catch (error) {
      setSurpriseError(error.message || 'This birthday surprise could not be loaded.');
    } finally {
      setIsLoadingSurprise(false);
    }
  };

  const handleOpenRecipientPreview = () => {
    const project = activeSurpriseProject || createdProject;
    if (!project) return;

    setShowShareModal(false);
    setActiveSurpriseProject(null);
    setPreviewGiftLandingProject(project);
  };

  const resetAll = () => {
    setFormData({
      personName: '',
      message: '',
      senderName: '',
      birthDay: '15',
      birthMonth: 'August',
      birthYear: '2000',
      flirtyLine1: "Are you tired? Because you've been running through my mind and looking effortlessly stunning all year long.",
      flirtyLine2: "Science confirms: 99% of your photos are a perfect 10/10, and the other 1% broke the camera.",
      flirtyLine3: "Another year older, but somehow twice as gorgeous as last year. Explain yourself immediately.",
      flirtyLine4: "My official birthday contract: I promise to steal 50% of your cake, take 200 candid photos of you, and always be your #1 fan.",
    });
    setPhotos([]);
    setTemplate('cinematic');
    setSelectedTrack('birthday-beat');
    setCurrentStep(1);
    setMaxUnlockedStep(1);
    setCreatedProject(null);
    setActiveSurpriseProject(null);
    setPreviewGiftLandingProject(null);
    setShowShareModal(false);
    setCurrentView('create');

    if (window.history.pushState) {
      const cleanUrl = window.location.protocol + '//' + window.location.host + window.location.pathname;
      window.history.pushState({ path: cleanUrl }, '', cleanUrl);
    }
  };

  const shareProject = activeSurpriseProject || createdProject;
  const shareParams = new URLSearchParams();
  if (shareProject) {
    shareParams.set('gift', shareProject.id);
    if (shareProject.senderName) {
      shareParams.set('from', shareProject.senderName);
    }
  }
  const shareUrl = shareProject
    ? `${window.location.origin}${window.location.pathname}?${shareParams.toString()}`
    : '';

  if (giftId) {
    return (
      <GiftLandingView
        surpriseId={giftId}
        senderName={giftSenderName}
        project={giftLandingProject}
        isLoadingPhotos={isLoadingGiftLandingProject}
        photoError={giftLandingPhotoError}
        isLoading={isLoadingSurprise}
        error={surpriseError}
        onContinue={handleContinueToSurprise}
      />
    );
  }

  if (previewGiftLandingProject) {
    return (
      <GiftLandingView
        surpriseId={previewGiftLandingProject.id}
        senderName={previewGiftLandingProject.senderName}
        project={previewGiftLandingProject}
        isLoadingPhotos={false}
        photoError=""
        isLoading={false}
        error=""
        onContinue={() => {
          setActiveSurpriseProject(previewGiftLandingProject);
          setPreviewGiftLandingProject(null);
        }}
      />
    );
  }

  if (isLoadingSurprise) {
    return (
      <div className="app-shell" style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: '24px' }}>
        <main className="glass-panel" role="status" style={{ maxWidth: '520px', padding: '32px', textAlign: 'center' }}>
          <h1 className="gradient-text-magic">Opening your birthday surprise…</h1>
          <p style={{ color: 'var(--text-muted)' }}>Loading the memories and message for you.</p>
        </main>
      </div>
    );
  }

  if (surpriseError) {
    return (
      <div className="app-shell" style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: '24px' }}>
        <main className="glass-panel" role="alert" style={{ maxWidth: '520px', padding: '32px', textAlign: 'center' }}>
          <h1 className="gradient-text-magic">Surprise link unavailable</h1>
          <p style={{ color: 'var(--text-muted)' }}>{surpriseError}</p>
          <a href={window.location.pathname} className="btn-primary" style={{ textDecoration: 'none' }}>
            Visit Birthday Wishers
          </a>
        </main>
      </div>
    );
  }

  // If viewing Surprise Story Experience
  if (activeSurpriseProject) {
    return (
      <>
        <SurpriseView
          project={activeSurpriseProject}
          isRecipientView={isRecipientView}
          isPreparingShare={isPreparingShare}
          onExit={() => {
            setActiveSurpriseProject(null);
            setCurrentView('home');
          }}
          onOpenShare={handleOpenShare}
        />

        {(isPreparingShare || shareError || fullscreenNotice) && (
          <div
            role={shareError ? 'alert' : 'status'}
            style={{
              position: 'fixed',
              top: '16px',
              left: '50%',
              transform: 'translateX(-50%)',
              zIndex: 1100,
              maxWidth: 'calc(100vw - 32px)',
              padding: '12px 18px',
              borderRadius: '12px',
              color: '#fff',
              background: shareError ? 'rgba(127, 29, 29, 0.96)' : 'rgba(30, 41, 59, 0.96)',
              border: '1px solid rgba(255,255,255,0.2)',
            }}
          >
            {shareError || fullscreenNotice || 'Saving your surprise so the recipient can open it…'}
          </div>
        )}

        {showShareModal && (
          <ShareModal
            project={activeSurpriseProject}
            shareUrl={shareUrl}
            onClose={() => setShowShareModal(false)}
            onOpenSurpriseView={handleOpenRecipientPreview}
          />
        )}
      </>
    );
  }

  return (
    <div className={`app-shell${currentView === 'home' ? ' home-view' : ''}`}>
      <div className="ambient-background" aria-hidden="true">
        <div className="ambient-orb ambient-orb-one" />
        <div className="ambient-orb ambient-orb-two" />
        <div className="ambient-orb ambient-orb-three" />
        <div className="sparkle-field">
          {Array.from({ length: currentView === 'home' ? 220 : 28 }, (_, i) => (
            <span
              key={i}
              className="floating-sparkle"
              style={{
                '--x': `${(i * 37 + 13) % 100}%`,
                '--y': `${(i * 61 + 17) % 96}%`,
                '--delay': `${(i % 7) * 0.45}s`,
                '--size': `${1 + (i % 21 === 0 ? 2 : i % 5 === 0 ? 1 : 0)}px`,
              }}
            />
          ))}
        </div>
      </div>
      {currentView === 'home' && (
        <div className="home-aurora-field" aria-hidden="true">
          <svg className="home-aurora-svg" viewBox="0 0 1440 900" preserveAspectRatio="none">
            <defs>
              <linearGradient id="homeAuroraGradientOne" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#10b981" stopOpacity="0" />
                <stop offset="0.28" stopColor="#10b981" stopOpacity="0.08" />
                <stop offset="0.52" stopColor="#2dd4bf" stopOpacity="0.34" />
                <stop offset="0.69" stopColor="#38bdf8" stopOpacity="0.14" />
                <stop offset="1" stopColor="#10b981" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="homeAuroraGradientTwo" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#34d399" stopOpacity="0" />
                <stop offset="0.36" stopColor="#34d399" stopOpacity="0.11" />
                <stop offset="0.58" stopColor="#22d3ee" stopOpacity="0.26" />
                <stop offset="0.78" stopColor="#2dd4bf" stopOpacity="0.1" />
                <stop offset="1" stopColor="#34d399" stopOpacity="0" />
              </linearGradient>
              <filter id="homeAuroraBlur" x="-25%" y="-40%" width="150%" height="180%">
                <feGaussianBlur stdDeviation="42" />
              </filter>
              <filter id="homeAuroraSoftBlur" x="-25%" y="-40%" width="150%" height="180%">
                <feGaussianBlur stdDeviation="28" />
              </filter>
            </defs>
            <g className="home-aurora-flow home-aurora-flow-one" filter="url(#homeAuroraBlur)">
              <path
                d="M-70 105 C70 10 180 240 335 145 S560 35 710 155 S925 285 1080 125 S1320 55 1510 0 L1510 410 C1340 475 1280 305 1110 430 S900 500 735 390 S515 545 345 440 S130 590 -70 500 Z"
                fill="url(#homeAuroraGradientOne)"
              />
            </g>
            <g className="home-aurora-flow home-aurora-flow-two" filter="url(#homeAuroraSoftBlur)">
              <path
                d="M-60 265 C105 125 230 375 395 270 S620 185 770 278 S985 385 1150 245 S1380 190 1500 125 L1500 380 C1340 455 1270 330 1115 465 S895 555 735 445 S505 625 345 510 S135 680 -60 595 Z"
                fill="url(#homeAuroraGradientTwo)"
              />
            </g>
          </svg>
          <div className="home-constellations">
            {HOME_CONSTELLATIONS.map((constellation, constellationIndex) => (
              <span
                className="home-constellation"
                key={constellationIndex}
                style={{ left: constellation.left, top: constellation.top }}
              >
                {constellation.stars.map((star, starIndex) => (
                  <span
                    className="home-constellation-star"
                    key={starIndex}
                    style={{
                      left: star.left,
                      top: star.top,
                      width: `${star.size}px`,
                      height: `${star.size}px`,
                      '--constellation-delay': star.delay,
                    }}
                  />
                ))}
              </span>
            ))}
          </div>
          <span className="home-falling-star home-falling-star-one" />
          <span className="home-falling-star home-falling-star-two" />
          <span className="home-falling-star home-falling-star-three" />
        </div>
      )}

      <div className="page-content" style={{ maxWidth: currentView === 'home' ? '1060px' : '860px' }}>
      <Header
        currentView={currentView}
        onGoHome={() => setCurrentView('home')}
        onGoCreate={() => setCurrentView('create')}
        onGoDemo={() => handleDemoSurprise('cinematic')}
        onReset={resetAll}
      />

      {/* VIEW 1: HOME PAGE */}
      {currentView === 'home' && (
        <HomeView
          onStartCreate={() => setCurrentView('create')}
          onOpenDemo={() => handleDemoSurprise('cinematic')}
          onSelectThemeDemo={(themeId) => handleDemoSurprise(themeId)}
        />
      )}

      {/* VIEW 2: CREATE WIZARD */}
      {currentView === 'create' && (
        <>
          {/* Floating Instant Preview Button */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '14px' }}>
            <button
              type="button"
              onClick={handleInstantPreview}
              className="btn-secondary"
              style={{
                borderRadius: '999px',
                padding: '8px 18px',
                fontSize: '13px',
                background: 'rgba(251, 191, 36, 0.12)',
                border: '1px solid rgba(251, 191, 36, 0.35)',
                color: '#fbbf24',
              }}
            >
              <Eye size={15} /> Preview Surprise Story ✨
            </button>
          </div>

          {/* Stepper Navigation */}
          <StepIndicator
            currentStep={currentStep}
            onStepClick={(s) => setCurrentStep(s)}
            maxUnlockedStep={maxUnlockedStep}
          />

          {/* Step Views */}
          <main>
            {currentStep === 1 && (
              <Step1Details
                formData={formData}
                updateFormData={updateFormData}
                onNext={() => goToStep(2)}
              />
            )}

            {currentStep === 2 && (
              <Step2Photos
                photos={photos}
                updatePhotos={updatePhotos}
                onNext={() => goToStep(3)}
                onBack={() => setCurrentStep(1)}
              />
            )}

            {currentStep === 3 && (
              <Step3TemplateDuration
                template={template}
                setTemplate={setTemplate}
                onNext={() => goToStep(4)}
                onBack={() => setCurrentStep(2)}
              />
            )}

            {currentStep === 4 && (
              <Step4Music
                selectedTrack={selectedTrack}
                setSelectedTrack={setSelectedTrack}
                sfxEnabled={sfxEnabled}
                setSfxEnabled={setSfxEnabled}
                onNext={() => goToStep(5)}
                onBack={() => setCurrentStep(3)}
              />
            )}

            {currentStep === 5 && (
              <Step5Generate
                formData={formData}
                photos={photos}
                template={template}
                selectedTrack={selectedTrack}
                onGenerateLocal={handleGenerateLocal}
                onBack={() => setCurrentStep(4)}
              />
            )}
          </main>
        </>
      )}

      {/* Share Modal with QR Code and Surprise Link */}
      {showShareModal && (createdProject || activeSurpriseProject) && (
        <ShareModal
          project={activeSurpriseProject || createdProject}
          shareUrl={shareUrl}
          onClose={() => setShowShareModal(false)}
          onOpenSurpriseView={handleOpenRecipientPreview}
        />
      )}
      </div>
    </div>
  );
}
