import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Shield, Settings, Check, X, Lock } from "lucide-react";
import CornerTicks from "@/components/kit/CornerTicks";
import ScrambleLabel from "@/components/kit/ScrambleLabel";
import {
  getConsentSettings,
  saveConsentSettings,
  isConsentDecided,
  type ConsentSettings,
} from "@/utils/consent";

export default function ConsentBanner() {
  const [isVisible, setIsVisible] = useState(false);
  const [showPreferences, setShowPreferences] = useState(false);
  const [settings, setSettings] = useState<ConsentSettings>(getConsentSettings());
  const [savedFeedback, setSavedFeedback] = useState(false);

  useEffect(() => {
    if (!isConsentDecided()) {
      setIsVisible(true);
    }

    const handleOpen = () => {
      setSettings(getConsentSettings());
      setIsVisible(true);
    };

    window.addEventListener("digimade-open-consent-banner", handleOpen);
    return () => window.removeEventListener("digimade-open-consent-banner", handleOpen);
  }, []);

  const handleAcceptAll = () => {
    const updated = saveConsentSettings({ analytics: true, advertising: true });
    setSettings(updated);
    setIsVisible(false);
  };

  const handleRejectNonEssential = () => {
    const updated = saveConsentSettings({ analytics: false, advertising: false });
    setSettings(updated);
    setIsVisible(false);
  };

  const handleSavePreferences = () => {
    saveConsentSettings(settings);
    setSavedFeedback(true);
    setTimeout(() => {
      setSavedFeedback(false);
      setIsVisible(false);
    }, 600);
  };

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      <div className="fixed bottom-4 left-4 right-4 z-50 md:left-auto md:right-6 md:max-w-xl">
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.98 }}
          transition={{ duration: 0.3 }}
          className="kit-glass relative border border-[color-mix(in_srgb,var(--foreground)_15%,transparent)] bg-[color-mix(in_srgb,var(--card)_95%,black)] p-5 sm:p-6 shadow-2xl text-foreground"
        >
          <CornerTicks size="0.75rem" />

          <div className="flex items-start justify-between gap-3 pb-3 border-b border-[color-mix(in_srgb,var(--foreground)_15%,transparent)]">
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2 font-mono text-[length:var(--text-label)] uppercase text-accent">
                <Shield className="w-3.5 h-3.5" />
                <ScrambleLabel text="DATA PRIVACY & CONSENT" duration={0.4} />
              </div>
              <h4 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] font-normal tracking-[-0.02em] text-foreground">
                Privacy & Data Consent
              </h4>
            </div>
            <button
              onClick={() => setIsVisible(false)}
              className="p-1.5 text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Dismiss banner"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <p className="my-3 font-sans text-[length:var(--text-small)] text-muted-foreground leading-relaxed">
            DigiMade.tech uses cookies, Google Analytics (Property 565332136), Google Ads tracking (AW-18581800124), Stripe payment, and Base44 processing to optimize customer experience, track conversions, and handle call routing. Read our{" "}
            <Link
              to="/privacy"
              onClick={() => setIsVisible(false)}
              className="text-accent underline hover:opacity-80 transition-opacity font-medium"
            >
              Privacy Policy
            </Link>{" "}
            for full disclosures.
          </p>

          {showPreferences && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="my-3 space-y-2.5 pt-2 border-t border-[color-mix(in_srgb,var(--foreground)_12%,transparent)]"
            >
              <div className="kit-card relative border border-[color-mix(in_srgb,var(--foreground)_15%,transparent)] p-3 text-[length:var(--text-small)] flex items-center justify-between gap-3">
                <div className="flex items-start gap-2.5">
                  <Lock className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                  <div>
                    <span className="font-[family-name:var(--font-heading)] font-semibold text-foreground">Strictly Necessary</span>
                    <p className="text-[length:var(--text-label)] text-muted-foreground">Stripe, Base44 audio processing, session state</p>
                  </div>
                </div>
                <span className="border border-accent/30 bg-accent/10 px-2 py-0.5 text-accent font-mono text-[length:var(--text-label)] uppercase whitespace-nowrap">
                  Always Active
                </span>
              </div>

              <div className="kit-card relative border border-[color-mix(in_srgb,var(--foreground)_15%,transparent)] p-3 text-[length:var(--text-small)] flex items-center justify-between gap-3">
                <div>
                  <span className="font-[family-name:var(--font-heading)] font-semibold text-foreground">Google Analytics (565332136)</span>
                  <p className="text-[length:var(--text-label)] text-muted-foreground">Aggregated usage metrics & demo engagement</p>
                </div>
                <input
                  type="checkbox"
                  checked={settings.analytics}
                  onChange={(e) => setSettings({ ...settings, analytics: e.target.checked })}
                  className="w-4 h-4 accent-accent cursor-pointer"
                />
              </div>

              <div className="kit-card relative border border-[color-mix(in_srgb,var(--foreground)_15%,transparent)] p-3 text-[length:var(--text-small)] flex items-center justify-between gap-3">
                <div>
                  <span className="font-[family-name:var(--font-heading)] font-semibold text-foreground">Google Ads Conversion (AW-18581800124)</span>
                  <p className="text-[length:var(--text-label)] text-muted-foreground">Ad click attribution & checkout conversions</p>
                </div>
                <input
                  type="checkbox"
                  checked={settings.advertising}
                  onChange={(e) => setSettings({ ...settings, advertising: e.target.checked })}
                  className="w-4 h-4 accent-accent cursor-pointer"
                />
              </div>
            </motion.div>
          )}

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[color-mix(in_srgb,var(--foreground)_15%,transparent)]">
            <button
              onClick={() => setShowPreferences(!showPreferences)}
              className="flex items-center gap-1.5 font-mono text-[length:var(--text-label)] uppercase text-muted-foreground hover:text-foreground transition-colors"
            >
              <Settings className="w-3.5 h-3.5 text-accent" />
              {showPreferences ? "Hide Options" : "Preferences"}
            </button>

            <div className="flex items-center gap-2">
              {showPreferences ? (
                <button
                  onClick={handleSavePreferences}
                  className="btn-primary text-[length:var(--text-small)] py-1.5 px-3.5"
                >
                  {savedFeedback ? <Check className="w-3.5 h-3.5 text-accent-foreground inline mr-1" /> : null}
                  <span className="btn-label">{savedFeedback ? "Saved!" : "Save Preferences"}</span>
                </button>
              ) : (
                <>
                  <button
                    onClick={handleRejectNonEssential}
                    className="btn-secondary text-[length:var(--text-small)] py-1.5 px-3.5"
                  >
                    <span className="btn-label">Reject Optional</span>
                  </button>
                  <button
                    onClick={handleAcceptAll}
                    className="btn-primary text-[length:var(--text-small)] py-1.5 px-3.5"
                  >
                    <span className="btn-label">Accept All</span>
                  </button>
                </>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
