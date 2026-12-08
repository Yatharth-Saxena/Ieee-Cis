import { useEffect, useState } from "react";
import {
  AnimatePresence,
  LayoutGroup,
  MotionConfig,
  motion,
  useReducedMotion,
} from "framer-motion";
import { X } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { HeroSection, type HeroRobotStage } from "@/components/HeroSection";
import { CisEmblemIntroAnimation } from "@/components/BrandLogos";
import { InteractiveAtmosphere } from "@/components/InteractiveAtmosphere";
import { WorksWheel } from "@/components/ui/works-wheel";
import { LeadershipSection } from "@/components/LeadershipSection";
import { EventsSection } from "@/components/EventsSection";
import { ContactFooter } from "@/components/ContactFooter";
import { Button } from "@/components/ui/button";
import {
  LiquidGlass,
  LiquidRefractionSvgDefs,
} from "@/components/ui/liquid-glass";
import {
  FOCUS_ITEMS,
  CHAPTER_LEADERS,
  type FocusItem,
} from "@/data/chapter-data";

type IntroStep =
  | "drop"
  | "bloom"
  | "lockup"
  | "dock"
  | "hero-enter"
  | "hero-tap"
  | "hero-settle"
  | "complete";

export function App() {
  const shouldReduceMotion = !!useReducedMotion();
  const [selectedFocus, setSelectedFocus] = useState<FocusItem | null>(null);
  const [contactPrefill, setContactPrefill] = useState<string>("");
  const [introStep, setIntroStep] = useState<IntroStep>(
    shouldReduceMotion ? "complete" : "drop"
  );

  useEffect(() => {
    if (shouldReduceMotion) {
      setIntroStep("complete");
      return;
    }

    const schedule: Array<[number, IntroStep]> = [
      [740, "bloom"],
      [1620, "lockup"],
      [2350, "dock"],
      [3050, "hero-enter"],
      [3880, "hero-tap"],
      [4650, "hero-settle"],
      [5180, "complete"],
    ];

    const timers = schedule.map(([ms, step]) =>
      window.setTimeout(() => setIntroStep(step), ms)
    );
    return () => timers.forEach((id) => window.clearTimeout(id));
  }, [shouldReduceMotion]);

  const jumpToContactWithIntent = (subject: string) => {
    setContactPrefill(subject);
    const el = document.querySelector("#contact");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const isSplashLogoVisible =
    introStep === "drop" || introStep === "bloom" || introStep === "lockup";
  const isNavLogoDocked = !isSplashLogoVisible;
  const isNavBarVisible =
    introStep === "dock" ||
    introStep === "hero-enter" ||
    introStep === "hero-tap" ||
    introStep === "hero-settle" ||
    introStep === "complete";

  const robotStage: HeroRobotStage =
    introStep === "hero-enter"
      ? "entering"
      : introStep === "hero-tap"
      ? "tapping"
      : introStep === "hero-settle"
      ? "settling"
      : introStep === "complete"
      ? "settled"
      : "hidden";

  const isTextRevealed = introStep === "complete";

  return (
    <MotionConfig reducedMotion="user">
      <LiquidRefractionSvgDefs />

      <LayoutGroup>
        <div className="min-h-screen midnight-silk-canvas text-[#F4F7FA]">
          <InteractiveAtmosphere />

          {/* Stage 1 Intro Overlay: Falling Cyan Dot -> CIS Emblem Swoosh -> Lockup (then flies smoothly into Navbar via layoutId) */}
          {isSplashLogoVisible && (
            <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none px-6">
              <div className="flex items-center gap-4 sm:gap-5">
                <motion.div
                  layoutId="cis-brand-emblem"
                  className="w-20 h-20 sm:w-28 sm:h-28 shrink-0 drop-shadow-[0_0_28px_rgba(22,174,229,0.45)]"
                  transition={{
                    type: "spring",
                    stiffness: 175,
                    damping: 24,
                    mass: 0.85,
                  }}
                >
                  <CisEmblemIntroAnimation phase={introStep} />
                </motion.div>

                {/* Authentic IEEE CIS stacked wordmark appearing briefly beside formed emblem */}
                <motion.div
                  initial={{ opacity: 0, x: -14, width: 0 }}
                  animate={
                    introStep === "lockup"
                      ? { opacity: 1, x: 0, width: "auto" }
                      : { opacity: 0, x: -14, width: 0 }
                  }
                  transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden whitespace-nowrap leading-[1.06]"
                >
                  <span className="block font-display text-sm sm:text-base font-extrabold tracking-[0.06em] text-[#16AEE5] uppercase">
                    IEEE
                  </span>
                  <span className="block font-display text-lg sm:text-2xl font-bold tracking-tight text-[#F4F7FA]">
                    Computational
                  </span>
                  <span className="block font-display text-lg sm:text-2xl font-bold tracking-tight text-[#F4F7FA]">
                    Intelligence
                  </span>
                  <span className="block font-display text-base sm:text-xl font-bold tracking-tight text-[#16AEE5]">
                    Society<sup className="text-[10px] ml-0.5">®</sup>
                  </span>
                </motion.div>
              </div>
            </div>
          )}

          <Navbar
            logoDocked={isNavLogoDocked}
            visible={isNavBarVisible}
            onJoinClick={() =>
              jumpToContactWithIntent(
                "IEEE CIS Chapter Membership & Working Groups"
              )
            }
          />

          <main className="relative z-10">
            <HeroSection
              robotStage={robotStage}
              textRevealed={isTextRevealed}
            />

            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
              animate={isTextRevealed ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <WorksWheel
                items={FOCUS_ITEMS}
                onExploreItem={(item) => setSelectedFocus(item)}
              />

              <LeadershipSection members={CHAPTER_LEADERS} />

              <EventsSection
                onReserveClick={(eventTitle) =>
                  setContactPrefill(`Seat Reservation — ${eventTitle}`)
                }
              />

              <ContactFooter prefillSubject={contactPrefill} />
            </motion.div>
          </main>

          {/* Liquid Lens Glass Focus Area Modal */}
          <AnimatePresence>
            {selectedFocus && (
              <motion.div
                key="focus-modal-backdrop"
                role="dialog"
                aria-modal="true"
                aria-labelledby="focus-modal-title"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#000814]/70 backdrop-blur-md"
                onClick={() => setSelectedFocus(null)}
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.94, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: 10 }}
                  transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="w-full max-w-2xl"
                >
                  <LiquidGlass
                    tintedNavy
                    className="rounded-3xl overflow-hidden shadow-[0_24px_60px_rgba(0,6,18,0.8)]"
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedFocus(null)}
                      aria-label="Close detail view"
                      className="liquid-lens-glass absolute top-4 right-4 z-20 w-9 h-9 rounded-full text-white hover:text-[#7DD3FC] flex items-center justify-center cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>

                    <div className="aspect-[16/9] w-full overflow-hidden bg-[#00142D]">
                      <img
                        src={selectedFocus.image}
                        alt={selectedFocus.title}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="p-7 sm:p-9">
                      <h3
                        id="focus-modal-title"
                        className="font-display font-bold tracking-[-0.03em] text-[#F4F7FA] text-2xl sm:text-3xl"
                      >
                        {selectedFocus.title}
                      </h3>

                      <p className="mt-1.5 font-display font-semibold text-xs tracking-wide text-[#7DD3FC]">
                        {selectedFocus.category} · {selectedFocus.year}
                      </p>

                      <p className="mt-4 font-body font-light text-sm leading-[1.75] text-[#CBD5E1]">
                        {selectedFocus.subtitle}
                      </p>

                      <div className="mt-7 pt-5 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
                        <span className="font-body text-xs text-[#94A3B8]">
                          {selectedFocus.metrics}
                        </span>
                        <Button
                          variant="accent"
                          size="sm"
                          onClick={() => {
                            const title = selectedFocus.title;
                            setSelectedFocus(null);
                            jumpToContactWithIntent(
                              `Research Collaboration — ${title}`
                            );
                          }}
                        >
                          Collaborate with Lab →
                        </Button>
                      </div>
                    </div>
                  </LiquidGlass>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </LayoutGroup>
    </MotionConfig>
  );
}

export default App;
