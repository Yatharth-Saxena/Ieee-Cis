import React, { useRef } from "react";
import { motion, type HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Hidden optical refraction SVG filter mounted once at the application root.
 * Provides subtle edge lens distortion via feTurbulence + feDisplacementMap.
 */
export function LiquidRefractionSvgDefs() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none fixed h-0 w-0 opacity-0"
      focusable="false"
    >
      <defs>
        <filter
          id="liquid-lens-refraction"
          x="-6%"
          y="-6%"
          width="112%"
          height="112%"
          colorInterpolationFilters="sRGB"
        >
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.012 0.016"
            numOctaves="2"
            seed="5"
            result="waveNoise"
          />
          <feGaussianBlur
            in="waveNoise"
            stdDeviation="2.2"
            result="smoothLensField"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="smoothLensField"
            scale="7"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </defs>
    </svg>
  );
}

interface LiquidGlassProps
  extends Omit<HTMLMotionProps<"div">, "children"> {
  children: React.ReactNode;
  interactive?: boolean;
  hoverLift?: boolean;
  pressCompress?: boolean;
  tintedNavy?: boolean;
  refractEdges?: boolean;
}

const LIQUID_SPRING = {
  type: "spring" as const,
  stiffness: 320,
  damping: 26,
};

/**
 * True Liquid Lens Glass surface with optical blur/saturation, top/bottom specular bevels,
 * subtle SVG edge refraction, and zero-lag cursor-tracking radial lens highlight.
 */
export function LiquidGlass({
  children,
  className,
  interactive = true,
  hoverLift = false,
  pressCompress = false,
  tintedNavy = false,
  refractEdges = true,
  onMouseMove,
  onMouseLeave,
  ...rest
}: LiquidGlassProps) {
  const hostRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (interactive && hostRef.current) {
      const rect = hostRef.current.getBoundingClientRect();
      hostRef.current.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
      hostRef.current.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
      hostRef.current.style.setProperty("--lens-active", "1");
    }
    onMouseMove?.(e);
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    if (interactive && hostRef.current) {
      hostRef.current.style.setProperty("--lens-active", "0");
    }
    onMouseLeave?.(e);
  };

  return (
    <motion.div
      ref={hostRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={hoverLift ? { y: -3 } : undefined}
      whileTap={pressCompress ? { scale: 0.98 } : undefined}
      transition={LIQUID_SPRING}
      className={cn(
        "liquid-lens-glass group/lens relative overflow-hidden",
        tintedNavy && "liquid-lens-navy",
        className
      )}
      {...rest}
    >
      {/* Subtle optical SVG displacement distortion hugging glass border/rim */}
      {refractEdges && (
        <span
          aria-hidden="true"
          className="liquid-lens-refract-edge pointer-events-none absolute inset-0 rounded-[inherit]"
        />
      )}

      {/* Pointer-tracking luminous radial lens sheen */}
      {interactive && (
        <span
          aria-hidden="true"
          className="liquid-glass-sheen pointer-events-none absolute inset-0 rounded-[inherit]"
        />
      )}

      {/* Animated top-edge chromatic light sweep on hover */}
      <span
        aria-hidden="true"
        className="liquid-edge-shimmer pointer-events-none absolute inset-x-0 top-0 h-[1.5px] rounded-full"
      />

      <div className="relative z-10 h-full w-full">{children}</div>
    </motion.div>
  );
}
