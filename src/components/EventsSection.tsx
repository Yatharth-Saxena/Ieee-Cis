import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LiquidGlass } from "@/components/ui/liquid-glass";
import { FLAGSHIP_EVENT, UPCOMING_EVENTS } from "@/data/chapter-data";

interface EventsSectionProps {
  onReserveClick?: (eventTitle: string) => void;
}

const DECEL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const listVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.03,
    },
  },
};

const rowVariants = {
  hidden: { opacity: 0, x: -14, filter: "blur(4px)" },
  visible: {
    opacity: 1,
    x: 0,
    filter: "blur(0px)",
    transition: { duration: 0.48, ease: DECEL_EASE },
  },
};

export function EventsSection({ onReserveClick }: EventsSectionProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [reserved, setReserved] = useState(false);

  const handleReserve = () => {
    setReserved(true);
    onReserveClick?.(FLAGSHIP_EVENT.title);
  };

  return (
    <section
      id="events"
      aria-label="Upcoming Events"
      className="relative w-full py-24 sm:py-32 border-t border-white/10"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
        <motion.div
          initial={{ clipPath: "inset(0 100% 0 0)", filter: "blur(5px)", opacity: 0.2 }}
          whileInView={{ clipPath: "inset(0 0% 0 0)", filter: "blur(0px)", opacity: 1 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.75, ease: DECEL_EASE }}
          className="mb-14"
        >
          <h2 className="font-display font-bold tracking-[-0.03em] text-[#F4F7FA] text-4xl sm:text-5xl leading-[1.08]">
            Upcoming Events
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left: Full Liquid Lens Glass Flagship Banner Pill */}
          <motion.div
            initial={{ opacity: 0, x: -24, filter: "blur(4px)" }}
            whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.68, ease: DECEL_EASE }}
            className="lg:col-span-7"
          >
            <LiquidGlass
              tintedNavy
              interactive
              hoverLift
              refractEdges
              className="w-full rounded-3xl sm:rounded-full px-5 sm:px-6 py-4 sm:py-3"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-5 w-full">
                <div className="text-left">
                  <p className="font-display font-bold text-xs sm:text-[13px] tracking-wide text-[#F4F7FA] leading-snug">
                    <span className="text-[#7DD3FC] mr-1.5">
                      {FLAGSHIP_EVENT.dateBadge}
                    </span>
                    <span className="text-white/45 mx-1">—</span>
                    <span>{FLAGSHIP_EVENT.title}</span>
                  </p>
                </div>

                <Button
                  variant="accent"
                  size="sm"
                  onClick={handleReserve}
                  className="shrink-0 h-9 min-w-[144px] px-4 text-xs whitespace-nowrap"
                >
                  {reserved ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Seat Reserved</span>
                    </>
                  ) : (
                    <span>{FLAGSHIP_EVENT.ctaLabel} →</span>
                  )}
                </Button>
              </div>
            </LiquidGlass>
          </motion.div>

          {/* Right: Three clean hairline-separated rows with subtle Liquid Glass pill on hover */}
          <div className="lg:col-span-5">
            <motion.ul
              variants={listVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.05 }}
              className="divide-y divide-white/15 border-t border-b border-white/15"
            >
              {UPCOMING_EVENTS.map((ev) => {
                const isOpen = expandedId === ev.id;
                return (
                  <motion.li key={ev.id} variants={rowVariants}>
                    <button
                      type="button"
                      onClick={() => setExpandedId(isOpen ? null : ev.id)}
                      aria-expanded={isOpen}
                      className="w-full py-4 px-3 -mx-3 rounded-2xl flex items-center justify-between gap-4 text-left group cursor-pointer border border-transparent hover:border-white/20 hover:bg-gradient-to-br hover:from-white/[0.11] hover:via-white/[0.04] hover:to-[#0096D6]/[0.08] hover:backdrop-blur-md hover:shadow-[inset_0_1px_1px_rgba(255,255,255,0.3)] transition-all duration-200"
                    >
                      <span className="font-body text-sm sm:text-[15px] text-[#E2E8F0] group-hover:text-white transition-colors">
                        <span className="text-[#7DD3FC] font-normal">
                          {ev.dateLabel}
                        </span>
                        <span className="mx-2.5 text-white/30">·</span>
                        <span>{ev.title}</span>
                      </span>

                      <span className="text-[#F26419] font-body text-base transition-transform duration-200 group-hover:translate-x-1 shrink-0">
                        →
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.28, ease: DECEL_EASE }}
                          className="overflow-hidden"
                        >
                          <div className="pb-5 pr-6 text-left">
                            <p className="font-body text-xs text-[#7DD3FC] mb-1.5">
                              {ev.location}
                            </p>
                            <p className="font-body font-light text-xs sm:text-[13px] leading-[1.7] text-[#CBD5E1]">
                              {ev.summary}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.li>
                );
              })}
            </motion.ul>
          </div>
        </div>
      </div>
    </section>
  );
}
