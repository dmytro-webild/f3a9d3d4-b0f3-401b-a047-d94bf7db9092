import HeroSplitHorizon from "@/components/sections/hero/HeroSplitHorizon";
import AboutSurveyNote from "@/components/sections/about/AboutSurveyNote";
import GallerySurveyStack from "@/components/sections/gallery/GallerySurveyStack";
import MetricsReadoutGrid from "@/components/sections/metrics/MetricsReadoutGrid";
import TestimonialClientIndex from "@/components/sections/testimonial/TestimonialClientIndex";
import FaqLogIndex from "@/components/sections/faq/FaqLogIndex";
import CtaHorizonSplit from "@/components/sections/statement/CtaHorizonSplit";
import TerrainDotStage from "@/components/kit/TerrainDotStage";
import LoaderCrosshairLock from "@/components/loaders/LoaderCrosshairLock";

export default function HomePage() {
  return (
    <>
      <TerrainDotStage

      />

      <LoaderCrosshairLock
        brand="Digimade.tech"
        coordinates="N 37.78 / W 122.39"
      />

      <div id="hero" data-webild-section="HeroSplitHorizon" data-webild-section-id="HeroSplitHorizon-1" data-section="hero" className="relative z-10" data-terrain="rise" data-scene>
        <HeroSplitHorizon
          titleTop="24/7 Reception"
          titleBottom="Zero Missed Calls"
          description="Digimade handles inquiries and routes calls with human-like warmth around the clock."
          readout={{
            value: "99.8%",
            label: "First-call resolution rate across calls"
          }}
          beacon={{
            label: "San Francisco HQ",
            coordinates: "N 37.78 / W 122.39",
            elevation: 15
          }}
          primaryButton={{
            text: "Book a demo",
            href: "#cta"
          }}
          secondaryButton={{
            text: "Explore features",
            href: "#gallery"
          }}
          scrollLabel="Scroll to explore"
          introDelay={1.6}
        />
      </div>

      <div id="about" data-webild-section="AboutSurveyNote" data-webild-section-id="AboutSurveyNote-1" data-section="about" className="relative z-10" data-terrain="valley">
        <AboutSurveyNote
          label="Our Mission"
          title="Built for exact accuracy in front office conversations"
          description="We built Digimade to handle complex front-office conversations with exact accuracy, giving growing teams full confidence that every single incoming call is answered seamlessly round the clock."
          imageSrc="https://img.b2bpic.net/free-photo/group-young-businesspeople-meeting-office_171337-7269.jpg"
          imageAlt="Group of young businesspeople in a meeting at office"
          meta="SF HQ / Engine V4.2 / Active 2026"
          items={[
            {
              value: "99.8%",
              label: "First call resolution"
            },
            {
              value: "45%",
              label: "Cost reduction"
            },
            {
              value: "4.9/5",
              label: "Caller rating"
            },
            {
              value: "24/7",
              label: "Call coverage"
            }
          ]}
          primaryButton={{
            text: "Explore features",
            href: "#gallery"
          }}
        />
      </div>

      <div id="gallery" data-webild-section="GallerySurveyStack" data-webild-section-id="GallerySurveyStack-1" data-section="gallery" className="relative z-10" data-terrain="valley" data-scene>
        <GallerySurveyStack
          label="Platform Suite"
          title="Everything your front office needs"
          linkButton={{
            text: "Book demo",
            href: "#cta"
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

      <div id="metrics" data-webild-section="MetricsReadoutGrid" data-webild-section-id="MetricsReadoutGrid-1" data-section="metrics" className="relative z-10" data-terrain="pulse">
        <MetricsReadoutGrid
          label="RESULTS"
          title="Quantifiable front-office performance"
          items={[
            {
              value: 99.8,
              unit: "%",
              label: "First-call resolution"
            },
            {
              value: 45,
              unit: "%",
              label: "Front-office cost savings"
            },
            {
              value: 4.9,
              unit: "/5",
              label: "Average caller rating"
            },
            {
              value: 100,
              unit: "%",
              label: "Inbound call coverage"
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialClientIndex" data-webild-section-id="TestimonialClientIndex-1" data-section="testimonial" className="relative z-10" data-terrain="valley">
        <TestimonialClientIndex
          label="Client Feedback"
          title="Trusted by modern operations leaders"
          button={{
            text: "Schedule Demo",
            href: "#cta"
          }}
          items={[
            {
              client: "Vanguard Logistics",
              quote: "Digimade handles our high call volume without a hitch. Clients constantly compliment the quick response times.",
              name: "Caleb Henderson",
              role: "VP of Operations",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-person-working-while-standing_23-2148961754.jpg",
              imageAlt: "Portrait of person working while standing"
            },
            {
              client: "Apex Ventures",
              quote: "Setup took less than a day, and our team immediately saved hours every week on phone duty.",
              name: "Molly Kelly",
              role: "Startup Founder",
              imageSrc: "https://img.b2bpic.net/free-photo/side-view-woman-working-from-home_23-2149476692.jpg",
              imageAlt: "Side view woman working from home"
            },
            {
              client: "Summit Medical",
              quote: "Patient phone inquiries are accurately routed every single time, even outside of normal clinic hours.",
              name: "Connor Price",
              role: "Clinic Director",
              imageSrc: "https://img.b2bpic.net/free-photo/happy-elderly-man-sitting-armchair-using-digital-tablet_23-2147859722.jpg",
              imageAlt: "Happy elderly man sitting on armchair using digital tablet"
            },
            {
              client: "Ramirez Legal",
              quote: "Professional, instant, and reliable. Our legal firm never misses a prospective client call now.",
              name: "Katie Ramirez",
              role: "Managing Partner",
              imageSrc: "https://img.b2bpic.net/free-photo/young-beauty-woman-working-laptop-coffee-shop_231208-4722.jpg",
              imageAlt: "Young beauty woman working at laptop in coffee shop"
            },
            {
              client: "Nova Creative",
              quote: "The caller screening feature keeps my calendar protected so I can focus on client work.",
              name: "Nathan Brooks",
              role: "Agency Lead",
              imageSrc: "https://img.b2bpic.net/free-photo/confident-businessman-smiling_107420-84734.jpg",
              imageAlt: "Confident businessman smiling"
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqLogIndex" data-webild-section-id="FaqLogIndex-1" data-section="faq" className="relative z-10" data-terrain="valley">
        <FaqLogIndex
          label="Questions"
          title="Frequently asked questions"
          button={{
            text: "Contact us",
            href: "#cta"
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
            text: "Book a live demo",
            href: "mailto:hello@digimade.tech"
          }}
          secondaryButton={{
            text: "Call sales team",
            href: "tel:+14158002470"
          }}
        />
      </div>
    </>
  );
}
