import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import useEmblaCarousel from "embla-carousel-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion, usePreloadImages } from "@/components/kit/kitMotion";
import CornerTicks from "@/components/kit/CornerTicks";
import ScrambleLabel from "@/components/kit/ScrambleLabel";
import Media, { MotionMedia } from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Testimonial = { client: string; quote: string; name: string; role?: string; imageSrc: string; imageAlt?: string };

type TestimonialClientIndexProps = {
  label?: string;
  title?: string;
  button?: { text: string; href: string };
  items?: Testimonial[];
  ariaLabel?: string;
  className?: string;
};

const photo = (id: number) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&w=800`;

const defaultItems: Testimonial[] = [
  { client: "Halden Freight", quote: "They turned three years of messy sensor logs into a model our planners trust every morning.", name: "Pedro Vidal", role: "Head of Operations", imageSrc: photo(18232479) },
  { client: "Marsh Health", quote: "Clear thinking, careful science and a team that explains every result in plain words.", name: "Elena Marsh", role: "Chief Data Officer", imageSrc: photo(8790862) },
];

const Arrow = ({ flip }: { flip?: boolean }) => (
  <svg aria-hidden="true" viewBox="0 0 16 16" className={cn("size-[0.875rem]", flip && "rotate-180")} fill="none" stroke="currentColor" strokeWidth="1.25">
    <path d="M2 8h12M9 3l5 5-5 5" />
  </svg>
);

const TestimonialClientIndex = ({ label = "Clients", title, button, items = defaultItems, ariaLabel, className }: TestimonialClientIndexProps) => {
  const reduce = useReducedMotion() ?? false;
  const kit = useKitMotion();
  const [state, setState] = useState({ active: 0, prev: -1 });
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: "start", containScroll: "trimSnaps", dragFree: true, breakpoints: { "(min-width: 880px)": { active: false } } });
  const sectionRef = useRef<HTMLElement>(null);
  usePreloadImages(sectionRef, "150%");
  const count = items.length;

  const select = useCallback((index: number) => {
    setState((current) => (current.active === index ? current : { active: index, prev: current.active }));
  }, []);

  useEffect(() => {
    emblaApi?.scrollTo(state.active);
  }, [emblaApi, state.active]);

  if (!count) return null;

  const item = items[Math.min(state.active, count - 1)];
  const prevItem = state.prev >= 0 && state.prev < count ? items[state.prev] : null;
  const words = item.quote.split(/\s+/);
  const titleWords = title ? title.split(/\s+/) : [];

  return (
    <section ref={sectionRef} aria-label={ariaLabel ?? title ?? label ?? "Testimonials"} className={cn("relative z-10 py-[var(--section-space)] text-foreground", className)}>
      <div className="kit-glass mx-auto flex w-[var(--container)] flex-col gap-[clamp(1.5rem,3vw,3rem)] p-[1.375rem] lg:p-[clamp(2rem,3.5vw,3.5rem)]">
        <CornerTicks />
        {(label || title) && (
          <div className="flex max-w-[44rem] flex-col gap-[clamp(0.75rem,1.4vw,1.25rem)]">
            {label && <ScrambleLabel prefix="+ " text={label} duration={0.6} className="text-[length:var(--text-label)] uppercase leading-none text-muted-foreground" />}
            {title && (
              <h2 className="text-balance text-[length:var(--text-h1)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] [overflow-wrap:anywhere]">
                <div className="sr-only">{title}</div>
                <div aria-hidden="true" className="contents">
                  {titleWords.map((word, i) => (
                    <div key={i} className={cn("-mb-[0.15em] inline-block overflow-hidden pb-[0.15em] align-bottom", i < titleWords.length - 1 && "mr-[0.25em]")}>
                      <motion.div
                        initial={reduce ? false : { y: "110%" }}
                        whileInView={{ y: 0 }}
                        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                        transition={{ duration: kit.base, ease: kit.ease, delay: 0.3 + i * 0.06 }}
                        className="inline-block"
                      >
                        {word}
                      </motion.div>
                    </div>
                  ))}
                </div>
              </h2>
            )}
          </div>
        )}

        <div className="grid grid-cols-1 gap-[clamp(2rem,4vw,3rem)] lg:grid-cols-12 lg:gap-[var(--gap)]">
          <div className="flex min-w-0 flex-col gap-[clamp(1.5rem,3vw,2.5rem)] lg:col-span-5">
            <div ref={emblaRef} className="overflow-hidden lg:overflow-visible">
              <ul className="flex gap-[clamp(1.25rem,3vw,2rem)] lg:flex-col lg:gap-[0.625rem]">
                {items.map((entry, index) => (
                  <li key={index} className="min-w-0 shrink-0 lg:shrink">
                    <button
                      type="button"
                      onClick={() => select(index)}
                      aria-pressed={index === state.active}
                      className={cn(
                        "flex items-center gap-[0.75rem] whitespace-nowrap text-left text-[length:var(--text-body)] uppercase leading-[1.3] transition-colors duration-300 lg:whitespace-normal",
                        index === state.active ? "text-foreground" : "text-muted-foreground/60 hover:text-muted-foreground",
                      )}
                    >
                      <p className="[overflow-wrap:anywhere]">{entry.client}</p>
                      {index === state.active && <Arrow />}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            {count > 1 && (
              <div className="flex">
                <button type="button" aria-label="Previous" onClick={() => select((state.active - 1 + count) % count)} className="btn-secondary size-[clamp(3.5rem,5vw,4.5rem)] items-end justify-start rounded-none p-[0.75rem]">
                  <Arrow flip />
                </button>
                <button type="button" aria-label="Next" onClick={() => select((state.active + 1) % count)} className="btn-secondary size-[clamp(3.5rem,5vw,4.5rem)] items-end justify-end rounded-none p-[0.75rem]">
                  <Arrow />
                </button>
              </div>
            )}
          </div>

          <div className="flex min-w-0 flex-col gap-[clamp(1.5rem,3vw,2.5rem)] lg:col-span-7">
            <div className="min-h-[calc(var(--text-h3)*1.25*4)]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.blockquote key={state.active} className="max-w-[36em] text-balance text-[length:var(--text-h3)] leading-[1.25] tracking-[-0.02em] [overflow-wrap:anywhere]">
                  <div className="sr-only">{item.quote}</div>
                  <div aria-hidden="true" className="contents">
                    {words.map((word, i) => (
                      <div key={i} className={cn("-mb-[0.15em] inline-block overflow-hidden pb-[0.15em] align-bottom", i < words.length - 1 && "mr-[0.25em]")}>
                        <motion.div
                          initial={reduce ? false : { y: "110%" }}
                          whileInView={{ y: 0 }}
                          exit={reduce ? undefined : { y: "-110%", transition: { duration: kit.fast, ease: kit.easeInOut } }}
                          viewport={{ once: true }}
                          transition={{ duration: kit.base, ease: kit.ease, delay: 0.1 + i * 0.02 }}
                          className="inline-block"
                        >
                          {word}
                        </motion.div>
                      </div>
                    ))}
                  </div>
                </motion.blockquote>
              </AnimatePresence>
            </div>

            <div className="flex items-center gap-[clamp(1rem,2vw,1.5rem)]">
              <div className="relative size-[clamp(4rem,6vw,5rem)] shrink-0">
                <CornerTicks />
                <div className="absolute inset-[0.375rem] overflow-hidden bg-card">
                  {prevItem && <Media src={prevItem.imageSrc} alt="" aria-hidden="true" loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover" />}
                  <motion.div
                    key={state.active}
                    initial={reduce || state.prev < 0 ? false : { clipPath: "inset(0 100% 0 0)" }}
                    animate={{ clipPath: "inset(0 0% 0 0)" }}
                    transition={{ duration: 0.9, ease: kit.ease }}
                    className="absolute inset-0"
                  >
                    <MotionMedia
                      initial={reduce || state.prev < 0 ? false : { scale: 1.06 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: kit.slow, ease: kit.ease }}
                      src={item.imageSrc}
                      alt={item.imageAlt ?? item.name}
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 size-full object-cover"
                    />
                  </motion.div>
                  {!reduce && state.prev >= 0 && (
                    <motion.div
                      key={`edge-${state.active}`}
                      aria-hidden="true"
                      initial={{ left: "0%", opacity: 1 }}
                      animate={{ left: "100%", opacity: [1, 1, 0] }}
                      transition={{ duration: 0.9, ease: kit.ease }}
                      className="pointer-events-none absolute inset-y-0 w-px bg-accent"
                    />
                  )}
                </div>
              </div>
              <div className="flex min-w-0 flex-col gap-[0.25rem]">
                <p className="text-[length:var(--text-body)] leading-[1.3] [overflow-wrap:anywhere]">{item.name}</p>
                {item.role && <p className="text-[length:var(--text-body)] leading-[1.3] text-muted-foreground [overflow-wrap:anywhere]">{item.role}</p>}
              </div>
            </div>

            {button && (
              <a href={button.href} className="btn-link self-start">
                {button.text}
                <Arrow />
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialClientIndex;
