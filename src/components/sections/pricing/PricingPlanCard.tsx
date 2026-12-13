import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import CornerTicks from "@/components/kit/CornerTicks";
import ScrambleLabel from "@/components/kit/ScrambleLabel";
import { useKitMotion } from "@/components/kit/kitMotion";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type PricingPlanCardProps = {
  label?: string;
  title?: string;
  description?: string;
  setupFee?: string;
  monthlyFee?: string;
  primaryButton?: { text: string; href: string };
  secondaryButton?: { text: string; href: string };
  features?: string[];
  ariaLabel?: string;
  className?: string;
};

const DEFAULT_FEATURES = [
  "24/7 AI Receptionist call handling & coverage",
  "Bank-grade end-to-end data encryption",
  "Direct CRM sync & automatic transcript logs",
  "Near-zero latency response in 50+ languages",
  "Custom call routing & intelligent caller screening",
  "Zero missed calls guaranteed round-the-clock",
];

const PricingPlanCard = ({
  label = "PRICING",
  title = "Simple, transparent pricing",
  description = "Deploy your AI receptionist with a flat $29.99 setup fee and $20 monthly subscription.",
  setupFee = "$29.99",
  monthlyFee = "$20",
  features = DEFAULT_FEATURES,
  ariaLabel,
  className,
}: PricingPlanCardProps) => {
  const reduce = useReducedMotion();
  const kit = useKitMotion();

  return (
    <section
      aria-label={ariaLabel ?? title ?? label}
      data-terrain="valley"
      className={cn("relative z-10 overflow-x-clip py-[var(--section-space)] text-foreground", className)}
    >
      <div className="kit-glass relative mx-auto w-[var(--container)] p-[1.375rem] lg:p-[clamp(2rem,3.5vw,3.5rem)]">
        <CornerTicks />

        {/* Section Header */}
        <div className="flex flex-col gap-[clamp(0.75rem,1.4vw,1.25rem)]">
          <div className="flex items-center gap-2 text-[length:var(--text-label)] font-mono uppercase text-muted-foreground">
            <p aria-hidden="true">+</p>
            <ScrambleLabel text={label} duration={0.6} />
          </div>

          <motion.div initial={reduce ? false : "off"} whileInView="on" viewport={{ once: true }} className="flex items-start">
            <div className="-mb-[0.15em] overflow-hidden pb-[0.15em]">
              <motion.h2
                variants={{ off: { y: "110%" }, on: { y: "0%" } }}
                transition={{ duration: kit.slow, ease: kit.ease, delay: 0.2 }}
                className="text-balance text-[length:var(--text-h1)] [overflow-wrap:anywhere]"
              >
                {title}
              </motion.h2>
            </div>
          </motion.div>

          {description && (
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: kit.base, ease: kit.ease, delay: 0.3 }}
              className="max-w-[42ch] text-balance text-[length:var(--text-body)] text-muted-foreground"
            >
              {description}
            </motion.p>
          )}
        </div>

        {/* Pricing Layout */}
        <div className="mt-[clamp(2rem,4vw,3.5rem)] grid gap-[var(--gap)] lg:grid-cols-12 lg:items-stretch">
          {/* Main Pricing Hero Card */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: kit.base, ease: kit.ease, delay: 0.2 }}
            className="kit-card relative flex flex-col justify-between border border-[color-mix(in_srgb,var(--foreground)_15%,transparent)] p-[clamp(1.5rem,3vw,2.5rem)] lg:col-span-6"
          >
            <CornerTicks size="0.75rem" />

            <div className="flex flex-col gap-6">
              <div className="flex items-center justify-between gap-2 border-b border-[color-mix(in_srgb,var(--foreground)_15%,transparent)] pb-4 font-mono text-[length:var(--text-label)] uppercase">
                <span className="text-accent tracking-wider">
                  Full Platform Plan
                </span>
                <span className="border border-accent/30 bg-accent/10 px-2.5 py-0.5 text-accent">
                  Instant Setup
                </span>
              </div>

              {/* Price Figures */}
              <div className="my-2 flex flex-col gap-4">
                <div className="flex items-baseline gap-3">
                  <span className="font-[family-name:var(--font-heading)] text-[length:clamp(3rem,2.2rem+3.5vw,5rem)] font-normal leading-none tracking-tight text-foreground">
                    {monthlyFee}
                  </span>
                  <span className="font-mono text-[length:var(--text-label)] uppercase text-muted-foreground">
                    / month
                  </span>
                </div>

                <div className="flex items-center gap-2 font-mono text-[length:var(--text-small)] uppercase text-muted-foreground">
                  <span aria-hidden="true" className="text-accent font-bold">+</span>
                  <span>One-time setup fee: <strong className="font-semibold text-foreground">{setupFee}</strong></span>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a href="https://buy.stripe.com/14AbJ28Z82Ei8qrem57ss06" data-dmd="pay" className="btn-primary min-w-[9.5rem] justify-center text-center">
                <span className="btn-label">BUY IT NOW</span>
              </a>
              <a href="#try-live" data-dmd="live" className="btn-secondary min-w-[9.5rem] justify-center text-center">
                <span className="btn-label">TRY IT LIVE</span>
              </a>
              <a href="#try-business" data-dmd="business" className="btn-secondary min-w-[9.5rem] justify-center text-center">
                <span className="btn-label">TRY WITH BUSINESS</span>
              </a>
            </div>
          </motion.div>

          {/* Included Features List */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: kit.base, ease: kit.ease, delay: 0.3 }}
            className="kit-card relative flex flex-col justify-between border border-[color-mix(in_srgb,var(--foreground)_15%,transparent)] p-[clamp(1.5rem,3.5vw,2.5rem)] lg:col-span-6"
          >
            <CornerTicks size="0.75rem" />

            <div className="flex flex-col gap-4">
              <h3 className="border-b border-[color-mix(in_srgb,var(--foreground)_15%,transparent)] pb-4 font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] text-foreground">
                What's included in every plan
              </h3>

              <ul className="flex flex-col gap-3.5">
                {features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span aria-hidden="true" className="mt-0.5 font-mono text-[length:var(--text-label)] text-accent select-none">
                      +
                    </span>
                    <span className="text-[length:var(--text-body)] text-foreground/90">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex items-center justify-between border-t border-[color-mix(in_srgb,var(--foreground)_15%,transparent)] pt-4 font-mono text-[length:var(--text-label)] uppercase text-muted-foreground">
              <span>No lock-in contracts</span>
              <span>24/7 Support</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default PricingPlanCard;

