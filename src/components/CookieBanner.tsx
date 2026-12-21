import { useEffect, useState } from 'react';
import { SlidersHorizontal, X } from 'lucide-react';

export interface CookiePreferences {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
  decidedAt: string;
}

const STORAGE_KEY = 'vindas_cookie_consent_v1';

export function getSavedCookiePreferences(): CookiePreferences | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CookiePreferences>;
    if (typeof parsed.analytics !== 'boolean' || typeof parsed.marketing !== 'boolean') {
      return null;
    }
    return {
      necessary: true,
      analytics: parsed.analytics,
      marketing: parsed.marketing,
      decidedAt: typeof parsed.decidedAt === 'string' ? parsed.decidedAt : new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

interface CookieBannerProps {
  forceOpen: boolean;
  onCloseForce: () => void;
}

export function CookieBanner({ forceOpen, onCloseForce }: CookieBannerProps) {
  const [visible, setVisible] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);

  useEffect(() => {
    const saved = getSavedCookiePreferences();
    if (saved) {
      setAnalytics(saved.analytics);
      setMarketing(saved.marketing);
      setVisible(false);
    } else {
      // Gentle delay so the alpine hero greets the visitor cleanly first
      const timer = window.setTimeout(() => setVisible(true), 700);
      return () => window.clearTimeout(timer);
    }
  }, []);

  useEffect(() => {
    if (forceOpen) {
      const saved = getSavedCookiePreferences();
      if (saved) {
        setAnalytics(saved.analytics);
        setMarketing(saved.marketing);
      }
      setShowSettings(true);
      setVisible(true);
    }
  }, [forceOpen]);

  const savePreferences = (nextAnalytics: boolean, nextMarketing: boolean) => {
    const payload: CookiePreferences = {
      necessary: true,
      analytics: nextAnalytics,
      marketing: nextMarketing,
      decidedAt: new Date().toISOString(),
    };
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota / privacy mode errors
    }
    setAnalytics(nextAnalytics);
    setMarketing(nextMarketing);
    setShowSettings(false);
    setVisible(false);
    onCloseForce();
  };

  if (!visible) return null;

  return (
    <aside
      role="dialog"
      aria-live="polite"
      aria-label="Cookieinställningar"
      className="fixed inset-x-3 bottom-3 sm:inset-x-auto sm:left-6 sm:bottom-6 z-40 sm:w-full sm:max-w-[360px] bg-[#0B1633] text-white border border-white/15 shadow-2xl anim-alpine-rise"
    >
      <div className="p-4 sm:p-5 space-y-3.5">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <h2 className="text-sm font-extrabold tracking-tight text-white">
              Vi använder cookies
            </h2>
            <p className="text-xs leading-relaxed text-white/75">
              Nödvändiga cookies håller sidan fungerande. Du väljer själv om du vill tillåta
              statistik och marknadsföring.
            </p>
          </div>
          {forceOpen && (
            <button
              type="button"
              onClick={() => {
                setVisible(false);
                setShowSettings(false);
                onCloseForce();
              }}
              aria-label="Stäng cookierutan"
              className="flex h-8 w-8 shrink-0 items-center justify-center text-white/75 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {showSettings && (
          <div className="space-y-2.5 border-t border-b border-white/12 py-3 text-xs">
            <label className="flex items-center justify-between gap-3">
              <span>
                <span className="block font-bold text-white">Nödvändiga</span>
                <span className="text-white/60">Krävs för att sidan ska fungera</span>
              </span>
              <input
                type="checkbox"
                checked
                disabled
                className="h-4 w-4 accent-[#F8EC3B] opacity-70"
              />
            </label>

            <label className="flex items-center justify-between gap-3 cursor-pointer">
              <span>
                <span className="block font-bold text-white">Statistik</span>
                <span className="text-white/60">Hjälper oss förstå hur sidan används</span>
              </span>
              <input
                type="checkbox"
                checked={analytics}
                onChange={(e) => setAnalytics(e.target.checked)}
                className="h-4 w-4 accent-[#F8EC3B] cursor-pointer"
              />
            </label>

            <label className="flex items-center justify-between gap-3 cursor-pointer">
              <span>
                <span className="block font-bold text-white">Marknadsföring</span>
                <span className="text-white/60">Anpassade erbjudanden i andra kanaler</span>
              </span>
              <input
                type="checkbox"
                checked={marketing}
                onChange={(e) => setMarketing(e.target.checked)}
                className="h-4 w-4 accent-[#F8EC3B] cursor-pointer"
              />
            </label>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => savePreferences(true, true)}
            className="flex-1 min-h-[40px] bg-[#F8EC3B] px-3.5 py-2 text-xs font-extrabold text-[#0B1633] hover:bg-white transition-colors whitespace-nowrap cursor-pointer"
          >
            Godkänn alla
          </button>

          {showSettings ? (
            <button
              type="button"
              onClick={() => savePreferences(analytics, marketing)}
              className="flex-1 min-h-[40px] border border-white/25 px-3.5 py-2 text-xs font-bold text-white hover:bg-white/10 transition-colors whitespace-nowrap cursor-pointer"
            >
              Spara val
            </button>
          ) : (
            <button
              type="button"
              onClick={() => savePreferences(false, false)}
              className="flex-1 min-h-[40px] border border-white/25 px-3.5 py-2 text-xs font-bold text-white hover:bg-white/10 transition-colors whitespace-nowrap cursor-pointer"
            >
              Endast nödvändiga
            </button>
          )}
        </div>

        {!showSettings && (
          <button
            type="button"
            onClick={() => setShowSettings(true)}
            className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-white/70 hover:text-[#F8EC3B] transition-colors cursor-pointer"
          >
            <SlidersHorizontal className="h-3 w-3" />
            Anpassa cookies
          </button>
        )}
      </div>
    </aside>
  );
}
