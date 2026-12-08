import { motion } from "framer-motion";

interface LogoProps {
  className?: string;
}

/**
 * Official IEEE Master Brand Emblem & Wordmark rendered cleanly for dark canvas:
 * concave-waist kite diamond, internal double border ring, Franklin torque
 * arrow + orbital loop, and condensed geometric IEEE lettering.
 */
export function IeeeMasterLogo({
  className = "h-7 w-auto",
  compact = false,
}: LogoProps & { compact?: boolean }) {
  return (
    <svg
      viewBox={compact ? "0 0 64 64" : "0 0 212 64"}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label={compact ? "IEEE Emblem" : "IEEE Master Brand"}
    >
      {/* Authentic IEEE kite diamond silhouette */}
      <path
        d="M32 3C37 21 43 27 61 32C43 37 37 43 32 61C27 43 21 37 3 32C21 27 27 21 32 3Z"
        fill="#00629B"
        stroke="#7DD3FC"
        strokeOpacity="0.65"
        strokeWidth="1.5"
      />
      {/* Inner crisp diamond frame */}
      <path
        d="M32 10.5C35.8 23.2 40.8 28.2 53.5 32C40.8 35.8 35.8 40.8 32 53.5C28.2 40.8 23.2 35.8 10.5 32C23.2 28.2 28.2 23.2 32 10.5Z"
        stroke="#F4F7FA"
        strokeOpacity="0.95"
        strokeWidth="1.8"
        fill="none"
      />
      {/* Vertical shaft & arrowhead */}
      <path
        d="M32 16L36.5 25.2H33.7V46H30.3V25.2H27.5L32 16Z"
        fill="#F4F7FA"
      />
      {/* Horizontal orbital torque loop */}
      <path
        d="M21 31.2C19.8 34.6 25.2 37.5 33 37.5C40.8 37.5 44.8 34.8 43.5 31.5C42.4 29 38.8 27.9 35.5 27.9"
        stroke="#F4F7FA"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />
      <path d="M38.2 25.6L34.3 28L38.4 30.2Z" fill="#F4F7FA" />

      {!compact && (
        <g fill="#F4F7FA">
          <rect x="76" y="13" width="11.5" height="38" rx="1" />
          <path d="M97 13H127V21.5H108.5V27.6H124.5V35.6H108.5V42.5H127V51H97V13Z" />
          <path d="M136 13H166V21.5H147.5V27.6H163.5V35.6H147.5V42.5H166V51H136V13Z" />
          <path d="M175 13H205V21.5H186.5V27.6H202.5V35.6H186.5V42.5H205V51H175V13Z" />
        </g>
      )}
    </svg>
  );
}

/**
 * Official IEEE Computational Intelligence Society (CIS) Emblem:
 * Tilted upper-right cyan egg orb embraced by an asymmetric tapered crescent swoosh.
 */
export function CisEmblemSvg({ className = "w-8 h-8" }: LogoProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="IEEE Computational Intelligence Society Emblem"
    >
      {/* Upper-right tilted oval orb */}
      <ellipse
        cx="63"
        cy="28"
        rx="19"
        ry="25.5"
        transform="rotate(-7 63 28)"
        fill="#16AEE5"
      />
      {/* Embracing asymmetric tapered cyan crescent touching at upper-left cusp */}
      <path
        d="M44.5 23.5C30 14.5 11.5 18.5 7.2 40.5C3.2 61.5 16.5 84.5 46.5 91.2C63.5 95 79.5 92.2 89.5 87.5L83.5 53.5C69.5 59.5 44.5 60.2 33.8 48.2C27.5 41.2 30.8 27.5 44.5 23.5Z"
        fill="#16AEE5"
      />
    </svg>
  );
}

/**
 * Multi-beat choreographed falling-dot CIS emblem construction:
 * 1) "drop": Glowing cyan seed particle falls to center (50, 50), compresses & emits interference rings
 * 2) "bloom": Dot arcs up-right into tilted CIS orb while calligraphic stroke draws & fills the embracing crescent
 * 3) "lockup": Crisp finalized mark sits beside IEEE Computational Intelligence Society® typography
 */
