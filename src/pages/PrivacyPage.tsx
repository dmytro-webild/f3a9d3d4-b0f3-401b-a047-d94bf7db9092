import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import {
  Shield,
  CheckCircle2,
  Lock,
  Eye,
  CreditCard,
  PhoneCall,
  Mail,
  MapPin,
  Sliders,
  Check,
  RefreshCw,
} from "lucide-react";
import CornerTicks from "@/components/kit/CornerTicks";
import ScrambleLabel from "@/components/kit/ScrambleLabel";
import {
  getConsentSettings,
  saveConsentSettings,
  resetConsentDecision,
  type ConsentSettings,
} from "@/utils/consent";
import { GA_MEASUREMENT_ID, GOOGLE_ADS_TAG, BASE44_WEBHOOK_URL, BASE_STRIPE_URL } from "@/utils/analytics";

export default function PrivacyPage() {
  const [consent, setConsent] = useState<ConsentSettings>(getConsentSettings());
  const [savedMessage, setSavedMessage] = useState(false);
  const [diagnosticResult, setDiagnosticResult] = useState<string | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);

    const handleConsentUpdate = (e: Event) => {
      const customEvent = e as CustomEvent<ConsentSettings>;
      if (customEvent.detail) {
        setConsent(customEvent.detail);
      } else {
        setConsent(getConsentSettings());
      }
    };

    window.addEventListener("digimade-consent-updated", handleConsentUpdate);
    return () => window.removeEventListener("digimade-consent-updated", handleConsentUpdate);
  }, []);

  const handleSave = (updated: ConsentSettings) => {
    const newSettings = saveConsentSettings(updated);
    setConsent(newSettings);
    setSavedMessage(true);
    setTimeout(() => setSavedMessage(false), 2000);
  };

  const runDiagnostics = () => {
    const current = getConsentSettings();
    const result = [
      `Consent Verification Timestamp: ${new Date().toISOString()}`,
      `Necessary Storage: ACTIVE (Required)`,
      `Google Analytics (Property ${GA_MEASUREMENT_ID}): ${current.analytics ? "GRANTED & TRACKING ACTIVE" : "DENIED (Tracking Suppressed)"}`,
      `Google Ads (Tag ${GOOGLE_ADS_TAG}): ${current.advertising ? "GRANTED & ATTRIBUTION ACTIVE" : "DENIED (Conversion Events Suppressed)"}`,
      `Stripe Checkout Attributor: ACTIVE (${BASE_STRIPE_URL})`,
      `Base44 Endpoint: ACTIVE (${BASE44_WEBHOOK_URL})`,
    ].join("\n");
    setDiagnosticResult(result);
  };

  return (
    <div className="relative z-10 w-full min-h-svh py-[var(--section-space)] text-foreground">
      <div className="w-[var(--container)] mx-auto flex flex-col gap-[clamp(2rem,4vw,3.5rem)]">
        
        {/* Header / Hero Section */}
        <section className="kit-glass relative mx-auto w-full p-[1.375rem] lg:p-[clamp(2rem,3.5vw,3.5rem)]">
          <CornerTicks />
          <div className="flex flex-col gap-[clamp(0.75rem,1.4vw,1.25rem)]">
            <div className="flex items-center justify-between flex-wrap gap-4 border-b border-[color-mix(in_srgb,var(--foreground)_15%,transparent)] pb-4">
              <div className="flex items-center gap-2 font-mono text-[length:var(--text-label)] uppercase text-muted-foreground">
                <p aria-hidden="true">+</p>
                <ScrambleLabel text="COMPLIANCE & TRANSPARENCY // PRIVACY POLICY" duration={0.6} />
              </div>
              <Link
                to="/"
                className="btn-secondary text-[length:var(--text-small)] py-2 px-4 self-start sm:self-auto"
              >
                <span className="btn-label">← Return to Main Page</span>
              </Link>
            </div>

            <h1 className="text-balance font-[family-name:var(--font-heading)] text-[length:var(--text-h1)] font-normal tracking-[-0.035em] leading-[0.95] text-foreground">
              Privacy Policy & Consent Controls
            </h1>

            <div className="flex items-center gap-2 font-mono text-[length:var(--text-label)] uppercase text-accent">
              <Shield className="w-3.5 h-3.5" />
              <span>Last Revised: December 2026 • Official Data Disclosures & Interactive Controls</span>
            </div>

            <p className="max-w-[54ch] text-balance font-sans text-[length:var(--text-body)] text-muted-foreground leading-relaxed mt-2">
              At DigiMade.tech, we provide 24/7 AI receptionist and automated lead management solutions. We are committed to transparency regarding how caller data, ad conversion metrics, analytics, cookies, and payment information are collected and processed across our platform.
            </p>
          </div>
        </section>

        {/* Section: Interactive Consent Controls */}
        <section id="consent-controls" className="kit-glass relative mx-auto w-full p-[1.375rem] lg:p-[clamp(2rem,3.5vw,3.5rem)]">
          <CornerTicks />

          <div className="flex flex-col gap-2 pb-4 border-b border-[color-mix(in_srgb,var(--foreground)_15%,transparent)]">
            <div className="flex items-center gap-2 font-mono text-[length:var(--text-label)] uppercase text-accent">
              <Sliders className="w-4 h-4" />
              <ScrambleLabel text="REAL-TIME PRIVACY PREFERENCES" duration={0.5} />
            </div>
            <h2 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h2)] font-normal tracking-[-0.025em] text-foreground">
              Interactive Privacy & Consent Controls
            </h2>
            <p className="font-mono text-[length:var(--text-small)] text-muted-foreground">
              Manage your tracking preferences in real time. Choices take effect immediately.
            </p>
          </div>

          {savedMessage && (
            <motion.div
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="my-4 p-3 border border-accent/40 bg-accent/10 text-accent font-mono text-[length:var(--text-small)] flex items-center gap-2"
            >
              <Check className="w-4 h-4" />
              Consent settings updated successfully and stored in browser session.
            </motion.div>
          )}

          <div className="my-6 grid grid-cols-1 lg:grid-cols-3 gap-[var(--gap)]">
            
            {/* Essential */}
            <div className="kit-card relative border border-[color-mix(in_srgb,var(--foreground)_15%,transparent)] p-[clamp(1.25rem,2vw,1.75rem)] flex flex-col justify-between space-y-4">
              <CornerTicks size="0.625rem" />
              <div>
                <div className="flex items-center justify-between border-b border-[color-mix(in_srgb,var(--foreground)_12%,transparent)] pb-3">
                  <div className="flex items-center gap-2 font-[family-name:var(--font-heading)] font-semibold text-foreground text-[length:var(--text-body)]">
                    <Lock className="w-4 h-4 text-accent" />
                    Essential & Operational
                  </div>
                  <span className="border border-accent/30 bg-accent/10 px-2 py-0.5 text-accent font-mono text-[length:var(--text-label)] uppercase">
                    Always Active
                  </span>
                </div>
                <p className="mt-3 font-sans text-[length:var(--text-small)] text-muted-foreground leading-relaxed">
                  Required for core service execution: Stripe payment routing, Base44 audio demo streaming, and session state preservation.
                </p>
              </div>
              <div className="pt-2 font-mono text-[length:var(--text-label)] text-muted-foreground uppercase border-t border-[color-mix(in_srgb,var(--foreground)_10%,transparent)]">
                Status: Verified Active
              </div>
            </div>

            {/* Analytics */}
            <div className="kit-card relative border border-[color-mix(in_srgb,var(--foreground)_15%,transparent)] p-[clamp(1.25rem,2vw,1.75rem)] flex flex-col justify-between space-y-4">
              <CornerTicks size="0.625rem" />
              <div>
                <div className="flex items-center justify-between border-b border-[color-mix(in_srgb,var(--foreground)_12%,transparent)] pb-3">
                  <div className="flex items-center gap-2 font-[family-name:var(--font-heading)] font-semibold text-foreground text-[length:var(--text-body)]">
                    <Eye className="w-4 h-4 text-accent" />
                    Google Analytics (565332136)
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={consent.analytics}
                      onChange={(e) => handleSave({ ...consent, analytics: e.target.checked })}
                      className="sr-only peer"
                    />
                    <div className="w-9 h-5 bg-input peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-accent" />
                  </label>
                </div>
                <p className="mt-3 font-sans text-[length:var(--text-small)] text-muted-foreground leading-relaxed">
                  Collects aggregated, anonymous usage metrics and demo engagement logs to optimize website responsiveness.
                </p>
              </div>
              <div className="pt-2 font-mono text-[length:var(--text-label)] text-muted-foreground uppercase border-t border-[color-mix(in_srgb,var(--foreground)_10%,transparent)] flex items-center justify-between">
                <span>Status:</span>
                {consent.analytics ? (
                  <span className="text-accent font-semibold">Granted</span>
                ) : (
                  <span className="text-destructive font-semibold">Denied</span>
                )}
              </div>
            </div>

            {/* Google Ads */}
            <div className="kit-card relative border border-[color-mix(in_srgb,var(--foreground)_15%,transparent)] p-[clamp(1.25rem,2vw,1.75rem)] flex flex-col justify-between space-y-4">
              <CornerTicks size="0.625rem" />
              <div>
                <div className="flex items-center justify-between border-b border-[color-mix(in_srgb,var(--foreground)_12%,transparent)] pb-3">
                  <div className="flex items-center gap-2 font-[family-name:var(--font-heading)] font-semibold text-foreground text-[length:var(--text-body)]">
                    <CheckCircle2 className="w-4 h-4 text-accent" />
                    Google Ads (AW-18581800124)
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={consent.advertising}
                      onChange={(e) => handleSave({ ...consent, advertising: e.target.checked })}
                      className="sr-only peer"
                    />
                    <div className="w-9 h-5 bg-input peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-accent" />
                  </label>
                </div>
                <p className="mt-3 font-sans text-[length:var(--text-small)] text-muted-foreground leading-relaxed">
                  Measures ad click conversions, attribution parameters (`gclid`), and checkout initiation without selling user profiles.
                </p>
              </div>
              <div className="pt-2 font-mono text-[length:var(--text-label)] text-muted-foreground uppercase border-t border-[color-mix(in_srgb,var(--foreground)_10%,transparent)] flex items-center justify-between">
                <span>Status:</span>
                {consent.advertising ? (
                  <span className="text-accent font-semibold">Granted</span>
                ) : (
                  <span className="text-destructive font-semibold">Denied</span>
                )}
              </div>
            </div>

          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[color-mix(in_srgb,var(--foreground)_15%,transparent)]">
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => handleSave({ necessary: true, analytics: true, advertising: true })}
                className="btn-primary text-[length:var(--text-small)] py-2 px-4"
              >
                <span className="btn-label">Accept All Preferences</span>
              </button>
              <button
                onClick={() => handleSave({ necessary: true, analytics: false, advertising: false })}
                className="btn-secondary text-[length:var(--text-small)] py-2 px-4"
              >
                <span className="btn-label">Reject Optional Tracking</span>
              </button>
              <button
                onClick={() => {
                  resetConsentDecision();
                }}
                className="py-2 px-3 font-mono text-[length:var(--text-label)] uppercase text-muted-foreground hover:text-foreground border border-[color-mix(in_srgb,var(--foreground)_15%,transparent)] transition-colors flex items-center gap-1.5"
              >
                <RefreshCw className="w-3.5 h-3.5 text-accent" />
                Reset & Re-open Banner
              </button>
            </div>

            <button
              onClick={runDiagnostics}
              className="py-2 px-4 font-mono text-[length:var(--text-label)] uppercase text-accent bg-accent/10 border border-accent/30 hover:bg-accent/20 transition-colors"
            >
              Verify Consent Controls
            </button>
          </div>

          {diagnosticResult && (
            <motion.pre
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="mt-4 p-4 border border-accent/30 bg-[#07080a] text-[length:var(--text-small)] font-mono text-accent overflow-x-auto whitespace-pre-wrap leading-relaxed"
            >
              {diagnosticResult}
            </motion.pre>
          )}
        </section>

        {/* Legal Disclosures Sections Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[var(--gap)]">

          {/* 1. Google Ads */}
          <div className="kit-glass relative p-[clamp(1.25rem,2.5vw,2rem)] space-y-4">
            <CornerTicks size="0.625rem" />
            <div className="flex items-center justify-between border-b border-[color-mix(in_srgb,var(--foreground)_15%,transparent)] pb-3">
              <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] text-foreground font-normal">
                1. Google Ads Conversion Tracking
              </h3>
              <span className="border border-accent/30 bg-accent/10 px-2 py-0.5 text-accent font-mono text-[length:var(--text-label)] uppercase">
                Tag ID: AW-18581800124
              </span>
            </div>
            <p className="font-sans text-[length:var(--text-small)] text-muted-foreground leading-relaxed">
              We utilize Google Ads conversion tags (AW-18581800124) to evaluate advertising effectiveness. When visitors click our ads, a campaign identifier (`gclid`) is captured in session storage to accurately correlate ad traffic with live demo engagement and checkout events.
            </p>
            <ul className="font-mono text-[length:var(--text-small)] text-muted-foreground list-disc list-inside space-y-1 pt-2 border-t border-[color-mix(in_srgb,var(--foreground)_10%,transparent)]">
              <li>Tracked Events: Page Views, Begin Checkout ($29.99 setup), Verified Purchase</li>
              <li>Deduplication: Local keys prevent repeated conversion firing</li>
              <li>Opt-Out: Toggle Google Ads tracking above or use Google Ad Settings</li>
            </ul>
          </div>

          {/* 2. Google Analytics */}
          <div className="kit-glass relative p-[clamp(1.25rem,2.5vw,2rem)] space-y-4">
            <CornerTicks size="0.625rem" />
            <div className="flex items-center justify-between border-b border-[color-mix(in_srgb,var(--foreground)_15%,transparent)] pb-3">
              <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] text-foreground font-normal">
                2. Google Analytics (GA4)
              </h3>
              <span className="border border-accent/30 bg-accent/10 px-2 py-0.5 text-accent font-mono text-[length:var(--text-label)] uppercase">
                Property ID: 565332136
              </span>
            </div>
            <p className="font-sans text-[length:var(--text-small)] text-muted-foreground leading-relaxed">
              Google Analytics (565332136) is integrated to measure general site traffic, device types, operating systems, and page navigation patterns. This aggregated data assists us in optimizing mobile rendering and 3D stage performance across browsers.
            </p>
            <ul className="font-mono text-[length:var(--text-small)] text-muted-foreground list-disc list-inside space-y-1 pt-2 border-t border-[color-mix(in_srgb,var(--foreground)_10%,transparent)]">
              <li>IP Anonymization enabled automatically</li>
              <li>No personal identifiers or caller phone numbers are sent to GA</li>
              <li>Consent mode integration updates storage flags dynamically</li>
            </ul>
          </div>

          {/* 3. Cookies & Session Storage */}
          <div className="kit-glass relative p-[clamp(1.25rem,2.5vw,2rem)] space-y-4">
            <CornerTicks size="0.625rem" />
            <div className="flex items-center justify-between border-b border-[color-mix(in_srgb,var(--foreground)_15%,transparent)] pb-3">
              <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] text-foreground font-normal">
                3. Cookies & Local Storage Practices
              </h3>
              <span className="border border-accent/30 bg-accent/10 px-2 py-0.5 text-accent font-mono text-[length:var(--text-label)] uppercase">
                Storage Key Register
              </span>
            </div>
            <p className="font-sans text-[length:var(--text-small)] text-muted-foreground leading-relaxed">
              DigiMade.tech uses cookies and HTML5 web storage to ensure continuous site functionality:
            </p>
            <div className="space-y-2 font-mono text-[length:var(--text-small)] text-muted-foreground">
              <div className="kit-card relative border border-[color-mix(in_srgb,var(--foreground)_12%,transparent)] p-3">
                <span className="text-foreground font-semibold">`digimade_campaign_params`</span>: Stores URL parameters (gclid, utm_source) to preserve attribution into Stripe Checkout.
              </div>
              <div className="kit-card relative border border-[color-mix(in_srgb,var(--foreground)_12%,transparent)] p-3">
                <span className="text-foreground font-semibold">`digimade_consent_settings`</span>: Stores your consent preference state (`analytics`, `advertising`).
              </div>
              <div className="kit-card relative border border-[color-mix(in_srgb,var(--foreground)_12%,transparent)] p-3">
                <span className="text-foreground font-semibold">`digimade_conv_*`</span>: Transaction deduplication token preventing double-counting ad conversions.
              </div>
            </div>
          </div>

          {/* 4. Stripe Payment Processing */}
          <div className="kit-glass relative p-[clamp(1.25rem,2.5vw,2rem)] space-y-4">
            <CornerTicks size="0.625rem" />
            <div className="flex items-center justify-between border-b border-[color-mix(in_srgb,var(--foreground)_15%,transparent)] pb-3">
              <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] text-foreground font-normal flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-accent" />
                4. Stripe Payment Processing
              </h3>
              <span className="border border-accent/30 bg-accent/10 px-2 py-0.5 text-accent font-mono text-[length:var(--text-label)] uppercase">
                PCI-DSS Endpoint
              </span>
            </div>
            <p className="font-sans text-[length:var(--text-small)] text-muted-foreground leading-relaxed">
              All payment transactions are handled directly through Stripe's secure checkout infrastructure (`buy.stripe.com/14AbJ28Z82Ei8qrem57ss06`). DigiMade.tech never receives or stores raw credit card details on our servers.
            </p>
            <div className="kit-card relative border border-[color-mix(in_srgb,var(--foreground)_12%,transparent)] p-3 font-mono text-[length:var(--text-small)] text-muted-foreground space-y-1">
              <p>• Setup Fee: $29.99 one-time (Price ID: price_1UmKjGKLsRGSHxokRDpTyN5G)</p>
              <p>• Monthly Subscription: $20.00/mo after 27 days (Price ID: price_1UmKjSKLsRGSHxokMAKJKk78)</p>
              <p>• Verification: Verified after-payment redirects pass session IDs without exposing payment credentials.</p>
            </div>
          </div>

          {/* 5. Base44 Customer Data Processing */}
          <div className="kit-glass relative p-[clamp(1.25rem,2.5vw,2rem)] space-y-4 lg:col-span-2">
            <CornerTicks size="0.625rem" />
            <div className="flex items-center justify-between border-b border-[color-mix(in_srgb,var(--foreground)_15%,transparent)] pb-3">
              <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] text-foreground font-normal flex items-center gap-2">
                <PhoneCall className="w-4 h-4 text-accent" />
                5. Base44 Live Voice & Customer Data Processing
              </h3>
              <span className="border border-accent/30 bg-accent/10 px-2 py-0.5 text-accent font-mono text-[length:var(--text-label)] uppercase">
                Backend Integration
              </span>
            </div>
            <p className="font-sans text-[length:var(--text-small)] text-muted-foreground leading-relaxed">
              DigiMade.tech integrates with Base44 (`https://superagent-055af08a.base44.app/functions/digimadeWebCall`) to power the AgentPhone live AI receptionist demo and process customer onboarding details.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-[var(--gap)] pt-2 font-mono text-[length:var(--text-small)]">
              <div className="kit-card relative border border-[color-mix(in_srgb,var(--foreground)_12%,transparent)] p-3">
                <span className="text-foreground font-semibold">Voice Audio & Transcripts</span>
                <p className="mt-1 text-[length:var(--text-label)] text-muted-foreground">Audio streams and conversation logs are encrypted in transit via 256-bit TLS to deliver instant AI speech responses.</p>
              </div>
              <div className="kit-card relative border border-[color-mix(in_srgb,var(--foreground)_12%,transparent)] p-3">
                <span className="text-foreground font-semibold">Caller Phone Numbers</span>
                <p className="mt-1 text-[length:var(--text-label)] text-muted-foreground">Incoming caller IDs are used strictly for lead routing and receptionist call log reporting to business owners.</p>
              </div>
              <div className="kit-card relative border border-[color-mix(in_srgb,var(--foreground)_12%,transparent)] p-3">
                <span className="text-foreground font-semibold">No Data Monetization</span>
                <p className="mt-1 text-[length:var(--text-label)] text-muted-foreground">Caller logs and business configuration data are never sold, rented, or shared with external data brokers.</p>
              </div>
            </div>
          </div>

        </div>

        {/* Section 6: Contact Information & Rights */}
        <section className="kit-glass relative mx-auto w-full p-[1.375rem] lg:p-[clamp(2rem,3.5vw,3.5rem)]">
          <CornerTicks />
          <div className="flex flex-col gap-2 pb-4 border-b border-[color-mix(in_srgb,var(--foreground)_15%,transparent)]">
            <div className="flex items-center gap-2 font-mono text-[length:var(--text-label)] uppercase text-accent">
              <Mail className="w-4 h-4" />
              <ScrambleLabel text="CONTACT & INQUIRIES" duration={0.5} />
            </div>
            <h2 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h2)] font-normal tracking-[-0.025em] text-foreground">
              6. Contact Information & Data Subject Rights
            </h2>
          </div>

          <p className="my-4 font-sans text-[length:var(--text-body)] text-muted-foreground leading-relaxed">
            Under applicable privacy regulations (including CCPA and GDPR frameworks), you have the right to request access to, correction of, or complete deletion of any personal caller logs or account information stored within DigiMade.tech or Base44 systems.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-[var(--gap)] font-mono text-[length:var(--text-small)] pt-2">
            <div className="kit-card relative border border-[color-mix(in_srgb,var(--foreground)_12%,transparent)] p-4 flex items-center gap-3">
              <Mail className="w-5 h-5 text-accent shrink-0" />
              <div>
                <p className="text-muted-foreground text-[length:var(--text-label)] uppercase">Privacy Inquiries</p>
                <a href="mailto:hello@digimade.tech" className="text-foreground hover:text-accent font-semibold transition-colors">
                  hello@digimade.tech
                </a>
              </div>
            </div>

            <div className="kit-card relative border border-[color-mix(in_srgb,var(--foreground)_12%,transparent)] p-4 flex items-center gap-3">
              <PhoneCall className="w-5 h-5 text-accent shrink-0" />
              <div>
                <p className="text-muted-foreground text-[length:var(--text-label)] uppercase">Support Hotline</p>
                <a href="tel:+13313146742" className="text-foreground hover:text-accent font-semibold transition-colors">
                  +1 331-314-6742
                </a>
              </div>
            </div>

            <div className="kit-card relative border border-[color-mix(in_srgb,var(--foreground)_12%,transparent)] p-4 flex items-center gap-3">
              <MapPin className="w-5 h-5 text-accent shrink-0" />
              <div>
                <p className="text-muted-foreground text-[length:var(--text-label)] uppercase">Headquarters</p>
                <p className="text-foreground font-semibold">
                  San Francisco, CA (N 37.78 / W 122.39)
                </p>
              </div>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
