import { Outlet } from "react-router-dom";
import NavbarHudCorners from "@/components/navbars/NavbarHudCorners";
import FooterHorizonMark from "@/components/sections/footer/FooterHorizonMark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="filled" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarHudCorners
          brand="Digimade.tech"
          navItems={[
            {
              name: "Missed Call",
              href: "#missed-call"
            },
            {
              name: "Platform",
              href: "#about"
            },
            {
              name: "Features",
              href: "#gallery"
            },
            {
              name: "Pricing",
              href: "#pricing"
            },
            {
              name: "FAQ",
              href: "#faq"
            },
            {
              name: "Contact",
              href: "#cta"
            }
          ]}
          primaryButton={{
            text: "Book Demo",
            href: "#cta"
          }}
          contactLink={{
            text: "hello@digimade.tech",
            href: "mailto:hello@digimade.tech"
          }}
          introDelay={1.6}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="filled" data-pattern="none">
        <Outlet />
      </main>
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
              href: "#"
            },
            {
              text: "Terms of Service",
              href: "#"
            }
          ]}
          columns={[
            {
              title: "Platform",
              items: [
                {
                  text: "Capabilities",
                  href: "#gallery"
                },
                {
                  text: "Pricing Plans",
                  href: "#pricing"
                },
                {
                  text: "Security FAQ",
                  href: "#faq"
                }
              ]
            },
            {
              title: "Company",
              items: [
                {
                  text: "Mission & Story",
                  href: "#about"
                },
                {
                  text: "Get Started",
                  href: "#cta"
                }
              ]
            },
            {
              title: "Connect",
              items: [
                {
                  text: "Book a Demo",
                  href: "#cta"
                },
                {
                  text: "Email Support",
                  href: "mailto:hello@digimade.tech"
                },
                {
                  text: "Call +1 331-314-6742",
                  href: "tel:+13313146742"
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
