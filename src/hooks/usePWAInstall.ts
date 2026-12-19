import { useEffect, useState } from 'react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

type InstallStateSnapshot = {
  deferredPrompt: BeforeInstallPromptEvent | null;
  isInstalled: boolean;
};

let globalDeferredPrompt: BeforeInstallPromptEvent | null = null;
let globalIsInstalled = false;
let globalListenersInitialized = false;
const subscribers = new Set<(snapshot: InstallStateSnapshot) => void>();

function detectStandalone(): boolean {
  if (typeof window === 'undefined') return false;
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    (window.navigator as unknown as { standalone?: boolean }).standalone === true
  );
}

function detectIOS(): boolean {
  if (typeof window === 'undefined') return false;
  const userAgent = window.navigator.userAgent.toLowerCase();
  return /iphone|ipad|ipod/.test(userAgent) && !(window as unknown as { MSStream?: unknown }).MSStream;
}

function notifySubscribers() {
  const snapshot: InstallStateSnapshot = {
    deferredPrompt: globalDeferredPrompt,
    isInstalled: globalIsInstalled,
  };
  subscribers.forEach((cb) => cb(snapshot));
}

function initGlobalPWAListeners() {
  if (typeof window === 'undefined' || globalListenersInitialized) return;
  globalListenersInitialized = true;
  globalIsInstalled = detectStandalone();

  window.addEventListener('beforeinstallprompt', (e: Event) => {
    e.preventDefault();
    globalDeferredPrompt = e as BeforeInstallPromptEvent;
    notifySubscribers();
  });

  window.addEventListener('appinstalled', () => {
    globalIsInstalled = true;
    globalDeferredPrompt = null;
    notifySubscribers();
  });

  const mediaQuery = window.matchMedia?.('(display-mode: standalone)');
  if (mediaQuery?.addEventListener) {
    mediaQuery.addEventListener('change', (e) => {
      globalIsInstalled = e.matches || detectStandalone();
      if (globalIsInstalled) globalDeferredPrompt = null;
      notifySubscribers();
    });
  }
}

// Attach listeners at module load so conditionally mounted components (like mobile drawer)
// never miss the browser's one-time beforeinstallprompt event.
initGlobalPWAListeners();

export function usePWAInstall() {
  const [snapshot, setSnapshot] = useState<InstallStateSnapshot>(() => {
    initGlobalPWAListeners();
    return {
      deferredPrompt: globalDeferredPrompt,
      isInstalled: globalIsInstalled,
    };
  });
  const [isIOS, setIsIOS] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    initGlobalPWAListeners();
    setIsIOS(detectIOS());

    // Sync with latest global state in case beforeinstallprompt fired before mount
    setSnapshot({
      deferredPrompt: globalDeferredPrompt,
      isInstalled: detectStandalone() || globalIsInstalled,
    });

    const handleChange = (next: InstallStateSnapshot) => {
      setSnapshot(next);
    };
    subscribers.add(handleChange);
    return () => {
      subscribers.delete(handleChange);
    };
  }, []);

  const install = async (): Promise<'accepted' | 'dismissed' | 'unavailable'> => {
    const promptEvent = globalDeferredPrompt;
    if (!promptEvent) return 'unavailable';

    try {
      await promptEvent.prompt();
      const { outcome } = await promptEvent.userChoice;
      // A BeforeInstallPromptEvent can only be used once
      globalDeferredPrompt = null;
      if (outcome === 'accepted') {
        globalIsInstalled = true;
      }
      notifySubscribers();
      return outcome;
    } catch (err) {
      console.warn('PWA install prompt error:', err);
      globalDeferredPrompt = null;
      notifySubscribers();
      return 'unavailable';
    }
  };

  return {
    isInstallable: !!snapshot.deferredPrompt,
    isInstalled: snapshot.isInstalled,
    isIOS,
    install,
  };
}
