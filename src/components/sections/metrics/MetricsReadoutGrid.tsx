import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import CornerTicks from "@/components/kit/CornerTicks";
import NickhoOdometer from "@/components/kit/NickhoOdometer";
import ScrambleLabel from "@/components/kit/ScrambleLabel";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Readout = { value: number; prefix?: string; suffix?: string; unit?: string; label: string };

type MetricsReadoutGridProps = {
  label?: string;
  title?: string;
  items?: Readout[];
  className?: string;
};

const DEFAULT_ITEMS: Readout[] = [
  { value: 48, unit: "pb", label: "Data under study" },
  { value: 112, label: "Papers published" },
  { value: 99.4, unit: "%", label: "Pipeline uptime" },
  { value: 36, label: "Partner labs" },
];

const columns = (count: number) => {
  if (count <= 1) return "grid-cols-1";
  if (count === 3) return "grid-cols-2 lg:grid-cols-3";
  return "grid-cols-2 lg:grid-cols-4";
};

const Cross = ({ place }: { place: string }) => (
  <div aria-hidden="true" className={`pointer-events-none absolute h-3 w-3 ${place}`}>
    <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-[color-mix(in_srgb,var(--foreground)_40%,transparent)]" />
    <div className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-[color-mix(in_srgb,var(--foreground)_40%,transparent)]" />
  </div>
);

const ReadoutCell = ({ item, index }: { item: Readout; index: number }) => {
  const ref = useRef<HTMLLIElement>(null);
  const play = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const delay = index * 0.08;

  return (
    <li ref={ref} className="relative p-[clamp(0.5rem,1.2vw,1rem)]">
      <Cross place="-left-1.5 -top-1.5" />
      <Cross place="-right-1.5 -top-1.5" />
      <Cross place="-bottom-1.5 -left-1.5" />
      <Cross place="-bottom-1.5 -right-1.5" />
      <div className="relative flex h-full flex-col items-center gap-3 px-[clamp(0.75rem,1.6vw,1.5rem)] py-[clamp(1.25rem,2.6vw,2.25rem)] text-center [container-type:inline-size]">
        <CornerTicks show={play} delay={delay} />
        <div className="flex max-w-full items-start justify-center">
          <NickhoOdometer
            value={item.value}
            prefix={item.prefix}
            suffix={item.suffix}
            play={play}
            duration={1.2}
            delay={delay + 0.4}
            className="whitespace-nowrap text-[length:min(var(--text-display),30cqi)] leading-[0.95] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)]"
          />
          {item.unit && <p className="ml-1 mt-[0.4em] font-mono text-[length:var(--text-label)] leading-none text-muted-foreground">{item.unit}</p>}
        </div>
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={play || reduce ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: kit.base, ease: kit.ease, delay: delay + 0.2 }}
          className="text-balance text-[length:var(--text-label)] uppercase leading-[1.35] text-muted-foreground [overflow-wrap:anywhere]"
        >
          {item.label}
        </motion.p>
      </div>
    </li>
  );
};

const MetricsReadoutGrid = ({ label = "Readouts", title = "What the lab measured this year", items = DEFAULT_ITEMS, className }: MetricsReadoutGridProps) => {
  const reduce = useReducedMotion();
  const kit = useKitMotion();

  return (
    <section aria-label={title ?? label ?? "Key figures"} className={cn("relative z-10 py-[var(--section-space)] text-foreground", className)}>
      <div className="kit-glass mx-auto w-[var(--container)] p-[1.375rem] lg:p-[clamp(2rem,3.5vw,3.5rem)]">
        <div className="mx-auto mb-[clamp(1.5rem,3vw,3rem)] flex max-w-[44rem] flex-col items-center gap-[clamp(0.75rem,1.4vw,1.25rem)] text-center">
          {label && <ScrambleLabel prefix="+ " text={label} duration={0.6} className="text-[length:var(--text-label)] uppercase leading-none text-muted-foreground" />}
          {title && (
            <motion.div initial={reduce ? false : "off"} whileInView="on" viewport={{ once: true }} className="-mb-[0.15em] overflow-hidden pb-[0.15em]">
              <motion.h2
                variants={{ off: { y: "110%" }, on: { y: "0%" } }}
                transition={{ duration: kit.base, ease: kit.ease, delay: 0.2 }}
                className="text-balance text-[length:var(--text-h1)]"
              >
                {title}
              </motion.h2>
            </motion.div>
          )}
        </div>
        <ul className={cn("mx-auto grid max-w-[72rem] gap-0", columns(items.length))}>
          {items.map((item, index) => (
            <ReadoutCell key={index} item={item} index={index} />
          ))}
        </ul>
      </div>
    </section>
  );
};

export default MetricsReadoutGrid;