export function CisEmblemIntroAnimation({
  phase,
}: {
  phase: "drop" | "bloom" | "lockup";
}) {
  const isForming = phase === "bloom" || phase === "lockup";

  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full overflow-visible"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="cisSeedGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F0F9FF" stopOpacity="1" />
          <stop offset="35%" stopColor="#38BDF8" stopOpacity="0.95" />
          <stop offset="70%" stopColor="#0284C7" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#001B3A" stopOpacity="0" />
        </radialGradient>

        <linearGradient id="cisCrescentGrad" x1="10%" y1="15%" x2="90%" y2="90%">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="55%" stopColor="#16AEE5" />
          <stop offset="100%" stopColor="#0096D6" />
        </linearGradient>

        {/* Progressive sweep clip anchored on cusp where dot connects to crescent */}
        <clipPath id="cisCrescentSweepClip">
          <motion.circle
            cx="40"
            cy="24"
            initial={{ r: 0 }}
            animate={isForming ? { r: 96 } : { r: 0 }}
            transition={{
              duration: 0.72,
              delay: 0.14,
              ease: [0.22, 1, 0.36, 1],
            }}
          />
        </clipPath>
      </defs>

      {/* Landing ripple rings expanding outward from center drop target (50, 50) */}
      <motion.circle
        cx="50"
        cy="50"
        r="14"
        stroke="#7DD3FC"
        strokeWidth="1.6"
        initial={{ scale: 0.25, opacity: 0 }}
        animate={{ scale: [0.25, 2.8, 3.8], opacity: [0, 0.85, 0] }}
        transition={{ duration: 0.85, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformOrigin: "50px 50px" }}
      />
      <motion.circle
        cx="50"
        cy="50"
        r="10"
        stroke="#16AEE5"
        strokeWidth="1.25"
        initial={{ scale: 0.2, opacity: 0 }}
        animate={{ scale: [0.2, 2.0, 2.9], opacity: [0, 0.95, 0] }}
        transition={{ duration: 0.75, delay: 0.48, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformOrigin: "50px 50px" }}
      />

      {/* Calligraphic centerline stroke drawing smoothly along the crescent spine during bloom */}
      <motion.path
        d="M44 24 C23 19, 14 36, 17 56 C21 76, 52 80, 84 71"
        stroke="#7DD3FC"
        strokeWidth="4.5"
        strokeLinecap="round"
        fill="none"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={
          isForming
            ? { pathLength: [0, 1], opacity: [0, 0.95, 0] }
            : { pathLength: 0, opacity: 0 }
        }
        transition={{
          duration: 0.78,
          delay: 0.08,
          times: [0, 0.75, 1],
          ease: [0.22, 1, 0.36, 1],
        }}
      />

      {/* Solid tapered CIS Crescent revealed smoothly inside sweep + subtle scale elasticity */}
      <g clipPath="url(#cisCrescentSweepClip)">
        <motion.path
          d="M44.5 23.5C30 14.5 11.5 18.5 7.2 40.5C3.2 61.5 16.5 84.5 46.5 91.2C63.5 95 79.5 92.2 89.5 87.5L83.5 53.5C69.5 59.5 44.5 60.2 33.8 48.2C27.5 41.2 30.8 27.5 44.5 23.5Z"
          fill="url(#cisCrescentGrad)"
          initial={{ scale: 0.88, opacity: 0 }}
          animate={
            isForming
              ? { scale: 1, opacity: 1 }
              : { scale: 0.88, opacity: 0 }
          }
          transition={{
            type: "spring",
            stiffness: 190,
            damping: 22,
            delay: 0.14,
          }}
          style={{ transformOrigin: "44px 32px" }}
        />
      </g>

      {/* Hero Seed Particle: falls to exact center (50,50) -> bounces -> glides & morphs to CIS orb (63,28) */}
      <motion.g
        initial={{ x: -13, y: -195, scaleX: 0.3, scaleY: 0.48, opacity: 0 }}
        animate={
          phase === "drop"
            ? {
                x: -13,
                y: [-195, 26, 14, 22],
                scaleX: [0.28, 0.48, 0.36, 0.38],
                scaleY: [0.5, 0.24, 0.42, 0.38],
                opacity: [0, 1, 1, 1],
              }
            : {
                x: 0,
                y: 0,
                scaleX: 1,
                scaleY: 1,
                opacity: 1,
              }
        }
        transition={
          phase === "drop"
            ? {
                duration: 0.66,
                times: [0, 0.62, 0.82, 1],
                ease: [0.22, 1, 0.36, 1],
              }
            : {
                type: "spring",
                stiffness: 190,
                damping: 20,
                mass: 0.9,
              }
        }
        style={{ transformOrigin: "63px 28px" }}
      >
        {/* Outer atmospheric bloom around particle during drop */}
        <circle
          cx="63"
          cy="28"
          r="28"
          fill="url(#cisSeedGlow)"
          opacity={isForming ? 0.18 : 0.95}
        />
        <ellipse
          cx="63"
          cy="28"
          rx="19"
          ry="25.5"
          transform="rotate(-7 63 28)"
          fill="#16AEE5"
        />
      </motion.g>
    </svg>
  );
}
