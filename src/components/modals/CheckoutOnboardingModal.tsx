"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  CreditCard,
  ShieldCheck,
  CheckCircle2,
  Lock,
  Sparkles,
  X,
  PhoneCall,
  Loader2,
  Server,
  Zap,
  ExternalLink,
} from "lucide-react";
import CornerTicks from "@/components/kit/CornerTicks";
import {
  STRIPE_CHECKOUT_URL,
  STRIPE_PRICES,
  CUSTOMER_ONBOARDING_LOGIC,
} from "@/utils/stripe-config";

interface CheckoutOnboardingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CheckoutOnboardingModal({
  isOpen,
  onClose,
}: CheckoutOnboardingModalProps) {
  const [step, setStep] = useState<"checkout" | "processing" | "success">("checkout");
  const [email, setEmail] = useState<string>("");
  const [name, setName] = useState<string>("");
  const [businessName, setBusinessName] = useState<string>("");
  const [cardNumber, setCardNumber] = useState<string>("");
  const [expiry, setExpiry] = useState<string>("");
  const [cvc, setCvc] = useState<string>("");
  const [zip, setZip] = useState<string>("");

  const [processingStatus, setProcessingStatus] = useState<string>("Authorizing Stripe payment...");

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const handlePay = (e: React.FormEvent) => {
    e.preventDefault();
    setStep("processing");

    setTimeout(() => {
      setProcessingStatus(`Provisioning line for ${CUSTOMER_ONBOARDING_LOGIC.setupPriceId}...`);
    }, 1200);

    setTimeout(() => {
      setProcessingStatus(`Configuring webhook price mapping ${CUSTOMER_ONBOARDING_LOGIC.monthlyPriceId}...`);
      CUSTOMER_ONBOARDING_LOGIC.processOnboardingWebhook(CUSTOMER_ONBOARDING_LOGIC.setupPriceId);
      CUSTOMER_ONBOARDING_LOGIC.processOnboardingWebhook(CUSTOMER_ONBOARDING_LOGIC.monthlyPriceId);
    }, 2400);

    setTimeout(() => {
      setStep("success");
    }, 3600);
  };

  const handleReset = () => {
    setStep("checkout");
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/85 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          transition={{ duration: 0.25 }}
          className="kit-glass relative w-full max-w-2xl border border-accent/30 p-6 sm:p-8 shadow-2xl text-foreground overflow-hidden"
        >
          <CornerTicks size="0.875rem" />

          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-[color-mix(in_srgb,var(--foreground)_15%,transparent)]">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-accent/10 border border-accent/30 text-accent">
                <CreditCard className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-[family-name:var(--font-heading)] text-lg sm:text-xl text-foreground">
                  I Want To Pay — Instant Subscription & Activation
                </h3>
                <p className="font-mono text-xs text-muted-foreground">
                  Secure Stripe Checkout • {STRIPE_PRICES.SETUP_FEE.formatted} Setup + {STRIPE_PRICES.MONTHLY_SUBSCRIPTION.formatted}/mo (begins 27 days after signup)
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-muted-foreground hover:text-foreground hover:bg-foreground/5 transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {step === "checkout" && (
            <div>
              {/* Live Stripe Checkout Direct Banner */}
              <div className="mt-4 p-3 bg-accent/10 border border-accent/30 flex items-center justify-between gap-2 font-mono text-xs">
                <div className="flex items-center gap-2 text-accent">
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  <span>Official Live Stripe Checkout Ready</span>
                </div>
                <a
                  href={STRIPE_CHECKOUT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary py-1 px-3 text-xs inline-flex items-center gap-1 shrink-0"
                >
                  <span>Open Stripe Checkout</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* Order Summary Box */}
              <div className="kit-card my-4 p-4 border border-accent/20 font-mono text-xs space-y-2">
                <div className="flex justify-between items-center text-muted-foreground">
                  <div>
                    <span>{STRIPE_PRICES.SETUP_FEE.description}</span>
                    <div className="text-[10px] opacity-75">Price ID: {STRIPE_PRICES.SETUP_FEE.id}</div>
                  </div>
                  <span className="text-foreground font-bold">{STRIPE_PRICES.SETUP_FEE.formatted}</span>
                </div>
                <div className="flex justify-between items-center text-muted-foreground">
                  <div>
                    <span>{STRIPE_PRICES.MONTHLY_SUBSCRIPTION.description}</span>
                    <div className="text-[10px] opacity-75">Price ID: {STRIPE_PRICES.MONTHLY_SUBSCRIPTION.id}</div>
                  </div>
                  <span className="text-foreground font-bold">{STRIPE_PRICES.MONTHLY_SUBSCRIPTION.formatted} / mo</span>
                </div>
                <div className="pt-2 border-t border-[color-mix(in_srgb,var(--foreground)_15%,transparent)] flex justify-between text-sm font-bold text-accent">
                  <span>Total Due Today (Setup Fee Only)</span>
                  <span>{STRIPE_PRICES.SETUP_FEE.formatted}</span>
                </div>
              </div>

              {/* Checkout Form */}
              <form onSubmit={handlePay} className="space-y-4 text-sm font-sans">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-mono text-xs text-muted-foreground mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Jane Doe"
                      className="w-full px-3.5 py-2 bg-card border border-[color-mix(in_srgb,var(--foreground)_20%,transparent)] text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:border-accent"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-xs text-muted-foreground mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder=""
                      className="w-full px-3.5 py-2 bg-card border border-[color-mix(in_srgb,var(--foreground)_20%,transparent)] text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:border-accent"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-mono text-xs text-muted-foreground mb-1">
                    Business Name
                  </label>
                  <input
                    type="text"
                    required
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="e.g. Apex Electrical Services"
                    className="w-full px-3.5 py-2 bg-card border border-[color-mix(in_srgb,var(--foreground)_20%,transparent)] text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:border-accent"
                  />
                </div>

                {/* Stripe Card Input Details */}
                <div className="kit-card p-4 border border-[color-mix(in_srgb,var(--foreground)_15%,transparent)] space-y-3">
                  <div className="flex items-center justify-between text-xs font-mono text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Lock className="w-3.5 h-3.5 text-accent" />
                      <span>Card Details (Stripe Secured)</span>
                    </span>
                    <span>256-Bit SSL</span>
                  </div>

                  <div>
                    <input
                      type="text"
                      required
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      placeholder="Card number (4242 •••• •••• 4242)"
                      className="w-full px-3.5 py-2 bg-background border border-[color-mix(in_srgb,var(--foreground)_20%,transparent)] text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:border-accent font-mono"
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <input
                      type="text"
                      required
                      value={expiry}
                      onChange={(e) => setExpiry(e.target.value)}
                      placeholder="MM / YY"
                      className="px-3 py-2 bg-background border border-[color-mix(in_srgb,var(--foreground)_20%,transparent)] text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:border-accent font-mono text-center"
                    />
                    <input
                      type="text"
                      required
                      value={cvc}
                      onChange={(e) => setCvc(e.target.value)}
                      placeholder="CVC"
                      className="px-3 py-2 bg-background border border-[color-mix(in_srgb,var(--foreground)_20%,transparent)] text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:border-accent font-mono text-center"
                    />
                    <input
                      type="text"
                      required
                      value={zip}
                      onChange={(e) => setZip(e.target.value)}
                      placeholder="ZIP Code"
                      className="px-3 py-2 bg-background border border-[color-mix(in_srgb,var(--foreground)_20%,transparent)] text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:border-accent font-mono text-center"
                    />
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={STRIPE_CHECKOUT_URL}
                    className="flex-1 btn-primary h-12 flex items-center justify-center gap-2 text-base font-bold"
                  >
                    <ShieldCheck className="w-5 h-5 text-background" />
                    <span className="btn-label">Pay {STRIPE_PRICES.SETUP_FEE.formatted} via Stripe</span>
                  </a>
                  <button
                    type="submit"
                    className="flex-1 btn-secondary h-12 flex items-center justify-center gap-2 text-sm font-semibold"
                  >
                    <span className="btn-label">Test Onboarding Simulation</span>
                  </button>
                </div>
              </form>
            </div>
          )}

          {step === "processing" && (
            <div className="my-12 flex flex-col items-center justify-center text-center space-y-4">
              <div className="relative">
                <Loader2 className="w-12 h-12 text-accent animate-spin" />
                <Sparkles className="w-5 h-5 text-accent absolute inset-0 m-auto" />
              </div>

              <div>
                <h4 className="font-[family-name:var(--font-heading)] text-lg text-foreground mb-1">
                  Automating Your Onboarding Flow
                </h4>
                <p className="font-mono text-xs text-accent">{processingStatus}</p>
              </div>

              <div className="kit-card w-full max-w-md p-4 border border-accent/20 font-mono text-xs text-muted-foreground text-left space-y-2">
                <div className="flex items-center gap-2 text-foreground">
                  <CheckCircle2 className="w-4 h-4 text-accent shrink-0" />
                  <span>Stripe Setup Price Mapped ({CUSTOMER_ONBOARDING_LOGIC.setupPriceId})</span>
                </div>
                <div className="flex items-center gap-2 text-foreground">
                  <Server className="w-4 h-4 text-accent shrink-0" />
                  <span>Base44 Backend Instance Initialized</span>
                </div>
                <div className="flex items-center gap-2 text-foreground">
                  <CheckCircle2 className="w-4 h-4 text-accent shrink-0" />
                  <span>Monthly Price Mapped ({CUSTOMER_ONBOARDING_LOGIC.monthlyPriceId} • Starts in 27 days)</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground animate-pulse">
                  <Zap className="w-4 h-4 text-accent shrink-0" />
                  <span>Assigning Production Phone Routing Line...</span>
                </div>
              </div>
            </div>
          )}

          {step === "success" && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="my-6 space-y-5"
            >
              <div className="kit-card p-4 border border-accent/30 bg-accent/10 text-center space-y-2">
                <div className="inline-flex p-3 bg-accent text-background mb-1">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h4 className="font-[family-name:var(--font-heading)] text-xl text-foreground">
                  Your AI Receptionist is Live!
                </h4>
                <p className="text-xs text-muted-foreground font-mono">
                  Self-service onboarding completed in 3.6 seconds. No sales call required.
                </p>
              </div>

              <div className="kit-card p-4 border border-[color-mix(in_srgb,var(--foreground)_15%,transparent)] space-y-3 font-mono text-xs">
                <div className="flex justify-between items-center pb-2 border-b border-[color-mix(in_srgb,var(--foreground)_10%,transparent)]">
                  <span className="text-muted-foreground">Assigned AI Receptionist Line:</span>
                  <span className="text-accent font-bold text-sm">+1 331-314-6742</span>
                </div>
                <div className="flex justify-between items-center pb-2 border-b border-[color-mix(in_srgb,var(--foreground)_10%,transparent)]">
                  <span className="text-muted-foreground">Setup Fee ({CUSTOMER_ONBOARDING_LOGIC.setupPriceId}):</span>
                  <span className="text-foreground">{STRIPE_PRICES.SETUP_FEE.formatted} Paid</span>
                </div>
                <div className="flex justify-between items-center pb-2 border-b border-[color-mix(in_srgb,var(--foreground)_10%,transparent)]">
                  <span className="text-muted-foreground">Base44 CRM Integration:</span>
                  <span className="text-foreground">ACTIVE (100% Webhook Ready)</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Subscription ({CUSTOMER_ONBOARDING_LOGIC.monthlyPriceId}):</span>
                  <span className="text-foreground">{STRIPE_PRICES.MONTHLY_SUBSCRIPTION.formatted} / month (begins 27 days after signup)</span>
                </div>
              </div>

              <div className="kit-card p-4 border border-accent/20 bg-accent/5 text-xs text-muted-foreground flex items-center gap-3">
                <PhoneCall className="w-5 h-5 text-accent shrink-0" />
                <span>
                  Forward your missed calls to <strong>+1 331-314-6742</strong> anytime your office is closed or lines are busy. DigiMade handles 100% of incoming callers round-the-clock!
                </span>
              </div>

              <div className="flex gap-3">
                <a
                  href={STRIPE_CHECKOUT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 btn-primary h-11 flex items-center justify-center gap-2 text-sm"
                >
                  <span className="btn-label">Open Official Stripe Checkout</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
                <button
                  onClick={handleReset}
                  className="btn-secondary h-11 px-4 text-sm"
                >
                  <span className="btn-label">Close</span>
                </button>
              </div>
            </motion.div>
          )}

          {/* Footer */}
          {step === "checkout" && (
            <div className="pt-4 border-t border-[color-mix(in_srgb,var(--foreground)_15%,transparent)] flex items-center justify-between text-xs text-muted-foreground font-mono">
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-accent" />
                <span>Encrypted • Immediate Activation</span>
              </span>
              <a
                href={STRIPE_CHECKOUT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:underline flex items-center gap-1"
              >
                <span>buy.stripe.com</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

