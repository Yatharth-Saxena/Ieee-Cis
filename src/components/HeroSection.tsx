import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { Button } from "@/components/ui/button";
import { HeroRobotSVG } from "@/components/HeroRobotSVG";
import { HeroDroneSVG } from "@/components/HeroDroneSVG";

export type HeroRobotStage =
  | "hidden"
  | "entering"
  | "tapping"
  | "settling"
  | "settled";

interface HeroSectionProps {
  robotStage: HeroRobotStage;
  textRevealed: boolean;
}

const DECEL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function HeroSection({
  robotStage,
  textRevealed,
}: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = !!useReducedMotion();
  const [showTapRipple, setShowTapRipple] = useState(false);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const textY = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const robotY = useTransform(scrollYProgress, [0, 1], [0, -34]);
  const droneY = useTransform(scrollYProgress, [0, 1], [0, -56]);
  const droneX = useTransform(scrollYProgress, [0, 1], [0, -18]);

  // Subtle Z-depth pointer micro-parallax separating Z-10 text from Z-20 robot plane
  const rawPx = useMotionValue(0);
  const rawPy = useMotionValue(0);
  const smoothPx = useSpring(rawPx, { stiffness: 70, damping: 24, mass: 1.1 });
  const smoothPy = useSpring(rawPy, { stiffness: 70, damping: 24, mass: 1.1 });
  const headlineShiftX = useTransform(smoothPx, [-1, 1], [4.5, -4.5]);
  const headlineShiftY = useTransform(smoothPy, [-1, 1], [3, -3]);

  useEffect(() => {
    if (shouldReduceMotion) return;
    const onMove = (e: PointerEvent) => {
      const nx = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      const ny = (e.clientY / Math.max(1, window.innerHeight)) * 2 - 1;
      rawPx.set(Math.max(-1, Math.min(1, nx)));
      rawPy.set(Math.max(-1, Math.min(1, ny)));
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [rawPx, rawPy, shouldReduceMotion]);

  const handleTapImpact = () => {
    setShowTapRipple(true);
  };

  const scrollToSection = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  // hidden (off-right) -> entering/tapping (center stage) -> settling/settled (right anchor)
  const robotTranslateX =
    shouldReduceMotion || robotStage === "settling" || robotStage === "settled"
      ? "0vw"
      : robotStage === "hidden"
      ? "58vw"
      : "-25vw";

  const robotOpacity =
    shouldReduceMotion || robotStage !== "hidden" ? 1 : 0;

  return (
    <section
      id="overview"
      ref={heroRef}
      className="relative min-h-screen w-full overflow-hidden flex items-center pt-28 pb-16 sm:pt-32 sm:pb-20"
    >
      {/* Subtle architectural sapphire contour ribbons */}
      <motion.div
        aria-hidden="true"
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
        animate={textRevealed ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.9, ease: DECEL_EASE }}
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <svg
          viewBox="0 0 1440 520"
          fill="none"
          preserveAspectRatio="none"
          className="absolute bottom-[10%] left-0 w-full h-[54%] opacity-45"
        >
          {Array.from({ length: 14 }).map((_, i) => {
            const offset = i * 7;
            const yStart = 290 + offset * 0.65;
            const c1y = 140 + offset * 1.4;
            const c2y = 390 - offset * 1.2;
            const yEnd = 220 + offset * 0.85;
            return (
              <path
                key={i}
                d={`M -40 ${yStart} C 320 ${c1y}, 660 ${c2y}, 1020 ${
                  250 + offset * 0.5
                } C 1220 ${190 + offset * 1.1}, 1360 ${240 - offset * 0.6}, 1480 ${yEnd}`}
                stroke={i % 3 === 0 ? "#7DD3FC" : "#0096D6"}
                strokeOpacity={0.08 + (i % 4) * 0.018}
                strokeWidth="1"
              />
            );
          })}
        </svg>
      </motion.div>

      {/* Main Content Container */}
      <div className="relative mx-auto w-full max-w-7xl px-6 sm:px-10 lg:px-16">
        <div className="relative flex flex-col justify-center min-h-[68vh] lg:min-h-[74vh] pt-4 sm:pt-8">
          {/* Z-10: Two-Line Display Headline Layer positioned intentionally BELOW the Robot Z-20 layer */}
          <motion.div
            style={{
              y: textY,
              x: shouldReduceMotion ? 0 : headlineShiftX,
              translateY: shouldReduceMotion ? 0 : headlineShiftY,
            }}
            className="relative z-10 w-full max-w-none select-none pointer-events-none"
          >
            <h1 className="font-display font-bold tracking-[-0.03em] text-[#F4F7FA] text-[clamp(1.85rem,4.95vw,4.9rem)] leading-[1.06] drop-shadow-[0_10px_28px_rgba(0,8,20,0.45)]">
              <span className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={
                    shouldReduceMotion
                      ? { clipPath: "inset(0 0% 0 0)", filter: "blur(0px)", opacity: 1 }
                      : { clipPath: "inset(0 100% 0 0)", filter: "blur(6px)", opacity: 0.2 }
                  }
                  animate={
                    textRevealed
                      ? { clipPath: "inset(0 0% 0 0)", filter: "blur(0px)", opacity: 1 }
                      : { clipPath: "inset(0 100% 0 0)", filter: "blur(6px)", opacity: 0.2 }
                  }
                  transition={{ duration: 0.78, ease: DECEL_EASE }}
                >
                  Shaping{" "}
                  {/* Subtle silk-light specular reflection only on semantic emphasis word "Intelligence" */}
                  <motion.span
                    className="inline-block"
                    style={
                      shouldReduceMotion
                        ? { color: "#F4F7FA" }
                        : {
                            backgroundImage:
                              "linear-gradient(108deg, #F4F7FA 0%, #F4F7FA 42%, #BAE6FD 50%, #F4F7FA 58%, #F4F7FA 100%)",
                            backgroundSize: "240% 100%",
                            WebkitBackgroundClip: "text",
                            backgroundClip: "text",
                            color: "transparent",
                          }
                    }
                    animate={
                      shouldReduceMotion || !textRevealed
                        ? undefined
                        : { backgroundPosition: ["160% 0%", "-160% 0%"] }
                    }
                    transition={{
                      duration: 8.0,
                      repeat: Infinity,
                      ease: [0.45, 0, 0.55, 1],
                    }}
                  >
                    Intelligence,
                  </motion.span>
                </motion.span>
              </span>

              <span className="block overflow-hidden sm:whitespace-nowrap">
                <motion.span
                  className="block"
                  initial={
                    shouldReduceMotion
                      ? { clipPath: "inset(0 0% 0 0)", filter: "blur(0px)", opacity: 1 }
                      : { clipPath: "inset(0 100% 0 0)", filter: "blur(6px)", opacity: 0.2 }
                  }
                  animate={
                    textRevealed
                      ? { clipPath: "inset(0 0% 0 0)", filter: "blur(0px)", opacity: 1 }
                      : { clipPath: "inset(0 100% 0 0)", filter: "blur(6px)", opacity: 0.2 }
                  }
                  transition={{ duration: 0.82, delay: 0.1, ease: DECEL_EASE }}
                >
                  Machines Inspired by{" "}
                  {/* Primary luminous silk reflection sweeping smoothly across italicized "Nature." */}
                  <motion.span
                    className="italic font-semibold inline-block"
                    style={
                      shouldReduceMotion
                        ? { color: "#7DD3FC" }
                        : {
                            backgroundImage:
                              "linear-gradient(108deg, #7DD3FC 0%, #7DD3FC 40%, #F8FAFC 50%, #7DD3FC 60%, #7DD3FC 100%)",
                            backgroundSize: "240% 100%",
                            WebkitBackgroundClip: "text",
                            backgroundClip: "text",
                            color: "transparent",
                          }
                    }
                    animate={
                      shouldReduceMotion || !textRevealed
                        ? undefined
                        : { backgroundPosition: ["160% 0%", "-160% 0%"] }
                    }
                    transition={{
                      duration: 8.0,
                      delay: 0.5,
                      repeat: Infinity,
                      ease: [0.45, 0, 0.55, 1],
                    }}
                  >
                    Nature.
                  </motion.span>
                </motion.span>
              </span>
            </h1>
          </motion.div>

          {/* Z-30: Subtitle & CTA Alignment Layer on Left */}
          <motion.div
            style={{ y: textY }}
            className="relative z-30 mt-7 sm:mt-9 max-w-md"
          >
            <motion.div
              initial={
                shouldReduceMotion
                  ? { scaleX: 1, opacity: 1 }
                  : { scaleX: 0, opacity: 0 }
              }
              animate={
                textRevealed
                  ? { scaleX: 1, opacity: 1 }
                  : { scaleX: 0, opacity: 0 }
              }
              transition={{ duration: 0.52, delay: 0.16, ease: DECEL_EASE }}
              className="w-10 h-[2.5px] bg-[#F26419] rounded-full mb-5 origin-left"
            />

            <motion.p
              initial={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: 16, filter: "blur(4px)" }
              }
              animate={
                textRevealed
                  ? { opacity: 1, y: 0, filter: "blur(0px)" }
                  : { opacity: 0, y: 16, filter: "blur(4px)" }
              }
              transition={{ duration: 0.65, delay: 0.22, ease: DECEL_EASE }}
              className="font-body font-light text-[15px] sm:text-base leading-[1.75] text-[#CBD5E1]"
            >
              Robots that adapt, medical AI that learns, and smart systems built
              for people.
            </motion.p>

            <motion.div
              initial={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: 14, filter: "blur(4px)" }
              }
              animate={
                textRevealed
                  ? { opacity: 1, y: 0, filter: "blur(0px)" }
                  : { opacity: 0, y: 14, filter: "blur(4px)" }
              }
              transition={{ duration: 0.65, delay: 0.3, ease: DECEL_EASE }}
              className={`mt-8 flex flex-wrap items-center gap-4 ${
                textRevealed ? "pointer-events-auto" : "pointer-events-none"
              }`}
            >
              <Button
                variant="accent"
                size="lg"
                onClick={() => scrollToSection("#projects")}
                className="px-7"
              >
                Explore Chapter →
              </Button>

              <a
                href="#events"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("#events");
                }}
                className="inline-flex items-center gap-1.5 font-body text-sm text-[#CBD5E1] hover:text-white px-4 py-2.5 rounded-full border border-white/10 hover:border-[#7DD3FC]/40 bg-white/[0.03] hover:bg-white/[0.1] hover:backdrop-blur-md hover:shadow-[inset_0_1px_1px_rgba(255,255,255,0.35),0_8px_22px_rgba(0,150,214,0.22)] active:scale-[0.97] transition-all duration-200 group"
              >
                <span>Upcoming Events</span>
                <span className="text-[#7DD3FC] inline-block transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  ↗
                </span>
              </a>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Z-20: Studio Robot Layer (Slides Center -> Taps Screen -> Glides Right Over Text!) + Phantom Drone */}
      <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
        <motion.div
          style={{ y: robotY }}
          className="absolute right-[-18%] sm:right-[-7%] md:right-[-5%] lg:right-[-3.5%] xl:right-[-2.5%] bottom-[-13%] sm:bottom-[-15%] lg:bottom-[-16.5%] xl:bottom-[-16.5%] w-[90vw] max-w-[440px] sm:max-w-none sm:w-[560px] md:w-[min(620px,80vh)] lg:w-[min(680px,82vh)] xl:w-[min(745px,83vh)] aspect-[3/4]"
        >
          <motion.div
            className="relative w-full h-full"
            initial={
              shouldReduceMotion
                ? { x: "0vw", opacity: 1 }
                : { x: "58vw", opacity: 0 }
            }
            animate={{ x: robotTranslateX, opacity: robotOpacity }}
            transition={
              robotStage === "entering"
                ? { duration: 0.78, ease: DECEL_EASE }
                : robotStage === "settling"
                ? { type: "spring", stiffness: 92, damping: 21, mass: 1.0 }
                : { duration: 0.45, ease: DECEL_EASE }
            }
          >
            <HeroRobotSVG
              reducedMotion={shouldReduceMotion}
              tapTrigger={
                robotStage === "tapping" ||
                robotStage === "settling" ||
                robotStage === "settled"
              }
              onTapComplete={handleTapImpact}
            />

            {/* Instant Luminous Liquid Screen-Tap Impact Ripple aligned precisely to struck fingertip */}
            <AnimatePresence>
              {showTapRipple && !shouldReduceMotion && (
                <motion.div
                  key="tap-impact"
                  style={{ left: "3.2%", top: "42.2%" }}
                  initial={{ opacity: 1 }}
                  animate={{ opacity: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.85, ease: "easeOut" }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none"
                >
                  <motion.span
                    initial={{ scale: 0.25, opacity: 1 }}
                    animate={{ scale: 4.1, opacity: 0 }}
                    transition={{ duration: 0.68, ease: DECEL_EASE }}
                    className="block w-16 h-16 rounded-full border-2 border-[#7DD3FC] shadow-[0_0_32px_rgba(125,211,252,0.75)]"
                  />
                  <motion.span
                    initial={{ scale: 0.2, opacity: 0.9 }}
                    animate={{ scale: 2.7, opacity: 0 }}
                    transition={{
                      duration: 0.52,
                      delay: 0.04,
                      ease: DECEL_EASE,
                    }}
                    className="absolute inset-0 rounded-full border border-[#F26419]/85"
                  />
                  <motion.span
                    initial={{ scale: 1.1, opacity: 1 }}
                    animate={{ scale: 0, opacity: 0 }}
                    transition={{ duration: 0.32, ease: "easeOut" }}
                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-[#7DD3FC] blur-[2px]"
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>

        {/* Spinning-Rotor White DJI Phantom Drone hovering smoothly beneath the robot forearm */}
        <motion.div
          style={{ y: droneY, x: droneX }}
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={textRevealed ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.78, delay: 0.16, ease: DECEL_EASE }}
          className="hidden sm:block absolute right-[29%] md:right-[31.5%] lg:right-[33%] bottom-[8.5%] w-[215px] md:w-[255px] lg:w-[295px] aspect-[735/395]"
        >
          <HeroDroneSVG reducedMotion={shouldReduceMotion} />
        </motion.div>
      </div>
    </section>
  );
}
