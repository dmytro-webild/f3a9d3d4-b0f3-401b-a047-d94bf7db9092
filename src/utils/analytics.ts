// Google Analytics Property: 565332136
// Google Ads Tag: AW-18581800124
// Base44 Webhook Endpoint: https://superagent-055af08a.base44.app/functions/digimadeWebCall

import { getConsentSettings } from "./consent";

export const GA_MEASUREMENT_ID = "565332136";
export const GOOGLE_ADS_TAG = "AW-18581800124";
export const BASE44_WEBHOOK_URL = "https://superagent-055af08a.base44.app/functions/digimadeWebCall";
export const BASE_STRIPE_URL = "https://buy.stripe.com/14AbJ28Z82Ei8qrem57ss06";

const CAMPAIGN_STORAGE_KEY = "digimade_campaign_params";
const DEDUPLICATION_KEY_PREFIX = "digimade_conv_";

export interface CampaignParams {
  gclid?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
  [key: string]: string | undefined;
}

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Extracts and stores campaign parameters from the current URL.
 */
export function captureAndStoreCampaignParams(): CampaignParams {
  if (typeof window === "undefined") return {};

  const params: CampaignParams = {};
  const searchParams = new URLSearchParams(window.location.search);

  const keys = ["gclid", "utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"];
  let found = false;

  keys.forEach((key) => {
    const val = searchParams.get(key);
    if (val) {
      params[key] = val;
      found = true;
    }
  });

  if (found) {
    try {
      sessionStorage.setItem(CAMPAIGN_STORAGE_KEY, JSON.stringify(params));
    } catch {
      // ignore storage issues
    }
    return params;
  }

  try {
    const stored = sessionStorage.getItem(CAMPAIGN_STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored) as CampaignParams;
    }
  } catch {
    // ignore
  }

  return {};
}

/**
 * Appends preserved campaign attribution parameters to the Stripe Checkout URL.
 */
export function getAttributedStripeCheckoutUrl(baseUrl: string = BASE_STRIPE_URL): string {
  const campaign = captureAndStoreCampaignParams();
  if (!campaign || Object.keys(campaign).length === 0) {
    return baseUrl;
  }

  try {
    const url = new URL(baseUrl);
    Object.entries(campaign).forEach(([k, v]) => {
      if (v) {
        url.searchParams.set(k, v);
      }
    });

    if (campaign.gclid && !url.searchParams.has("client_reference_id")) {
      url.searchParams.set("client_reference_id", campaign.gclid);
    }

    return url.toString();
  } catch {
    return baseUrl;
  }
}

/**
 * Sends event tracking payloads to Base44.
 */
async function sendBase44Event(payload: Record<string, unknown>): Promise<void> {
  try {
    const campaign = captureAndStoreCampaignParams();
    await fetch(BASE44_WEBHOOK_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...payload,
        ...campaign,
        timestamp: new Date().toISOString(),
      }),
      keepalive: true,
    });
  } catch (err) {
    console.warn("Base44 event tracking network call skipped:", err);
  }
}

/**
 * Track ad visitors on page load (without duplicate calls), respecting user consent choices.
 */
export function trackAdVisitor(): void {
  if (typeof window === "undefined") return;

  const campaign = captureAndStoreCampaignParams();
  const visitorKey = "digimade_visitor_tracked";
  const consent = getConsentSettings();

  if (!sessionStorage.getItem(visitorKey)) {
    sessionStorage.setItem(visitorKey, "true");

    // Track in Google Tag / gtag if consent granted
    if (window.gtag) {
      if (consent.advertising) {
        window.gtag("event", "page_view", {
          send_to: GOOGLE_ADS_TAG,
          gclid: campaign.gclid,
        });
      }
      if (consent.analytics) {
        window.gtag("event", "page_view", {
          send_to: GA_MEASUREMENT_ID,
          gclid: campaign.gclid,
        });
      }
    }

    // Coordinate operational event with Base44
    sendBase44Event({
      source: "digimade.tech/visitor",
      event: "ad_visitor",
      landing_page: window.location.href,
    });
  }
}

/**
 * Track live demo interactions (TRY IT LIVE / TRY WITH BUSINESS), respecting consent choices.
 */
export function trackLiveDemoInteraction(mode: "live" | "business"): void {
  if (typeof window === "undefined") return;

  const campaign = captureAndStoreCampaignParams();
  const consent = getConsentSettings();

  // Send Google Analytics & Ads Event if permitted
  if (window.gtag) {
    if (consent.advertising) {
      window.gtag("event", "live_demo_interaction", {
        event_category: "Engagement",
        event_label: mode,
        gclid: campaign.gclid,
        send_to: GOOGLE_ADS_TAG,
      });
    }
    if (consent.analytics) {
      window.gtag("event", "live_demo_interaction", {
        event_category: "Engagement",
        event_label: mode,
        send_to: GA_MEASUREMENT_ID,
      });
    }
  }

  // Coordinate with Base44
  sendBase44Event({
    source: `digimade.tech/demo-${mode}`,
    event: "live_demo_interaction",
    demo_type: mode,
  });
}

/**
 * Track checkout initiation when customer clicks BUY IT NOW.
 */
export function trackCheckoutInitiation(): void {
  if (typeof window === "undefined") return;

  const campaign = captureAndStoreCampaignParams();
  const consent = getConsentSettings();

  // Fire Google Ads & GA begin_checkout event if permitted
  if (window.gtag) {
    if (consent.advertising) {
      window.gtag("event", "begin_checkout", {
        send_to: GOOGLE_ADS_TAG,
        value: 29.99,
        currency: "USD",
        gclid: campaign.gclid,
      });
    }
    if (consent.analytics) {
      window.gtag("event", "begin_checkout", {
        send_to: GA_MEASUREMENT_ID,
        value: 29.99,
        currency: "USD",
      });
    }
  }

  // Coordinate with Base44
  sendBase44Event({
    source: "digimade.tech/checkout-initiation",
    event: "checkout_initiation",
    price: 29.99,
    currency: "USD",
  });
}

/**
 * Track verified purchase without duplicate conversions.
 */
export function trackVerifiedPurchase(transactionId: string, value: number = 29.99): boolean {
  if (typeof window === "undefined" || !transactionId) return false;

  const dedupeKey = DEDUPLICATION_KEY_PREFIX + transactionId;
  if (sessionStorage.getItem(dedupeKey)) {
    // Already tracked this conversion, prevent duplication
    return false;
  }

  sessionStorage.setItem(dedupeKey, "true");
  const campaign = captureAndStoreCampaignParams();
  const consent = getConsentSettings();

  // Google Ads Purchase Conversion Event if permitted
  if (window.gtag) {
    if (consent.advertising) {
      window.gtag("event", "conversion", {
        send_to: `${GOOGLE_ADS_TAG}/conversion`,
        value: value,
        currency: "USD",
        transaction_id: transactionId,
      });
    }
    if (consent.analytics) {
      window.gtag("event", "purchase", {
        send_to: GA_MEASUREMENT_ID,
        transaction_id: transactionId,
        value: value,
        currency: "USD",
      });
    }
  }

  // Base44 Verified Purchase Sync
  sendBase44Event({
    source: "digimade.tech/verified-purchase",
    event: "verified_purchase",
    transaction_id: transactionId,
    value: value,
    currency: "USD",
    gclid: campaign.gclid,
  });

  return true;
}
