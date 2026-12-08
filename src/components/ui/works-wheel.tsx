import { useEffect, useRef, useState, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { FocusItem } from "@/data/chapter-data";

interface WorksWheelProps {
  items: FocusItem[];
  onExploreItem?: (item: FocusItem) => void;
}

const EASE = 0.12;
const SETTLE_DELAY_MS = 140;
const STEP_DEG = 34;

function clamp(val: number, min: number, max: number) {
  return Math.max(min, Math.min(max, val));
}

export function WorksWheel({ items, onExploreItem }: WorksWheelProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const targetTurnRef = useRef(0);
  const currentTurnRef = useRef(0);
  const settleTimerRef = useRef<number | null>(null);
  const rafIdRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);
  const isDraggingRef = useRef(false);
  const dragStartYRef = useRef(0);
  const dragStartTurnRef = useRef(0);

  const [turn, setTurn] = useState(0);
  const [viewport, setViewport] = useState({ w: 1280, h: 800 });

  const totalItems = items.length;

  // Responsive card dimensions
  useEffect(() => {
    const update = () => {
      setViewport({ w: window.innerWidth, h: window.innerHeight });
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const cardW = clamp(viewport.w * 0.28, 250, 400);
  const cardH = Math.round(cardW * 0.66); // ~16:10.5 proportions matching video
  const ringR = clamp(Math.min(viewport.w, viewport.h) * 0.31, 145, 255);
  const ringScale = clamp(viewport.w < 640 ? 0.38 : 0.44, 0.36, 0.48);
  const drumR = Math.round(cardH * 1.95);
  const bow = Math.round(cardW * 0.48);
  const perspectivePx = Math.round(2.7 * cardH);

  // On-demand rAF interpolation loop (halts immediately once settled so idle CPU = 0)
  const startLoop = useCallback(() => {
    if (rafIdRef.current !== null) return;
    const tick = () => {
      const target = targetTurnRef.current;
      const cur = currentTurnRef.current;
      const diff = target - cur;
      if (Math.abs(diff) > 0.0004) {
        const next = cur + diff * EASE;
        currentTurnRef.current = next;
        setTurn(next);
        rafIdRef.current = window.requestAnimationFrame(tick);
      } else {
        if (cur !== target) {
          currentTurnRef.current = target;
          setTurn(target);
        }
        rafIdRef.current = null;
      }
    };
    rafIdRef.current = window.requestAnimationFrame(tick);
  }, []);

  // Schedule whole-number settle after user stops scrolling/dragging
  const scheduleSettle = useCallback(() => {
    startLoop();
    if (settleTimerRef.current !== null) {
      window.clearTimeout(settleTimerRef.current);
    }
    settleTimerRef.current = window.setTimeout(() => {
      const snapped = clamp(Math.round(targetTurnRef.current), 0, totalItems);
      targetTurnRef.current = snapped;
      startLoop();
    }, SETTLE_DELAY_MS);
  }, [totalItems, startLoop]);

  useEffect(() => {
    return () => {
      if (rafIdRef.current !== null) {
        window.cancelAnimationFrame(rafIdRef.current);
      }
      if (settleTimerRef.current !== null) {
        window.clearTimeout(settleTimerRef.current);
      }
    };
  }, []);

  // Native non-passive wheel & touch interception when section is engaged
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const isSectionEngaged = () => {
      const rect = el.getBoundingClientRect();
      // Engaged when section spans most of viewport
      return rect.top <= 90 && rect.bottom >= window.innerHeight - 90;
    };

    const onWheel = (e: WheelEvent) => {
      if (!isSectionEngaged()) return;

      const curTarget = targetTurnRef.current;
      const dy = e.deltaY;

      // Release scroll cleanly at boundaries
      if (dy < 0 && curTarget <= 0.01) {
        targetTurnRef.current = 0;
        return;
      }
      if (dy > 0 && curTarget >= totalItems - 0.01) {
        targetTurnRef.current = totalItems;
        return;
      }

      // Snap section cleanly into viewport while scrubbing drum
      const rect = el.getBoundingClientRect();
      if (Math.abs(rect.top) > 4) {
        window.scrollTo({
          top: window.scrollY + rect.top,
          behavior: "auto",
        });
      }

      e.preventDefault();
      const stepDelta = clamp(dy / 420, -0.85, 0.85);
      targetTurnRef.current = clamp(curTarget + stepDelta, 0, totalItems);
      scheduleSettle();
    };

    const onTouchStart = (e: TouchEvent) => {
      if (!isSectionEngaged()) return;
      touchStartYRef.current = e.touches[0].clientY;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (touchStartYRef.current === null || !isSectionEngaged()) return;
      const currentY = e.touches[0].clientY;
      const dy = touchStartYRef.current - currentY;
      const curTarget = targetTurnRef.current;

      if (dy < 0 && curTarget <= 0.01) return;
      if (dy > 0 && curTarget >= totalItems - 0.01) return;

      e.preventDefault();
      touchStartYRef.current = currentY;
      targetTurnRef.current = clamp(curTarget + dy / 240, 0, totalItems);
      scheduleSettle();
    };

    const onTouchEnd = () => {
      touchStartYRef.current = null;
      scheduleSettle();
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    el.addEventListener("touchstart", onTouchStart, { passive: true });
    el.addEventListener("touchmove", onTouchMove, { passive: false });
    el.addEventListener("touchend", onTouchEnd, { passive: true });

    return () => {
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchmove", onTouchMove);
      el.removeEventListener("touchend", onTouchEnd);
    };
  }, [totalItems, scheduleSettle]);

  // Pointer drag support for desktop mouse scrubbing
  const handlePointerDown = (e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest("button, a, ol")) return;
    isDraggingRef.current = true;
    dragStartYRef.current = e.clientY;
    dragStartTurnRef.current = targetTurnRef.current;
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDraggingRef.current) return;
    const dy = dragStartYRef.current - e.clientY;
    targetTurnRef.current = clamp(
      dragStartTurnRef.current + dy / 220,
      0,
      totalItems
    );
    scheduleSettle();
  };

  const handlePointerUp = () => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    scheduleSettle();
  };

  const selectTurn = (nextTurn: number) => {
    targetTurnRef.current = clamp(nextTurn, 0, totalItems);
    startLoop();
  };

  // Morph parameter m: 0 = flat 2D circular ring, 1 = vertical 3D bowed drum
  const m = clamp(turn, 0, 1);
  // Active card float (turn = 1 -> item 0, turn = N -> item N-1)
  const activeFloat = Math.max(0, turn - 1);
  const activeIdx = clamp(Math.round(activeFloat), 0, totalItems - 1);
  const activeItem = items[activeIdx];
  const isRingMode = m < 0.35;

  return (
    <section
      id="projects"
      ref={sectionRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
      aria-label="Past Events"
      className="relative h-screen w-full overflow-hidden select-none flex items-center justify-center border-t border-white/10"
    >
      {/* Subtle architectural circular ring guide behind State 0 */}
      <div
        aria-hidden="true"
        style={{
          width: ringR * 2,
          height: ringR * 2,
          opacity: (1 - m) * 0.45,
          transform: `scale(${1 - m * 0.15})`,
        }}
        className="pointer-events-none absolute rounded-full border border-dashed border-[#7DD3FC]/25 transition-none"
      />

      {/* State 0 Center Title: "Past Events" (fades out on first scroll notch) */}
      <div
        style={{
          opacity: clamp(1 - m * 1.45, 0, 1),
          transform: `scale(${1 - m * 0.08})`,
          pointerEvents: m > 0.5 ? "none" : "auto",
        }}
        className="absolute z-20 text-center px-6 cursor-pointer"
        onClick={() => selectTurn(1)}
      >
        <motion.h2
          initial={{ clipPath: "inset(0 0 100% 0)", filter: "blur(5px)", opacity: 0.25 }}
          whileInView={{ clipPath: "inset(0 0 0% 0)", filter: "blur(0px)", opacity: 1 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="font-display font-bold tracking-[-0.03em] text-[#F4F7FA] text-3xl sm:text-4xl lg:text-5xl leading-tight"
        >
          Past
          <br />
          Events
        </motion.h2>
      </div>

      {/* Drum State Left Active Title & Editorial Copy (fades in as m -> 1) */}
      <div
        style={{
          opacity: clamp((m - 0.35) / 0.65, 0, 1),
          transform: `translateY(${(1 - m) * 18}px)`,
          pointerEvents: m < 0.45 ? "none" : "auto",
        }}
        className="absolute left-6 sm:left-[7%] lg:left-[8%] z-30 max-w-xs sm:max-w-sm lg:max-w-[23rem] bottom-8 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={activeItem.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
          >
            <h3 className="font-display font-bold tracking-[-0.03em] text-[#F4F7FA] text-3xl sm:text-4xl lg:text-[2.85rem] leading-[1.08]">
              {activeItem.title}
            </h3>

            <p className="mt-4 font-body font-light text-sm leading-[1.75] text-[#CBD5E1] hidden sm:block">
              {activeItem.subtitle}
            </p>
          </motion.div>
        </AnimatePresence>

        <div className="mt-6">
          <Button
            variant="accent"
            size="sm"
            onClick={() => onExploreItem?.(activeItem)}
            className="px-5 text-xs"
          >
            <span>Explore Research</span>
            <span>→</span>
          </Button>
        </div>
      </div>

      {/* 3D Perspective Stage */}
      <div
        style={{
          perspective: `${perspectivePx}px`,
          transformStyle: "preserve-3d",
        }}
        className="relative w-full h-full flex items-center justify-center pointer-events-none"
      >
        <div
          style={{
            transformStyle: "preserve-3d",
            transform: `translateX(${viewport.w >= 1024 ? m * 48 : 0}px)`,
          }}
          className="relative flex items-center justify-center w-full h-full"
        >
          {items.map((item, i) => {
            const ringAngle = (i * 360) / totalItems;
            const d = i - activeFloat;
            const drumDeg = -d * STEP_DEG;
            const drumRad = (drumDeg * Math.PI) / 180;

            // Hide distant cards cleanly behind drum, while keeping all 6 cards visible in ring mode (m -> 0)
            const absD = Math.abs(d);
            const drumFade = clamp(1 - Math.max(0, absD - 1.35) * 0.65, 0, 1);
            const cardOpacity = clamp((1 - m) + m * drumFade, 0, 1);

            const cardScale = ringScale + (1 - ringScale) * m;
            const latOffset = -m * bow * (1 - Math.cos(drumRad));

            const transform = [
              `translateZ(${-m * drumR}px)`,
              `translateX(${latOffset}px)`,
              `rotateX(${m * drumDeg}deg)`,
              `translateZ(${m * drumR}px)`,
              `rotateZ(${(1 - m) * ringAngle}deg)`,
              `translateY(${-(1 - m) * ringR}px)`,
              `scale(${cardScale})`,
            ].join(" ");

            const isActiveCard = m >= 0.5 && i === activeIdx;

            return (
              <div
                key={item.id}
                data-cursor-label="Explore ↗"
                onClick={() => selectTurn(i + 1)}
                style={{
                  width: cardW,
                  height: cardH,
                  transform,
                  opacity: cardOpacity,
                  transformStyle: "preserve-3d",
                  zIndex: Math.round(100 - absD * 10),
                }}
                className="pointer-events-auto absolute cursor-pointer group"
              >
                {/* Counter-rotate inner face in ring state so cards remain upright */}
                <div
                  style={{
                    transform: `rotateZ(${-(1 - m) * ringAngle}deg)`,
                  }}
                  className={`relative w-full h-full rounded-2xl overflow-hidden bg-[#00132B] border border-white/15 shadow-[0_24px_50px_-12px_rgba(0,0,0,0.65)] transition-all duration-300 ${
                    isActiveCard
                      ? "ring-1 ring-[#7DD3FC]/45 shadow-[0_26px_60px_-10px_rgba(0,8,20,0.85)]"
                      : ""
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    draggable={false}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />

                  {/* Specular Liquid Lens Glass View ↗ pill on active card */}
                  {isActiveCard && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onExploreItem?.(item);
                      }}
                      className="liquid-lens-glass group/lens absolute top-3.5 right-3.5 z-20 inline-flex items-center gap-1 rounded-full px-3 py-1.5 font-body text-[11px] text-[#F4F7FA] hover:text-white opacity-90 group-hover:opacity-100 transition-opacity cursor-pointer"
                    >
                      <span>View</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#7DD3FC]" />
                    </button>
                  )}

                  {/* Subtle bottom gradient scrim with crisp card label */}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#000D1F]/90 via-[#000D1F]/45 to-transparent pt-10 pb-3.5 px-4 flex items-end justify-between gap-2">
                    <span className="font-display font-bold tracking-tight text-[#F4F7FA] text-sm sm:text-base leading-tight">
                      {item.shortTitle}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-[#F26419] shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Right-Aligned Interactive Index List */}
      <motion.nav
        aria-label="Focus Areas Index"
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="hidden md:flex flex-col items-end absolute right-[4%] top-1/2 -translate-y-1/2 z-40"
      >
        <ol className="flex flex-col items-end gap-3 text-right">
          <li>
            <button
              type="button"
              onClick={() => selectTurn(0)}
              className={`group inline-flex items-center gap-2.5 font-body text-xs transition-colors cursor-pointer ${
                isRingMode
                  ? "text-white font-normal"
                  : "text-[#94A3B8] hover:text-white"
              }`}
            >
              <span>Past Events</span>
              <span
                className={`w-1.5 h-1.5 rounded-full transition-all ${
                  isRingMode
                    ? "bg-[#F26419] scale-125 shadow-[0_0_10px_rgba(242,100,25,0.85)]"
                    : "bg-white/25 group-hover:bg-[#7DD3FC]"
                }`}
              />
            </button>
          </li>

          {items.map((item, i) => {
            const active = !isRingMode && i === activeIdx;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => selectTurn(i + 1)}
                  className={`group inline-flex items-center gap-2.5 font-body text-xs transition-colors cursor-pointer ${
                    active
                      ? "text-white font-normal"
                      : "text-[#94A3B8] hover:text-white"
                  }`}
                >
                  <span>{item.shortTitle}</span>
                  <span
                    className={`w-1.5 h-1.5 rounded-full transition-all ${
                      active
                        ? "bg-[#F26419] scale-125 shadow-[0_0_10px_rgba(242,100,25,0.85)]"
                        : "bg-white/25 group-hover:bg-[#7DD3FC]"
                    }`}
                  />
                </button>
              </li>
            );
          })}
        </ol>

        {/* Liquid Lens step navigation arrows */}
        <div className="mt-6 flex items-center gap-2">
          <button
            type="button"
            onClick={() => selectTurn(Math.max(0, Math.round(turn) - 1))}
            disabled={turn <= 0.05}
            aria-label="Previous past event"
            className="liquid-lens-glass w-7 h-7 rounded-full text-[#F4F7FA] hover:text-white disabled:opacity-30 flex items-center justify-center text-xs cursor-pointer transition-all"
          >
            ↑
          </button>
          <button
            type="button"
            onClick={() =>
              selectTurn(Math.min(totalItems, Math.round(turn) + 1))
            }
            disabled={turn >= totalItems - 0.05}
            aria-label="Next past event"
            className="liquid-lens-glass w-7 h-7 rounded-full text-[#F4F7FA] hover:text-white disabled:opacity-30 flex items-center justify-center text-xs cursor-pointer transition-all"
          >
            ↓
          </button>
        </div>
      </motion.nav>

      {/* Mobile Compact Step Controls */}
      <div className="md:hidden absolute bottom-5 right-5 z-40 flex items-center gap-2">
        <button
          type="button"
          onClick={() => selectTurn(Math.max(0, Math.round(turn) - 1))}
          disabled={turn <= 0.05}
          aria-label="Previous past event"
          className="liquid-lens-glass w-9 h-9 rounded-full text-[#F4F7FA] disabled:opacity-30 flex items-center justify-center text-sm"
        >
          ↑
        </button>
        <button
          type="button"
          onClick={() => selectTurn(Math.min(totalItems, Math.round(turn) + 1))}
          disabled={turn >= totalItems - 0.05}
          aria-label="Next past event"
          className="cta-liquid-coral w-9 h-9 rounded-full text-white disabled:opacity-30 flex items-center justify-center text-sm"
        >
          ↓
        </button>
      </div>
    </section>
  );
}
