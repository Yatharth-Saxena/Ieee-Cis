import { motion } from "framer-motion";

interface HeroDroneSVGProps {
  reducedMotion: boolean;
}

interface RotorConfig {
  id: string;
  cx: number;
  cy: number;
  radius: number;
  tiltY: number;
  clockwise: boolean;
  speedSec: number;
}

/**
 * Exact motor axle coordinates measured on `phantom-body.png` (735x395):
 * 3 visible upper motor shafts + subtle peeking rear-left rotor disc edge.
 */
const ROTORS: RotorConfig[] = [
  { id: "front-left", cx: 169, cy: 132.5, radius: 108, tiltY: 0.21, clockwise: true, speedSec: 0.24 },
  { id: "top-front", cx: 411.5, cy: 29.5, radius: 124, tiltY: 0.19, clockwise: false, speedSec: 0.21 },
  { id: "front-right", cx: 564, cy: 131.5, radius: 108, tiltY: 0.21, clockwise: true, speedSec: 0.24 },
];

/**
 * Photorealistic DJI Phantom Quadcopter rig extracted cleanly from the
 * studio render with animated perspective-foreshortened rotor fans,
 * motion-blur discs, navigation LED pulses, and stabilized hover float.
 */
export function HeroDroneSVG({ reducedMotion }: HeroDroneSVGProps) {
  return (
    <motion.div
      animate={
        reducedMotion
          ? undefined
          : {
              y: [0, -7, 1.5, 0],
              rotate: [0, 0.85, -0.55, 0],
            }
      }
      transition={
        reducedMotion
          ? undefined
          : {
              duration: 5.2,
              repeat: Infinity,
              ease: [0.42, 0, 0.58, 1],
            }
      }
      className="relative w-full h-full select-none"
      style={{
        filter:
          "drop-shadow(0 18px 30px rgba(0, 6, 18, 0.72)) drop-shadow(0 4px 16px rgba(56, 189, 248, 0.2))",
      }}
    >
      <svg
        viewBox="0 0 735 395"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full overflow-visible"
        role="img"
        aria-label="Autonomous white DJI Phantom research quadcopter hovering in mid-air"
      >
        <defs>
          {/* High-RPM translucent rotor motion-blur disc */}
          <radialGradient id="phantomRotorDisc" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#E2E8F0" stopOpacity="0.28" />
            <stop offset="52%" stopColor="#F8FAFC" stopOpacity="0.2" />
            <stop offset="86%" stopColor="#94A3B8" stopOpacity="0.34" />
            <stop offset="96%" stopColor="#7DD3FC" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </radialGradient>

          {/* Sculpted white composite blade gradient */}
          <linearGradient id="phantomBladeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F8FAFC" stopOpacity="0.88" />
            <stop offset="55%" stopColor="#CBD5E1" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#94A3B8" stopOpacity="0.25" />
          </linearGradient>

          {/* Subtle LED navigation beacon glows */}
          <radialGradient id="redNavLedGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FF7B7B" stopOpacity="0.85" />
            <stop offset="45%" stopColor="#EF4444" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#EF4444" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="greenNavLedGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#6EE7B7" stopOpacity="0.85" />
            <stop offset="45%" stopColor="#10B981" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Subtly spinning rear-left hidden prop shimmer behind underbelly leg */}
        <g transform="translate(328, 232) scale(1, 0.22)">
          <ellipse cx="0" cy="0" rx="68" ry="68" fill="url(#phantomRotorDisc)" opacity="0.45" />
        </g>

        {/* Extracted checkerboard-free white DJI Phantom fuselage, gimbal & skids */}
        <image
          href="/assets/drone/phantom-body.png"
          x="0"
          y="0"
          width="735"
          height="395"
          preserveAspectRatio="xMidYMid meet"
        />

        {/* Rhythmic Under-Motor Red / Green Navigation LED Pulses */}
        <motion.circle
          cx="171"
          cy="187"
          r="26"
          fill="url(#redNavLedGlow)"
          animate={reducedMotion ? undefined : { opacity: [0.45, 0.9, 0.45], scale: [0.92, 1.08, 0.92] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "171px 187px" }}
        />
        <motion.circle
          cx="413"
          cy="83"
          r="27"
          fill="url(#redNavLedGlow)"
          animate={reducedMotion ? undefined : { opacity: [0.45, 0.9, 0.45], scale: [0.92, 1.08, 0.92] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "413px 83px" }}
        />
        <motion.circle
          cx="567"
          cy="185"
          r="26"
          fill="url(#greenNavLedGlow)"
          animate={reducedMotion ? undefined : { opacity: [0.55, 0.95, 0.55], scale: [0.94, 1.1, 0.94] }}
          transition={{ duration: 1.6, delay: 0.4, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "567px 185px" }}
        />

        {/* Animated Isometric High-RPM Rotor Fan Assemblies */}
        {ROTORS.map((rotor) => (
          <g key={rotor.id} transform={`translate(${rotor.cx}, ${rotor.cy})`}>
            {/* Perspective foreshortened rotor plane */}
            <g transform={`scale(1, ${rotor.tiltY})`}>
              {/* Translucent optical velocity disc */}
              <circle cx="0" cy="0" r={rotor.radius} fill="url(#phantomRotorDisc)" />
              <circle
                cx="0"
                cy="0"
                r={rotor.radius * 0.94}
                stroke="#E2E8F0"
                strokeOpacity="0.22"
                strokeWidth="1.5"
              />

              {/* Spinning 2-blade swept composite propeller + streak ghost */}
              <motion.g
                animate={
                  reducedMotion
                    ? undefined
                    : { rotate: rotor.clockwise ? [0, 360] : [0, -360] }
                }
                transition={
                  reducedMotion
                    ? undefined
                    : {
                        duration: rotor.speedSec,
                        repeat: Infinity,
                        ease: "linear",
                      }
                }
              >
                {/* Blade 1 */}
                <path
                  d={`M 0 -7 C ${rotor.radius * 0.35} -16, ${rotor.radius * 0.85} -14, ${rotor.radius} -2 C ${rotor.radius * 0.88} 10, ${rotor.radius * 0.38} 9, 0 5 Z`}
                  fill="url(#phantomBladeGrad)"
                />
                {/* Blade 2 */}
                <path
                  d={`M 0 7 C ${-rotor.radius * 0.35} 16, ${-rotor.radius * 0.85} 14, ${-rotor.radius} 2 C ${-rotor.radius * 0.88} -10, ${-rotor.radius * 0.38} -9, 0 -5 Z`}
                  fill="url(#phantomBladeGrad)"
                />
                {/* Motion streak secondary swept arc */}
                <path
                  d={`M ${rotor.radius * 0.25} ${-rotor.radius * 0.45} A ${rotor.radius * 0.52} ${rotor.radius * 0.52} 0 0 1 ${rotor.radius * 0.52} 0`}
                  stroke="#F8FAFC"
                  strokeOpacity="0.45"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
                <path
                  d={`M ${-rotor.radius * 0.25} ${rotor.radius * 0.45} A ${rotor.radius * 0.52} ${rotor.radius * 0.52} 0 0 1 ${-rotor.radius * 0.52} 0`}
                  stroke="#F8FAFC"
                  strokeOpacity="0.45"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
              </motion.g>
            </g>

            {/* Chrome silver central prop spinner nut sitting crisply on top */}
            <ellipse cx="0" cy="-2" rx="7.5" ry="3.2" fill="#E2E8F0" />
            <ellipse cx="0" cy="-3.2" rx="4.2" ry="1.8" fill="#FFFFFF" opacity="0.9" />
          </g>
        ))}
      </svg>
    </motion.div>
  );
}
