import { useState, useEffect } from "react";
import { Outlet } from "react-router-dom";
import NavbarHudCorners from "@/components/navbars/NavbarHudCorners";
import FooterHorizonMark from "@/components/sections/footer/FooterHorizonMark";
import TryLiveModal from "@/components/modals/TryLiveModal";
import BusinessTrialModal from "@/components/modals/BusinessTrialModal";
import CheckoutOnboardingModal from "@/components/modals/CheckoutOnboardingModal";
import LegalModal from "@/components/modals/LegalModal";

export default function Layout() {
  const [isTryLiveOpen, setIsTryLiveOpen] = useState(false);
  const [isBusinessTrialOpen, setIsBusinessTrialOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [legalType, setLegalType] = useState<"privacy" | "terms" | null>(null);

  useEffect(() => {
    const handleGlobalClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!anchor) return;
      const href = anchor.getAttribute("href") || "";

      if (href === "#try-live") {
        e.preventDefault();
        setIsTryLiveOpen(true);
      } else if (href === "#try-business") {
        e.preventDefault();
        setIsBusinessTrialOpen(true);
      } else if (href === "#pay" || href === "#checkout") {
        e.preventDefault();
        setIsCheckoutOpen(true);
      } else if (href === "#privacy") {
        e.preventDefault();
        setLegalType("privacy");
      } else if (href === "#terms") {
        e.preventDefault();
        setLegalType("terms");
      }
    };

    document.addEventListener("click", handleGlobalClick);
    return () => document.removeEventListener("click", handleGlobalClick);
  }, []);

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
              name: "I WANT TO PAY ($20/mo)",
              href: "#pay"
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

      {/* Self-Service Interactive Modals */}
      <TryLiveModal
        isOpen={isTryLiveOpen}
        onClose={() => setIsTryLiveOpen(false)}
        onOpenBusinessTrial={() => setIsBusinessTrialOpen(true)}
        onOpenCheckout={() => setIsCheckoutOpen(true)}
      />

      <BusinessTrialModal
        isOpen={isBusinessTrialOpen}
        onClose={() => setIsBusinessTrialOpen(false)}
        onOpenLiveDemo={() => setIsTryLiveOpen(true)}
        onOpenCheckout={() => setIsCheckoutOpen(true)}
      />

      <CheckoutOnboardingModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
      />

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
              href: "#privacy"
            },
            {
              text: "Terms of Service",
              href: "#terms"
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
                  text: "I WANT TO PAY",
                  href: "#pay"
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
