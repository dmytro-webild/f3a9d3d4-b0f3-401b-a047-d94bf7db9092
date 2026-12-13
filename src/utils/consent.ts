export interface ConsentSettings {
  necessary: boolean;
  analytics: boolean;
  advertising: boolean;
}

const STORAGE_KEY = "digimade_consent_settings";
const DECIDED_KEY = "digimade_consent_decided";

export const DEFAULT_CONSENT: ConsentSettings = {
  necessary: true,
  analytics: true,
  advertising: true,
};

export function getConsentSettings(): ConsentSettings {
  if (typeof window === "undefined") return DEFAULT_CONSENT;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        necessary: true,
        analytics: Boolean(parsed.analytics),
        advertising: Boolean(parsed.advertising),
      };
    }
  } catch {
    // fallback to defaults on error
  }
  return DEFAULT_CONSENT;
}

export function isConsentDecided(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return localStorage.getItem(DECIDED_KEY) === "true";
  } catch {
    return false;
  }
}

export function saveConsentSettings(settings: Partial<ConsentSettings>): ConsentSettings {
  const current = getConsentSettings();
  const updated: ConsentSettings = {
    necessary: true,
    analytics: settings.analytics ?? current.analytics,
    advertising: settings.advertising ?? current.advertising,
  };

  if (typeof window !== "undefined") {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      localStorage.setItem(DECIDED_KEY, "true");
    } catch {
      // storage error handling
    }

    // Update Google Tag consent mode if available
    if (window.gtag) {
      window.gtag("consent", "update", {
        analytics_storage: updated.analytics ? "granted" : "denied",
        ad_storage: updated.advertising ? "granted" : "denied",
        ad_user_data: updated.advertising ? "granted" : "denied",
        ad_personalization: updated.advertising ? "granted" : "denied",
      });
    }

    window.dispatchEvent(new CustomEvent("digimade-consent-updated", { detail: updated }));
  }

  return updated;
}

export function resetConsentDecision(): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.removeItem(DECIDED_KEY);
  } catch {
    // ignore
  }
  window.dispatchEvent(new Event("digimade-open-consent-banner"));
}
