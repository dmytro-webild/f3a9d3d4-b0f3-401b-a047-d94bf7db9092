import ScreenWellHero from "@/components/showcase/ScreenWellHero";
import TailgateMissedCall from "@/components/sections/missedcall/TailgateMissedCall";
import AboutSurveyNote from "@/components/sections/about/AboutSurveyNote";
import GallerySurveyStack from "@/components/sections/gallery/GallerySurveyStack";
import PricingPlanCard from "@/components/sections/pricing/PricingPlanCard";
import FaqLogIndex from "@/components/sections/faq/FaqLogIndex";
import CtaHorizonSplit from "@/components/sections/statement/CtaHorizonSplit";
import TerrainDotStage from "@/components/kit/TerrainDotStage";
import LoaderCrosshairLock from "@/components/loaders/LoaderCrosshairLock";

export default function HomePage() {
  return (
    <>
      <TerrainDotStage />

      <LoaderCrosshairLock
        brand="Digimade.tech"
        coordinates="N 37.78 / W 122.39"
      />

      <div id="hero" data-webild-section="ScreenWellHero" data-webild-section-id="ScreenWellHero-1" data-section="hero" className="relative z-10" data-terrain="rise" data-scene>
        <ScreenWellHero
          titleTop="24/7 Reception"
          titleBottom="Zero Missed Calls"
          description="Digimade handles inquiries and routes calls with human-like warmth around the clock."
          beacon={{
            label: "San Francisco HQ",
            coordinates: "N 37.78 / W 122.39",
            elevation: 15
          }}
          primaryButton={{
            text: "TRY IT LIVE",
            href: "#try-live"
          }}
          secondaryButton={{
            text: "TRY WITH YOUR BUSINESS",
            href: "#try-business"
          }}
          scrollLabel="Scroll to explore"
        />
      </div>

      <div id="missed-call" data-webild-section="TailgateMissedCall" data-webild-section-id="TailgateMissedCall-1" data-section="missedcall" className="relative z-10" data-terrain="valley">
        <TailgateMissedCall />
      </div>

      <div id="about" data-webild-section="AboutSurveyNote" data-webild-section-id="AboutSurveyNote-1" data-section="about" className="relative z-10" data-terrain="valley">
        <AboutSurveyNote
          label="Our Mission"
          title="Built for exact accuracy in front office conversations"
          description="We built Digimade to handle complex front-office conversations with exact accuracy, giving growing teams full confidence that every single incoming call is answered seamlessly round the clock."
          imageSrc="https://img.b2bpic.net/free-photo/group-young-businesspeople-meeting-office_171337-7269.jpg"
          imageAlt="Group of young businesspeople in a meeting at office"
          meta="SF HQ / Engine V4.2 / Active 2026"
          items={[]}
          primaryButton={{
            text: "TRY WITH YOUR BUSINESS",
            href: "#try-business"
          }}
        />
      </div>

      <div id="gallery" data-webild-section="GallerySurveyStack" data-webild-section-id="GallerySurveyStack-1" data-section="gallery" className="relative z-10" data-terrain="valley" data-scene>
        <GallerySurveyStack
          label="Platform Suite"
          title="Everything your front office needs"
          linkButton={{
            text: "TRY IT LIVE",
            href: "#try-live"
          }}
          items={[
            {
              title: "Bank-grade data encryption",
              category: "Security",
              meta: "End-to-end privacy",
              imageSrc: "https://img.b2bpic.net/free-photo/blue-abstract-cascade-by-optical-fibers_23-2148241297.jpg",
              imageAlt: "Blue abstract cascade by optical fibers"
            },
            {
              title: "24/7 global coverage",
              category: "Availability",
              meta: "Continuous uptime",
              imageSrc: "https://img.b2bpic.net/free-photo/computer-dark-room-with-graphs-screen_169016-48896.jpg",
              imageAlt: "laptop displaying business data graph"
            },
            {
              title: "Near-zero latency response",
              category: "Performance",
              meta: "Instant speech process",
              imageSrc: "https://img.b2bpic.net/free-photo/cloud-storage-banner-background-remixed-from-public-domain-by-nasa_53876-104239.jpg",
              imageAlt: "Cloud storage banner background, remixed from public domain by Nasa"
            },
            {
              title: "Multi-language recognition",
              category: "AI Voice",
              meta: "Fluent in 50+ languages",
              imageSrc: "https://img.b2bpic.net/free-photo/outgoing-call-calling-communication-concept_53876-125180.jpg",
              imageAlt: "Outgoing Call Calling Communication Concept"
            },
            {
              title: "Direct CRM sync",
              category: "Integration",
              meta: "Automatic transcript log",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-beautiful-optical-fiber-details_23-2149212569.jpg",
              imageAlt: "glowing optical fiber cables"
            }
          ]}
        />
      </div>

      <div id="pricing" data-webild-section="PricingPlanCard" data-webild-section-id="PricingPlanCard-1" data-section="pricing" className="relative z-10" data-terrain="valley">
        <PricingPlanCard
          label="Pricing"
          title="Simple, transparent pricing"
          description="Deploy your AI receptionist with a flat $29.99 setup fee and $20 monthly subscription."
          setupFee="$29.99"
          monthlyFee="$20"
          primaryButton={{
            text: "BUY IT NOW",
            href: "https://buy.stripe.com/14AbJ28Z82Ei8qrem57ss06"
          }}
          secondaryButton={{
            text: "TRY IT LIVE",
            href: "#try-live"
          }}
        />
      </div>

      <div id="faq" data-webild-section="FaqLogIndex" data-webild-section-id="FaqLogIndex-1" data-section="faq" className="relative z-10" data-terrain="valley">
        <FaqLogIndex
          label="Questions"
          title="Frequently asked questions"
          button={{
            text: "TRY IT LIVE",
            href: "#try-live"
          }}
          items={[
            {
              title: "Can Digimade handle complex inquiries?",
              description: "Yes, Digimade understands multi-step questions and follows your specific custom business rules."
            },
            {
              title: "How fast is the setup process?",
              description: "Integration with your current phone system and CRM takes under 24 hours."
            },
            {
              title: "Is call data secure?",
              description: "All voice transmissions and call records are protected using strict bank-level encryption standards."
            },
            {
              title: "Does Digimade support custom call routing?",
              description: "Yes, calls are intelligently routed to specific team members or departments based on caller intent and urgency."
            },
            {
              title: "Can Digimade operate outside normal business hours?",
              description: "Digimade provides true 24/7 coverage, taking caller requests and capturing detailed messages whenever your office is closed."
            },
            {
              title: "How does Digimade handle caller verification?",
              description: "The platform securely verifies caller details against your connected system before sharing account status or taking actions."
            },
            {
              title: "What systems does Digimade integrate with?",
              description: "Digimade connects seamlessly with major VoIP providers, enterprise CRMs, and front-office management software."
            }
          ]}
        />
      </div>

      <div id="cta" data-webild-section="CtaHorizonSplit" data-webild-section-id="CtaHorizonSplit-1" data-section="cta" className="relative z-10" data-terrain="calm">
        <CtaHorizonSplit
          label="Get started"
          title="Deploy your AI receptionist"
          primaryButton={{
            text: "TRY IT LIVE",
            href: "#try-live"
          }}
          secondaryButton={{
            text: "BUY IT NOW",
            href: "https://buy.stripe.com/14AbJ28Z82Ei8qrem57ss06"
          }}
        />
      </div>
    </>
  );
}
