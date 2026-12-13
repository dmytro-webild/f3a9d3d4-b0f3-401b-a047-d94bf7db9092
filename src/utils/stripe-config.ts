export const STRIPE_CHECKOUT_URL = "https://buy.stripe.com/14AbJ28Z82Ei8qrem57ss06";

export const STRIPE_PRICES = {
  SETUP_FEE: {
    id: "price_1UmKjGKLsRGSHxokRDpTyN5G",
    amount: 29.99,
    formatted: "$29.99",
    type: "one-time",
    description: "DigiMade AI Setup & Onboarding (One-Time)",
  },
  MONTHLY_SUBSCRIPTION: {
    id: "price_1UmKjSKLsRGSHxokMAKJKk78",
    amount: 20.00,
    formatted: "$20.00",
    interval: "month",
    trialDays: 27,
    description: "24/7 AI Receptionist Monthly Subscription (begins 27 days after signup)",
  },
};

export interface WebhookPriceMapping {
  priceId: string;
  name: string;
  type: "setup" | "subscription";
  amount: number;
  currency: string;
  trialDays?: number;
  onboardingAction: string;
}

export const WEBHOOK_PRICE_MAPPINGS: Record<string, WebhookPriceMapping> = {
  "price_1UmKjGKLsRGSHxokRDpTyN5G": {
    priceId: "price_1UmKjGKLsRGSHxokRDpTyN5G",
    name: "Setup Fee",
    type: "setup",
    amount: 29.99,
    currency: "usd",
    onboardingAction: "provision_dedicated_phone_line_and_base44_crm",
  },
  "price_1UmKjSKLsRGSHxokMAKJKk78": {
    priceId: "price_1UmKjSKLsRGSHxokMAKJKk78",
    name: "Monthly Subscription",
    type: "subscription",
    amount: 20.00,
    currency: "usd",
    trialDays: 27,
    onboardingAction: "activate_recurring_247_receptionist_service",
  },
};

export const CUSTOMER_ONBOARDING_LOGIC = {
  setupPriceId: STRIPE_PRICES.SETUP_FEE.id,
  monthlyPriceId: STRIPE_PRICES.MONTHLY_SUBSCRIPTION.id,
  setupFeeDueToday: STRIPE_PRICES.SETUP_FEE.formatted,
  monthlyFee: STRIPE_PRICES.MONTHLY_SUBSCRIPTION.formatted,
  trialDays: 27,
  checkoutUrl: STRIPE_CHECKOUT_URL,
  processOnboardingWebhook: (priceId: string) => {
    const mapping = WEBHOOK_PRICE_MAPPINGS[priceId];
    if (!mapping) return { success: false, reason: "Unknown price mapping" };
    return {
      success: true,
      priceId,
      action: mapping.onboardingAction,
      status: "provisioned",
    };
  },
};
