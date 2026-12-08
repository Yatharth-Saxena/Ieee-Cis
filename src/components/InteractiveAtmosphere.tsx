import { useEffect, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";

/**
 * 1:1 Seamless Animated Midnight-Navy Woven Silk Cloth + Concept B Cursor:
 * - Renders the 1080x1080 periodic silk textile tile at exact 1:1 resolution
 *   (zero blur) and translates seamlessly perpendicular to the 45° wave crests
 *   (`x: 0 -> +1080px`, `y: 0 -> -1080px`) in a continuous, unbroken GPU loop.
 * - Replaces the OS cursor cleanly across desktop mouse/trackpad devices with
 *   a 0px-offset fixed architectural needle arrow and soft trailing sapphire halo.
 */
export function InteractiveAtmosphere() {
  const shouldReduceMotion = !!useReducedMotion();
  const [cursorEnabled, setCursorEnabled] = useState(false);
  const [cursorVisible, setCursorVisible] = useState(false);
  const [hoverMode, setHoverMode] = useState<"default" | "action" | "text">(
    "default"
  );
  const [isPressed, setIsPressed] = useState(false);

  // Instant 1:1 coordinates locked directly to pointer clientX / clientY
  const tipX = useMotionValue(-300);
  const tipY = useMotionValue(-300);

  // Tight, responsive soft trailing halo
  const haloX = useSpring(tipX, { stiffness: 520, damping: 32, mass: 0.35 });
  const haloY = useSpring(tipY, { stiffness: 520, damping: 32, mass: 0.35 });

  useEffect(() => {
    if (shouldReduceMotion) return;

    const anyFine = window.matchMedia("(any-pointer: fine)").matches;
    if (anyFine) {
      setCursorEnabled(true);
      document.documentElement.classList.add("precision-cursor");
    }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") {
        setCursorEnabled(false);
        document.documentElement.classList.remove("precision-cursor");
        return;
      }

      if (!document.documentElement.classList.contains("precision-cursor")) {
        setCursorEnabled(true);
        document.documentElement.classList.add("precision-cursor");
      }

      tipX.set(e.clientX);
      tipY.set(e.clientY);
      setCursorVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      if (target.closest("input, textarea, select, [contenteditable='true']")) {
        setHoverMode("text");
        return;
      }

      if (
        target.closest(
          'a, button, [role="button"], [data-cursor-label], [data-interactive="true"]'
        )
      ) {
        setHoverMode("action");
        return;
      }

      setHoverMode("default");
    };

    const onLeave = () => setCursorVisible(false);
    const onDown = () => setIsPressed(true);
    const onUp = () => setIsPressed(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });

    return () => {
      document.documentElement.classList.remove("precision-cursor");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, [tipX, tipY, shouldReduceMotion]);

  return (
    <>
      {/* Fixed 1:1 Crisp Woven Silk Canvas looping seamlessly from top-right -> bottom-left */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#000B1A]"
      >
        <motion.div
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  x: [0, -1080],
                  y: [0, 1080],
                }
          }
          transition={
            shouldReduceMotion
              ? undefined
              : {
                  duration: 22,
                  repeat: Infinity,
                  ease: "linear",
                }
          }
          style={{
            position: "absolute",
            top: "-1080px",
            left: 0,
            width: "calc(100vw + 1080px)",
            height: "calc(100vh + 1080px)",
            backgroundImage: 'url("/assets/bg-midnight-silk.png")',
            backgroundSize: "1080px 1080px",
            backgroundPosition: "top left",
            backgroundRepeat: "repeat",
            willChange: "transform",
            backfaceVisibility: "hidden",
          }}
        />
      </div>

      {/* Concept B Replacement Cursor: 0px-offset fixed editorial needle + soft borderless halo */}
      {cursorEnabled && !shouldReduceMotion && (
        <>
          <motion.div
            aria-hidden="true"
            style={{ x: haloX, y: haloY }}
            animate={{
              opacity: cursorVisible && hoverMode !== "text" ? 1 : 0,
              scale: isPressed ? 0.78 : hoverMode === "action" ? 1.45 : 1,
            }}
            transition={{
              opacity: { duration: 0.14 },
              scale: { type: "spring", stiffness: 360, damping: 24 },
            }}
            className="pointer-events-none fixed top-0 left-0 z-[9998] -ml-[24px] -mt-[24px] w-12 h-12 rounded-full"
          >
            <div
              className="w-full h-full rounded-full transition-colors duration-150"
              style={{
                background:
                  hoverMode === "action"
                    ? "radial-gradient(circle, rgba(255,255,255,0.28) 0%, rgba(125,211,252,0.18) 46%, transparent 72%)"
                    : "radial-gradient(circle, rgba(125,211,252,0.24) 0%, rgba(0,150,214,0.08) 46%, transparent 70%)",
              }}
            />
          </motion.div>

          <motion.div
            aria-hidden="true"
            style={{ x: tipX, y: tipY }}
            animate={{
              opacity: cursorVisible && hoverMode !== "text" ? 1 : 0,
              scale: isPressed ? 0.86 : hoverMode === "action" ? 1.12 : 1,
            }}
            transition={{
              opacity: { duration: 0.1 },
              scale: { type: "spring", stiffness: 480, damping: 28 },
            }}
            className="pointer-events-none fixed top-0 left-0 z-[9999] -ml-[2px] -mt-[2px] w-6 h-6"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="w-full h-full drop-shadow-[0_2px_6px_rgba(0,6,18,0.85)]"
            >
              <path
                d="M2 2L18 10.6L10.6 12.9L7.9 20.5L2 2Z"
                fill={hoverMode === "action" ? "#7DD3FC" : "#F8FAFC"}
                stroke="#00142D"
                strokeWidth="1.3"
                strokeLinejoin="round"
              />
            </svg>
          </motion.div>
        </>
      )}
    </>
  );
}
