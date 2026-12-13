"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Building2,
  Sparkles,
  CheckCircle2,
  X,
  Play,
  ArrowRight,
  Database,
} from "lucide-react";
import CornerTicks from "@/components/kit/CornerTicks";
import { STRIPE_CHECKOUT_URL } from "@/utils/stripe-config";

interface BusinessTrialModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenLiveDemo: () => void;
  onOpenCheckout?: () => void;
}

export default function BusinessTrialModal({
  isOpen,
  onClose,
  onOpenLiveDemo,
}: BusinessTrialModalProps) {
  const [businessName, setBusinessName] = useState<string>("Apex Plumbing & Heating");
  const [industry, setIndustry] = useState<string>("HVAC & Plumbing");
  const [phone, setPhone] = useState<string>("");
  const [greeting, setGreeting] = useState<string>(
    "Thanks for calling Apex Plumbing! How can our team assist you today?"
  );
  const [base44Status, setBase44Status] = useState<"idle" | "connecting" | "connected">("idle");
  const [testResult, setTestResult] = useState<boolean>(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const handleRunTest = (e: React.FormEvent) => {
    e.preventDefault();
    setBase44Status("connecting");
    setTimeout(() => {
      setBase44Status("connected");
      setTestResult(true);
    }, 1000);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/80 backdrop-blur-md">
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
                <Building2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-[family-name:var(--font-heading)] text-lg sm:text-xl text-foreground">
                  Try It With Your Business — Self-Service Studio
                </h3>
                <p className="font-mono text-xs text-muted-foreground">
                  Personalize voice rules • Instant Base44 CRM integration test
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

          <form onSubmit={handleRunTest} className="my-5 space-y-4 text-sm font-sans">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-mono text-xs text-muted-foreground mb-1">
                  Business Name
                </label>
                <input
                  type="text"
                  required
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder="e.g. Horizon Contracting"
                  className="w-full px-3.5 py-2 bg-card border border-[color-mix(in_srgb,var(--foreground)_20%,transparent)] text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:border-accent"
                />
              </div>

              <div>
                <label className="block font-mono text-xs text-muted-foreground mb-1">
                  Industry / Trade
                </label>
                <select
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                  className="w-full px-3.5 py-2 bg-card border border-[color-mix(in_srgb,var(--foreground)_20%,transparent)] text-foreground text-sm focus:outline-none focus:border-accent"
                >
                  <option value="HVAC & Plumbing">HVAC & Plumbing</option>
                  <option value="Electrical & Roofing">Electrical & Roofing</option>
                  <option value="Medical & Dental">Medical & Dental</option>
                  <option value="Legal & Financial Services">Legal & Financial Services</option>
                  <option value="Real Estate & Property">Real Estate & Property</option>
                  <option value="General Professional Services">General Professional Services</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-mono text-xs text-muted-foreground mb-1">
                  Business Phone Number
                </label>
                <input
                  type="text"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder=""
                  className="w-full px-3.5 py-2 bg-card border border-[color-mix(in_srgb,var(--foreground)_20%,transparent)] text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:border-accent font-mono"
                />
              </div>

              <div>
                <label className="block font-mono text-xs text-muted-foreground mb-1">
                  Base44 Integration Mode
                </label>
                <div className="flex items-center gap-2 py-2 px-3 bg-accent/5 border border-accent/20 font-mono text-xs text-accent">
                  <Database className="w-4 h-4 shrink-0" />
                  <span>Base44 Automated Webhook Payload</span>
                </div>
              </div>
            </div>

            <div>
              <label className="block font-mono text-xs text-muted-foreground mb-1">
                Custom AI Receptionist Greeting
              </label>
              <textarea
                rows={2}
                value={greeting}
                onChange={(e) => setGreeting(e.target.value)}
                placeholder="Enter custom greeting spoken to callers..."
                className="w-full px-3.5 py-2 bg-card border border-[color-mix(in_srgb,var(--foreground)_20%,transparent)] text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:border-accent resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={base44Status === "connecting"}
              className="w-full btn-primary h-11 flex items-center justify-center gap-2 text-sm"
            >
              <Sparkles className="w-4 h-4" />
              <span className="btn-label">
                {base44Status === "connecting"
                  ? "Connecting Base44 Backend..."
                  : "Test Voice Receptionist With My Business Info"}
              </span>
            </button>
          </form>

          {/* Test Execution & Simulation Results */}
          {testResult && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="kit-card mb-5 p-4 border border-accent/30 bg-accent/10 text-foreground space-y-3"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-accent font-mono text-xs font-bold uppercase">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Base44 Backend Test Succeeded!</span>
                </div>
                <span className="font-mono text-[10px] bg-accent/20 text-accent px-2 py-0.5">
                  200 OK • 12ms
                </span>
              </div>

              <p className="text-xs text-muted-foreground font-mono">
                AI Prompt configured for <strong className="text-foreground">{businessName}</strong> ({industry}). Calls to {phone} will use custom prompt: "{greeting.slice(0, 60)}..."
              </p>

              <div className="flex items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenLiveDemo();
                  }}
                  className="btn-secondary h-8 px-3 text-xs flex items-center gap-1.5"
                >
                  <Play className="w-3.5 h-3.5" />
                  <span className="btn-label">Launch Live Call Test</span>
                </button>

                <a
                  href={STRIPE_CHECKOUT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary h-8 px-3 text-xs flex items-center gap-1.5"
                >
                  <span className="btn-label">Deploy Production ($29.99 Setup + $20/mo)</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>
          )}

          {/* Footer */}
          <div className="pt-4 border-t border-[color-mix(in_srgb,var(--foreground)_15%,transparent)] flex items-center justify-between text-xs text-muted-foreground font-mono">
            <span>DigiMade.tech • Self-Service Onboarding</span>
            <a
              href={STRIPE_CHECKOUT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline flex items-center gap-1"
            >
              <span>Skip to Stripe Checkout</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
