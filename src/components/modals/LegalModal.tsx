"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Shield, FileText, X } from "lucide-react";
import CornerTicks from "@/components/kit/CornerTicks";

interface LegalModalProps {
  isOpen: boolean;
  type: "privacy" | "terms" | null;
  onClose: () => void;
}

export default function LegalModal({ isOpen, type, onClose }: LegalModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !type) return null;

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
                {type === "privacy" ? <Shield className="w-5 h-5" /> : <FileText className="w-5 h-5" />}
              </div>
              <div>
                <h3 className="font-[family-name:var(--font-heading)] text-lg sm:text-xl text-foreground">
                  {type === "privacy" ? "Privacy Policy" : "Terms of Service"}
                </h3>
                <p className="font-mono text-xs text-muted-foreground">
                  DigiMade.tech • Last updated December 2026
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

          {/* Content */}
          <div className="my-4 max-h-[60vh] overflow-y-auto space-y-4 text-xs font-sans text-muted-foreground leading-relaxed pr-2">
            {type === "privacy" ? (
              <>
                <p>
                  At DigiMade.tech, we prioritize your privacy and the confidentiality of your customer call data. This Privacy Policy describes how we collect, use, and protect information across our AI receptionist platform, Google Ads conversion tags (AW-18581800124), Google Analytics (565332136), Stripe checkout, and Base44 CRM integration.
                </p>
                <h4 className="font-bold text-foreground text-sm font-[family-name:var(--font-heading)]">1. Data Collection & Processing</h4>
                <p>
                  We collect voice transcriptions, caller phone numbers, and call logs exclusively for processing AI receptionist inquiries and routing leads to your designated business CRM. We do not sell, license, or monetize your caller data to third parties.
                </p>
                <h4 className="font-bold text-foreground text-sm font-[family-name:var(--font-heading)]">2. Encryption & Security</h4>
                <p>
                  All audio streams and data payloads are protected using 256-bit TLS/SSL bank-level encryption. Access logs and transcriptions are stored securely with strict role-based access controls.
                </p>
                <h4 className="font-bold text-foreground text-sm font-[family-name:var(--font-heading)]">3. Data Retention & Consent Controls</h4>
                <p>
                  Call logs and transcript records are retained only as long as necessary to fulfill service agreements or as configured within your Base44 backend settings. You can manage tracking preferences or request complete data deletion at any time.
                </p>
                <div className="pt-2">
                  <a
                    href="/privacy"
                    onClick={onClose}
                    className="inline-flex items-center gap-1 text-accent underline font-semibold text-xs hover:opacity-80 transition-opacity"
                  >
                    View Full Privacy Policy Page & Interactive Consent Controls →
                  </a>
                </div>
              </>
            ) : (
              <>
                <p>
                  Welcome to DigiMade.tech. By subscribing to or utilizing our AI receptionist software, you agree to comply with the following terms and conditions.
                </p>
                <h4 className="font-bold text-foreground text-sm font-[family-name:var(--font-heading)]">1. Self-Service Subscription & Pricing</h4>
                <p>
                  DigiMade operates as a self-service automated platform. Standard pricing is $29.99 one-time setup fee and $20.00 per month recurring subscription. Subscriptions may be cancelled at any time without penalty.
                </p>
                <h4 className="font-bold text-foreground text-sm font-[family-name:var(--font-heading)]">2. Service Availability & SLA</h4>
                <p>
                  We provide 24/7 AI receptionist coverage and strive for 99.9% platform availability. Phone forwarding is handled via high-availability VoIP gateways.
                </p>
                <h4 className="font-bold text-foreground text-sm font-[family-name:var(--font-heading)]">3. Acceptable Use</h4>
                <p>
                  You agree to use DigiMade.tech solely for legitimate business call handling and customer intake in compliance with applicable telecommunication laws and caller privacy regulations.
                </p>
              </>
            )}
          </div>

          <div className="pt-4 border-t border-[color-mix(in_srgb,var(--foreground)_15%,transparent)] flex justify-end">
            <button onClick={onClose} className="btn-primary h-9 px-4 text-xs">
              <span className="btn-label">Close</span>
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
