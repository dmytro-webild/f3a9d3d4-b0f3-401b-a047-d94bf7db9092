import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import CornerTicks from "@/components/kit/CornerTicks";
import ScrambleLabel from "@/components/kit/ScrambleLabel";
import ImageScrollParallax from "@/components/animation/ImageScrollParallax";
import { useKitMotion } from "@/components/kit/kitMotion";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Fact = { value: string; label: string };

type AboutSurveyNoteProps = {
  label?: string;
  title?: string;
  description?: string;
  imageSrc?: string;
  imageAlt?: string;
  meta?: string;
  items?: Fact[];
  primaryButton?: { text: string; href: string };
  className?: string;
};

const px = (id: number, w = 1200) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

const DEFAULT_ITEMS: Fact[] = [
  { value: "2014", label: "Founded" },
  { value: "48", label: "Researchers" },
  { value: "212", label: "Field sites" },
  { value: "31", label: "Papers" },
];

const AboutSurveyNote = ({
  label = "About",
  title = "We study the world before we model it",
  description = "We go out, measure, and only then train. Every model we ship is grounded in data we collected ourselves.",
  imageSrc = px(2100075, 800),
  imageAlt = "A drone over a field",
  meta = "N 59.33 / E 18.06",
  items = DEFAULT_ITEMS,
  primaryButton = { text: "Our method", href: "#process" },
  className,
}: AboutSurveyNoteProps) => {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const draw = useTransform(scrollYProgress, (v) => Math.min(1, Math.max(0, v)));

  return (
    <section ref={ref} aria-label={title} data-terrain="valley" className={cn("relative z-10 py-[var(--section-space)] text-foreground", className)}>
      <div className="kit-glass relative mx-auto w-[var(--container)] py-[1.375rem] pl-[2.25rem] pr-[1.375rem] lg:py-[clamp(2rem,3.5vw,3.5rem)] lg:pl-[clamp(3rem,5vw,5rem)] lg:pr-[clamp(2rem,3.5vw,3.5rem)]">
        <CornerTicks />
        <motion.div
          aria-hidden="true"
          style={{ scaleY: reduce ? 1 : draw }}
          className="absolute bottom-[1.375rem] left-[1rem] top-[1.375rem] w-px origin-top bg-foreground/25 will-change-transform lg:bottom-[clamp(2rem,3.5vw,3.5rem)] lg:left-[clamp(1.25rem,2.2vw,2rem)] lg:top-[clamp(2rem,3.5vw,3.5rem)]"
        />
        <p aria-hidden="true" className="absolute left-[1rem] top-[1.375rem] -translate-x-1/2 -translate-y-1/2 font-mono text-[length:var(--text-body)] leading-none text-foreground lg:left-[clamp(1.25rem,2.2vw,2rem)] lg:top-[clamp(2rem,3.5vw,3.5rem)]">
          +
        </p>

        <div className="flex flex-col gap-[clamp(0.75rem,1.4vw,1.25rem)] lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-col gap-[clamp(0.75rem,1.4vw,1.25rem)]">
            <ScrambleLabel prefix="+ " text={label} duration={0.6} className="text-[length:var(--text-label)] uppercase leading-[1.2] text-muted-foreground" />
            <motion.div initial="hidden" whileInView="shown" viewport={{ once: true }} className="-mb-[0.15em] overflow-hidden pb-[0.15em]">
              <motion.h2
                variants={{ hidden: { y: reduce ? 0 : "110%" }, shown: { y: 0 } }}
                transition={{ duration: kit.base, ease: kit.ease, delay: 0.2 }}
                className="max-w-[18em] text-balance text-[length:var(--text-h1)]"
              >
                {title}
              </motion.h2>
            </motion.div>
          </div>
          {primaryButton && (
            <a
              href={primaryButton.href}
              data-dmd={primaryButton.href === "#try-live" ? "live" : primaryButton.href === "#try-business" ? "business" : (primaryButton.href === "#pay" || primaryButton.href?.includes("stripe")) ? "pay" : undefined}
              className="btn-link self-start lg:self-end"
            >
              <p>{primaryButton.text}</p>
              <p aria-hidden="true">&rarr;</p>
            </a>
          )}
        </div>

        <div className="mt-[clamp(1.5rem,3vw,3rem)] grid gap-[clamp(2rem,4vw,4rem)] lg:grid-cols-12">
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{ duration: kit.base, ease: kit.ease, delay: 0.3 }}
            className="text-balance text-[length:var(--text-h2)] leading-[1.15] tracking-[-0.03em] [font-family:var(--font-heading)] lg:col-span-7 xl:col-span-8"
          >
            {description}
          </motion.p>
          <div className="flex flex-col gap-3 lg:col-span-5 xl:col-span-4">
            <div className="kit-card relative p-3">
              <motion.div
                initial={reduce ? false : { scale: 1.06, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                transition={{ duration: kit.slow, ease: kit.ease, delay: 0.35 }}
                className="overflow-hidden"
              >
                <ImageScrollParallax imageSrc={imageSrc} imageAlt={imageAlt} strength={0.12} className="aspect-[4/5] rounded-none" />
              </motion.div>
              <CornerTicks />
            </div>
            {meta && <p className="font-mono text-[length:var(--text-label)] uppercase leading-[1.2] text-muted-foreground">{meta}</p>}
          </div>
        </div>

        {items.length > 0 && (
          <ul className="mt-[clamp(2rem,4vw,4rem)] grid grid-cols-2 border-t border-foreground/15 lg:grid-cols-[repeat(auto-fit,minmax(9rem,1fr))]">
            {items.map((item, index) => (
              <motion.li
                key={index}
                initial={reduce ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: kit.base, ease: kit.ease, delay: 0.1 + index * 0.06 }}
                className="flex min-w-0 flex-col gap-2 border-b border-foreground/15 px-[clamp(0.75rem,1.5vw,1.25rem)] py-[clamp(1rem,2vw,1.5rem)] [container-type:inline-size] lg:border-b-0 lg:border-r lg:last:border-r-0"
              >
                <p className="whitespace-nowrap font-mono text-[length:min(var(--text-h3),18cqi)] leading-none tracking-[-0.02em]">{item.value}</p>
                <p className="text-[length:var(--text-label)] uppercase leading-[1.3] text-muted-foreground [overflow-wrap:anywhere]">{item.label}</p>
              </motion.li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
};

export default AboutSurveyNote;
