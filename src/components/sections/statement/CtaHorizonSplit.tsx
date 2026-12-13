import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import CornerTicks from "@/components/kit/CornerTicks";
import ScrambleLabel from "@/components/kit/ScrambleLabel";
import { useKitMotion } from "@/components/kit/kitMotion";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type CtaHorizonSplitProps = {
  label?: string;
  title?: string;
  primaryButton?: { text: string; href: string };
  secondaryButton?: { text: string; href: string };
  ariaLabel?: string;
  className?: string;
};

const splitTitle = (title: string): [string, string] => {
  const words = title.trim().split(/\s+/);
  if (words.length < 2) return [title, ""];
  const cut = Math.ceil(words.length / 2);
  return [words.slice(0, cut).join(" "), words.slice(cut).join(" ")];
};

const CtaHorizonSplit = ({
  label = "Get Started",
  title = "Deploy Your AI Receptionist",
  ariaLabel,
  className,
}: CtaHorizonSplitProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const [first, second] = splitTitle(title);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "center center"] });
  const leftX = useTransform(scrollYProgress, [0, 1], reduce ? ["0vw", "0vw"] : ["-12vw", "0vw"]);
  const rightX = useTransform(scrollYProgress, [0, 1], reduce ? ["0vw", "0vw"] : ["12vw", "0vw"]);
  const rule = useTransform(scrollYProgress, [0.2, 1], reduce ? [1, 1] : [0, 1]);

  const lines = [
    { text: first, x: leftX },
    { text: second, x: rightX },
  ].filter((line) => line.text);

  return (
    <section
      ref={sectionRef}
      aria-label={ariaLabel ?? title}
      data-terrain="calm"
      className={cn("relative z-10 overflow-x-clip py-[var(--section-space)] text-foreground", className)}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 flex items-center">
        <motion.div className="h-px flex-1 origin-right bg-[color-mix(in_srgb,var(--foreground)_25%,transparent)]" style={{ scaleX: rule }} />
        <p className="px-2 text-[length:var(--text-label)] leading-none text-muted-foreground">+</p>
        <motion.div className="h-px flex-1 origin-left bg-[color-mix(in_srgb,var(--foreground)_25%,transparent)]" style={{ scaleX: rule }} />
      </div>

      <div className="kit-glass mx-auto w-[var(--container)] overflow-x-clip px-[1.375rem] py-[clamp(3rem,10svh,7rem)] lg:px-[clamp(2rem,3.5vw,3.5rem)]">
        <CornerTicks size="1rem" />

        <div className="mx-auto flex w-fit max-w-full flex-col items-center gap-[clamp(1.5rem,3vw,3rem)] text-center">
          <div className="flex items-center gap-2 text-[length:var(--text-label)] uppercase text-muted-foreground">
            <p aria-hidden="true">+</p>
            <ScrambleLabel text={label} duration={0.6} />
          </div>

          <motion.h2
            initial={reduce ? false : "off"}
            whileInView="on"
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            className="flex flex-col items-center text-[length:min(var(--text-display),13vw)]"
          >
            {lines.map((line, index) => (
              <motion.div key={index} style={{ x: line.x }} className="max-w-full">
                <div className="-mb-[0.15em] overflow-hidden pb-[0.15em]">
                  <motion.div
                    variants={{ off: { y: "110%" }, on: { y: "0%" } }}
                    transition={{ duration: kit.slow, ease: kit.ease, delay: 0.3 + index * 0.06 }}
                    className="text-balance [overflow-wrap:anywhere]"
                  >
                    {line.text}
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </motion.h2>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: kit.base, ease: kit.ease, delay: 0.35 }}
            className="flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center justify-center"
          >
            <a href="#try-live" data-dmd="live" className="btn-primary min-w-[9.5rem]">
              <p className="btn-label">TRY IT LIVE</p>
            </a>
            <a href="#try-business" data-dmd="business" className="btn-secondary min-w-[9.5rem]">
              <p className="btn-label">TRY WITH YOUR BUSINESS</p>
            </a>
            <a href="https://buy.stripe.com/14AbJ28Z82Ei8qrem57ss06" data-dmd="pay" className="btn-primary min-w-[9.5rem]">
              <p className="btn-label">BUY IT NOW ($29.99 setup + $20/mo)</p>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CtaHorizonSplit;
