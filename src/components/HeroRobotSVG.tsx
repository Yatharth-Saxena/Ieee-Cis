import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

interface HeroRobotSVGProps {
  reducedMotion: boolean;
  /** Fires the tactile screen-tap micro-impulse when true (e.g. once centered). */
  tapTrigger?: boolean;
  onTapComplete?: () => void;
}

/**
 * Seamless 4-DOF articulated studio robot rig built from contour-split,
 * edge-decontaminated photorealistic layers extracted from the studio render,
 * featuring concentric joint overlap (elbow axle, spherical wrist ball,
 * tucked index knuckle, neck spine), brushed-metal chest reconstruction,
 * Motion.dev multi-stiffness cursor springs, and dual-optic lens tracking.
 */
export function HeroRobotSVG({
  reducedMotion,
  tapTrigger = true,
  onTapComplete,
}: HeroRobotSVGProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [armPhase, setArmPhase] = useState<"poised" | "tapping" | "settled">(
    reducedMotion ? "settled" : "poised"
  );

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  // Motion.dev calibrated springs per joint mass & damping
  const smoothX = useSpring(pointerX, { stiffness: 75, damping: 24, mass: 1 });
  const smoothY = useSpring(pointerY, { stiffness: 75, damping: 24, mass: 1 });
  const wristSpringY = useSpring(pointerY, {
    stiffness: 135,
    damping: 22,
    mass: 0.7,
  });

  // Safe zero-seam articulation ranges matching verified layer overlap envelopes
  const headPointerRot = useTransform(smoothX, [-1, 1], [-1.9, 1.9]);
  const headPointerY = useTransform(smoothY, [-1, 1], [-2.2, 2.2]);
  const opticTrackX = useTransform(smoothX, [-1, 1], [-2.4, 2.4]);
  const opticTrackY = useTransform(smoothY, [-1, 1], [-1.8, 1.8]);

  const torsoBreathingRot = useTransform(smoothY, [-1, 1], [-0.55, 0.55]);
  const armPointerRot = useTransform(smoothY, [-1, 1], [2.1, -1.1]);
  const wristPointerRot = useTransform(wristSpringY, [-1, 1], [2.4, -2.1]);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
      const ny = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1;
      pointerX.set(Math.max(-1, Math.min(1, nx)));
      pointerY.set(Math.max(-1, Math.min(1, ny)));
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [pointerX, pointerY]);

  useEffect(() => {
    if (reducedMotion) {
      setArmPhase("settled");
      return;
    }
    if (!tapTrigger) {
      setArmPhase("poised");
      return;
    }
    setArmPhase("tapping");
    // Fires onTapComplete right as the downward strike connects (~180ms)
    const impactTimer = window.setTimeout(() => {
      onTapComplete?.();
    }, 180);
    const settleTimer = window.setTimeout(() => {
      setArmPhase("settled");
    }, 780);
    return () => {
      window.clearTimeout(impactTimer);
      window.clearTimeout(settleTimer);
    };
  }, [reducedMotion, tapTrigger, onTapComplete]);

  const isSettled = armPhase === "settled";

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full select-none"
      style={{
        filter:
          "drop-shadow(-14px 8px 32px rgba(0, 8, 22, 0.72)) drop-shadow(-10px 6px 24px rgba(0, 150, 214, 0.25))",
      }}
    >
      <svg
        viewBox="0 0 768 1024"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full overflow-visible"
        role="img"
        aria-label="Brushed titanium humanoid assistive robot reaching toward the interface"
      >
        <defs>
          <radialGradient id="opticCoreGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#E0F2FE" stopOpacity="0.9" />
            <stop offset="45%" stopColor="#38BDF8" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#0284C7" stopOpacity="0" />
          </radialGradient>

          <clipPath id="leftLensClip">
            <circle cx="368" cy="256" r="14" />
          </clipPath>
          <clipPath id="rightLensClip">
            <circle cx="448" cy="256" r="16" />
          </clipPath>
        </defs>

        {/* LAYER 1: TORSO, COLLAR, RIBBED NECK & BICEP CASING */}
        <motion.g
          style={{
            transformOrigin: "540px 680px",
            rotate: reducedMotion || !isSettled ? 0 : torsoBreathingRot,
          }}
        >
          <image
            href="/assets/robot/torso-shoulder.png"
            x="0"
            y="0"
            width="768"
            height="1024"
            preserveAspectRatio="xMidYMid meet"
          />
        </motion.g>

        {/* LAYER 2: HIERARCHICAL ARM RIG — Elbow -> Wrist -> Index Knuckle -> Palm */}
        <motion.g
          style={{
            transformOrigin: "518px 836px",
            rotate: reducedMotion || !isSettled ? 0 : armPointerRot,
          }}
        >
          <motion.g
            style={{ transformOrigin: "518px 836px" }}
            animate={
              reducedMotion
                ? undefined
                : armPhase === "poised"
                ? { rotate: 0 }
                : armPhase === "tapping"
                ? { rotate: [0, -1.35, -1.35, 0] }
                : { rotate: [0, 1.15, 0.2, 0] }
            }
            transition={
              armPhase === "tapping"
                ? {
                    duration: 0.72,
                    times: [0, 0.25, 0.56, 1],
                    ease: [0.22, 1, 0.36, 1],
                  }
                : armPhase === "settled"
                ? {
                    duration: 6.4,
                    repeat: Infinity,
                    ease: [0.42, 0, 0.58, 1],
                  }
                : { duration: 0.2 }
            }
          >
            <image
              href="/assets/robot/forearm.png"
              x="0"
              y="0"
              width="768"
              height="1024"
              preserveAspectRatio="xMidYMid meet"
            />

            {/* Nested Spherical Wrist Pivot (304, 576) */}
            <motion.g
              style={{
                transformOrigin: "304px 576px",
                rotate: reducedMotion || !isSettled ? 0 : wristPointerRot,
              }}
            >
              <motion.g
                style={{ transformOrigin: "304px 576px" }}
                animate={
                  reducedMotion
                    ? undefined
                    : armPhase === "poised"
                    ? { rotate: 0 }
                    : armPhase === "tapping"
                    ? { rotate: [0, -2.2, -2.2, 0] }
                    : { rotate: [0, -1.1, 0.4, 0] }
                }
                transition={
                  armPhase === "tapping"
                    ? {
                        duration: 0.72,
                        times: [0, 0.25, 0.56, 1],
                        ease: [0.22, 1, 0.36, 1],
                      }
                    : armPhase === "settled"
                    ? {
                        duration: 5.8,
                        repeat: Infinity,
                        ease: [0.42, 0, 0.58, 1],
                      }
                    : { duration: 0.2 }
                }
              >
                {/* Index Digit tucked cleanly behind hand dorsal armor at (196, 444) */}
                <motion.g
                  style={{ transformOrigin: "196px 444px" }}
                  animate={
                    reducedMotion
                      ? undefined
                      : armPhase === "poised"
                      ? { rotate: 0 }
                      : armPhase === "tapping"
                      ? { rotate: [0, -2.25, -2.25, 0] }
                      : { rotate: [0, 1.35, -0.35, 0] }
                  }
                  transition={
                    armPhase === "tapping"
                      ? {
                          duration: 0.72,
                          times: [0, 0.25, 0.56, 1],
                          ease: [0.22, 1, 0.36, 1],
                        }
                      : armPhase === "settled"
                      ? {
                          duration: 4.9,
                          repeat: Infinity,
                          ease: [0.42, 0, 0.58, 1],
                        }
                      : { duration: 0.2 }
                  }
                >
                  <image
                    href="/assets/robot/index-finger.png"
                    x="0"
                    y="0"
                    width="768"
                    height="1024"
                    preserveAspectRatio="xMidYMid meet"
                  />
                </motion.g>

                <image
                  href="/assets/robot/hand-palm.png"
                  x="0"
                  y="0"
                  width="768"
                  height="1024"
                  preserveAspectRatio="xMidYMid meet"
                />
              </motion.g>
            </motion.g>
          </motion.g>
        </motion.g>

        {/* LAYER 3: ARTICULATED HEAD + DUAL-OPTIC CURSOR GLINTS */}
        <motion.g
          style={{
            transformOrigin: "490px 418px",
            rotate: reducedMotion || !isSettled ? 0 : headPointerRot,
            y: reducedMotion || !isSettled ? 0 : headPointerY,
          }}
        >
          <motion.g
            style={{ transformOrigin: "490px 418px" }}
            animate={
              reducedMotion
                ? undefined
                : armPhase === "poised"
                ? { rotate: 0 }
                : armPhase === "tapping"
                ? { rotate: [0, 1.0, -1.1, 0] }
                : { rotate: [0, -0.8, 0.45, 0] }
            }
            transition={
              armPhase === "tapping"
                ? {
                    duration: 0.72,
                    times: [0, 0.22, 0.48, 1],
                    ease: [0.22, 1, 0.36, 1],
                  }
                : armPhase === "settled"
                ? {
                    duration: 7.2,
                    repeat: Infinity,
                    ease: [0.42, 0, 0.58, 1],
                  }
                : { duration: 0.2 }
            }
          >
            <image
              href="/assets/robot/head.png"
              x="0"
              y="0"
              width="768"
              height="1024"
              preserveAspectRatio="xMidYMid meet"
            />

            {/* Subtle optical micro-glints locked cleanly inside left & right camera apertures */}
            <g clipPath="url(#leftLensClip)" opacity={reducedMotion ? 0.55 : 0.75}>
              <motion.g
                style={{
                  x: reducedMotion ? 0 : opticTrackX,
                  y: reducedMotion ? 0 : opticTrackY,
                }}
              >
                <circle cx="368" cy="256" r="6" fill="url(#opticCoreGlow)" />
                <circle cx="364" cy="252" r="1.4" fill="#F0F9FF" opacity="0.88" />
              </motion.g>
            </g>
            <g clipPath="url(#rightLensClip)" opacity={reducedMotion ? 0.6 : 0.8}>
              <motion.g
                style={{
                  x: reducedMotion ? 0 : opticTrackX,
                  y: reducedMotion ? 0 : opticTrackY,
                }}
              >
                <circle cx="448" cy="256" r="7" fill="url(#opticCoreGlow)" />
                <circle cx="443" cy="251" r="1.6" fill="#F0F9FF" opacity="0.92" />
              </motion.g>
            </g>
          </motion.g>
        </motion.g>
      </svg>
    </div>
  );
}
