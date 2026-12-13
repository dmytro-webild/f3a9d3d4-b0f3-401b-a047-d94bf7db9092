import { useState, useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import NavbarHudCorners from "@/components/navbars/NavbarHudCorners";
import FooterHorizonMark from "@/components/sections/footer/FooterHorizonMark";
import LegalModal from "@/components/modals/LegalModal";
import ConsentBanner from "@/components/modals/ConsentBanner";
import {
  trackAdVisitor,
  trackLiveDemoInteraction,
  trackCheckoutInitiation,
  getAttributedStripeCheckoutUrl,
  trackVerifiedPurchase,
} from "@/utils/analytics";

export default function Layout() {
  const [legalType, setLegalType] = useState<"privacy" | "terms" | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    trackAdVisitor();

    // Check if customer just completed Stripe checkout return
    const searchParams = new URLSearchParams(window.location.search);
    const sessionOrTx = searchParams.get("session_id") || searchParams.get("transaction_id") || searchParams.get("purchase_id");
    if (sessionOrTx) {
      trackVerifiedPurchase(sessionOrTx);
    }
  }, []);

  useEffect(() => {
    const handleGlobalClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!anchor) return;
      const rawHref = anchor.getAttribute("href") || "";
      const dmd = anchor.getAttribute("data-dmd") || "";

      if (rawHref === "#consent-controls" || rawHref === "#consent") {
        e.preventDefault();
        window.dispatchEvent(new Event("digimade-open-consent-banner"));
        return;
      }

      if (rawHref === "#privacy") {
        e.preventDefault();
        navigate("/privacy");
        return;
      }

      if (rawHref === "#terms") {
        e.preventDefault();
        navigate("/terms");
        return;
      }

      if (rawHref.includes("buy.stripe.com") || dmd === "pay") {
        trackCheckoutInitiation();
        const attributedUrl = getAttributedStripeCheckoutUrl(rawHref.startsWith("http") ? rawHref : undefined);
        anchor.href = attributedUrl;
        return;
      }

      if (rawHref === "#try-live" || dmd === "live") {
        trackLiveDemoInteraction("live");
        return;
      }

      if (rawHref === "#try-business" || dmd === "business") {
        trackLiveDemoInteraction("business");
        return;
      }
    };

    document.addEventListener("click", handleGlobalClick, true);
    return () => document.removeEventListener("click", handleGlobalClick, true);
  }, [navigate]);

  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="filled" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarHudCorners
          brand="Digimade.tech"
          navItems={[
            {
              name: "TRY IT LIVE",
              href: "#try-live"
            },
            {
              name: "TRY WITH BUSINESS",
              href: "#try-business"
            },
            {
              name: "BUY IT NOW",
              href: "https://buy.stripe.com/14AbJ28Z82Ei8qrem57ss06"
            },
            {
              name: "Missed Call",
              href: "#missed-call"
            },
            {
              name: "Pricing",
              href: "#pricing"
            },
            {
              name: "FAQ",
              href: "#faq"
            }
          ]}
          primaryButton={{
            text: "TRY IT LIVE",
            href: "#try-live"
          }}
          contactLink={{
            text: "+1 331-314-6742",
            href: "tel:+13313146742"
          }}
          introDelay={1.6}
        />
      </header>

      <main className="flex-grow" data-button="default" data-card="filled" data-pattern="none">
        <Outlet />
      </main>

      <ConsentBanner />

      <LegalModal
        isOpen={legalType !== null}
        type={legalType}
        onClose={() => setLegalType(null)}
      />

      <footer data-webild-section="Footer" data-section="footer" className="relative z-10" data-terrain="calm">
        <FooterHorizonMark
          brand="Digimade.tech"
          coordinates="N 37.78 / W 122.39"
          location="San Francisco, CA"
          copyright="© 2026 Digimade.tech. All rights reserved."
          backToTop={{
            text: "Back to top",
            href: "#hero"
          }}
          legal={[
            {
              text: "Privacy Policy",
              href: "/privacy"
            },
            {
              text: "Terms of Service",
              href: "/terms"
            },
            {
              text: "Consent Controls",
              href: "#consent-controls"
            }
          ]}
          columns={[
            {
              title: "Self-Service",
              items: [
                {
                  text: "TRY IT LIVE",
                  href: "#try-live"
                },
                {
                  text: "TRY WITH BUSINESS",
                  href: "#try-business"
                },
                {
                  text: "BUY IT NOW",
                  href: "https://buy.stripe.com/14AbJ28Z82Ei8qrem57ss06"
                }
              ]
            },
            {
              title: "Platform",
              items: [
                {
                  text: "Pricing ($29.99 setup + $20/mo)",
                  href: "#pricing"
                },
                {
                  text: "Capabilities",
                  href: "#gallery"
                },
                {
                  text: "Security FAQ",
                  href: "#faq"
                }
              ]
            },
            {
              title: "Connect",
              items: [
                {
                  text: "Call +1 331-314-6742",
                  href: "tel:+13313146742"
                },
                {
                  text: "Email Support",
                  href: "mailto:hello@digimade.tech"
                }
              ]
            }
          ]}
          positionText="Headquarters"
        />
      </footer>
    </div>
  );
}
