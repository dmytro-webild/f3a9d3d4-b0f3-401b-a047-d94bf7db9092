import { useEffect } from "react";
import { Link } from "react-router-dom";
import { FileText, ShieldCheck } from "lucide-react";
import CornerTicks from "@/components/kit/CornerTicks";
import ScrambleLabel from "@/components/kit/ScrambleLabel";

export default function TermsPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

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
                <ScrambleLabel text="SERVICE AGREEMENT // TERMS OF SERVICE" duration={0.6} />
              </div>
              <Link
                to="/"
                className="btn-secondary text-[length:var(--text-small)] py-2 px-4 self-start sm:self-auto"
              >
                <span className="btn-label">← Return to Main Page</span>
              </Link>
            </div>

            <h1 className="text-balance font-[family-name:var(--font-heading)] text-[length:var(--text-h1)] font-normal tracking-[-0.035em] leading-[0.95] text-foreground">
              Terms of Service
            </h1>

            <div className="flex items-center gap-2 font-mono text-[length:var(--text-label)] uppercase text-accent">
              <FileText className="w-3.5 h-3.5" />
              <span>Last Revised: December 2026 • Self-Service Subscription Terms</span>
            </div>

            <p className="max-w-[54ch] text-balance font-sans text-[length:var(--text-body)] text-muted-foreground leading-relaxed mt-2">
              Welcome to DigiMade.tech. By accessing our website, subscribing to our AI receptionist services, or integrating our voice automation platform, you agree to comply with the terms and conditions set forth below.
            </p>
          </div>
        </section>

        {/* Terms Sections List */}
        <div className="flex flex-col gap-[var(--gap)]">
          
          <div className="kit-glass relative p-[clamp(1.375rem,2.5vw,2.25rem)] space-y-4">
            <CornerTicks size="0.625rem" />
            <div className="flex items-center justify-between border-b border-[color-mix(in_srgb,var(--foreground)_15%,transparent)] pb-3">
              <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] text-foreground font-normal">
                1. Self-Service Subscription & Pricing Structure
              </h3>
              <span className="border border-accent/30 bg-accent/10 px-2.5 py-0.5 text-accent font-mono text-[length:var(--text-label)] uppercase">
                $29.99 Setup + $20/mo
              </span>
            </div>
            <p className="font-sans text-[length:var(--text-small)] text-muted-foreground leading-relaxed">
              DigiMade operates as a self-service automated AI receptionist platform. Standard production pricing consists of:
            </p>
            <ul className="font-mono text-[length:var(--text-small)] text-muted-foreground list-disc list-inside space-y-1.5 p-3 kit-card border border-[color-mix(in_srgb,var(--foreground)_12%,transparent)]">
              <li>$29.99 USD one-time setup and configuration fee</li>
              <li>$20.00 USD recurring monthly subscription, commencing 27 days after signup</li>
            </ul>
            <p className="font-sans text-[length:var(--text-small)] text-muted-foreground leading-relaxed">
              Subscriptions may be managed or cancelled at any time without long-term commitment or cancellation penalties.
            </p>
          </div>

          <div className="kit-glass relative p-[clamp(1.375rem,2.5vw,2.25rem)] space-y-4">
            <CornerTicks size="0.625rem" />
            <div className="flex items-center justify-between border-b border-[color-mix(in_srgb,var(--foreground)_15%,transparent)] pb-3">
              <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] text-foreground font-normal">
                2. Service Level & Operational Coverage
              </h3>
              <span className="border border-accent/30 bg-accent/10 px-2.5 py-0.5 text-accent font-mono text-[length:var(--text-label)] uppercase">
                24/7 Availability
              </span>
            </div>
            <p className="font-sans text-[length:var(--text-small)] text-muted-foreground leading-relaxed">
              DigiMade provides 24/7 automated call handling and voice intake capabilities. While we strive for 99.9% platform availability, telecommunication routing through carrier networks is subject to regional availability and phone carrier status.
            </p>
          </div>

          <div className="kit-glass relative p-[clamp(1.375rem,2.5vw,2.25rem)] space-y-4">
            <CornerTicks size="0.625rem" />
            <div className="flex items-center justify-between border-b border-[color-mix(in_srgb,var(--foreground)_15%,transparent)] pb-3">
              <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] text-foreground font-normal">
                3. Acceptable Use & Telecommunications Compliance
              </h3>
              <span className="border border-accent/30 bg-accent/10 px-2.5 py-0.5 text-accent font-mono text-[length:var(--text-label)] uppercase">
                Legitimate Business Use
              </span>
            </div>
            <p className="font-sans text-[length:var(--text-small)] text-muted-foreground leading-relaxed">
              Subscribers agree to use DigiMade.tech strictly for legitimate business call handling, lead capture, and appointment assistance. You agree not to use the platform for unlawful phone solicitation, fraudulent call forwarding, or unauthorized telecommunications activities.
            </p>
          </div>

          <div className="kit-glass relative p-[clamp(1.375rem,2.5vw,2.25rem)] space-y-4">
            <CornerTicks size="0.625rem" />
            <div className="flex items-center justify-between border-b border-[color-mix(in_srgb,var(--foreground)_15%,transparent)] pb-3">
              <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] text-foreground font-normal flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-accent" />
                4. Privacy & Data Handling
              </h3>
              <span className="border border-accent/30 bg-accent/10 px-2.5 py-0.5 text-accent font-mono text-[length:var(--text-label)] uppercase">
                PCI-DSS & Encryption
              </span>
            </div>
            <p className="font-sans text-[length:var(--text-small)] text-muted-foreground leading-relaxed">
              All caller data, audio recordings, and lead records are governed by our{" "}
              <Link to="/privacy" className="text-accent underline font-semibold">
                Privacy Policy
              </Link>
              . Data processing through Base44 webhooks and Stripe payments complies with PCI-DSS and encrypted transport standards.
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}
