import * as React from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { cn } from "@/lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "accent" | "navy" | "glass" | "outline" | "ghost" | "link";
  size?: "sm" | "md" | "lg";
}

const variantClasses: Record<NonNullable<ButtonProps["variant"]>, string> = {
  accent: "cta-liquid-coral text-white",
  navy: "bg-[#002855]/85 text-[#F4F7FA] hover:bg-[#003670] border border-white/20 shadow-md",
  glass: "liquid-lens-glass text-[#F4F7FA] hover:text-white",
  outline:
    "border border-white/25 bg-white/[0.06] text-[#F4F7FA] hover:border-[#7DD3FC]/60 hover:text-white",
  ghost: "text-[#CBD5E1] hover:bg-white/10 hover:text-white",
  link: "text-[#F4F7FA] hover:text-[#7DD3FC] px-0 underline-offset-4 hover:underline",
};

const sizeClasses: Record<NonNullable<ButtonProps["size"]>, string> = {
  sm: "h-9 px-4 text-xs",
  md: "h-11 px-6 text-sm",
  lg: "h-12 px-7 text-sm",
};

/**
 * Tactile Magnetic Liquid Button adhering to Impeccable & Motion.dev physics:
 * Outer `<button>` stays anchored so the hover hitbox never jitters, while the
 * inner pill carries smooth spring cursor magnetism, radial gloss highlight,
 * and press compression.
 */
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "accent", size = "md", children, ...props }, ref) => {
    const shouldReduceMotion = !!useReducedMotion();
    const innerRef = React.useRef<HTMLSpanElement>(null);
    const [hovered, setHovered] = React.useState(false);

    const mx = useMotionValue(0);
    const my = useMotionValue(0);
    const sheenX = useMotionValue(50);
    const sheenY = useMotionValue(35);

    const springX = useSpring(mx, { stiffness: 360, damping: 24, mass: 0.65 });
    const springY = useSpring(my, { stiffness: 360, damping: 24, mass: 0.65 });

    const glossBg = useMotionTemplate`radial-gradient(125px circle at ${sheenX}% ${sheenY}%, rgba(255, 255, 255, 0.28), transparent 72%)`;

    const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
      props.onPointerMove?.(e);
      if (shouldReduceMotion || props.disabled || variant === "link") return;
      const el = e.currentTarget;
      const rect = el.getBoundingClientRect();
      const relX = e.clientX - rect.left;
      const relY = e.clientY - rect.top;
      const nx = (relX / Math.max(1, rect.width) - 0.5) * 2;
      const ny = (relY / Math.max(1, rect.height) - 0.5) * 2;
      mx.set(nx * 5.5);
      my.set(ny * 3.5);
      sheenX.set((relX / Math.max(1, rect.width)) * 100);
      sheenY.set((relY / Math.max(1, rect.height)) * 100);
    };

    const handlePointerEnter = (e: React.PointerEvent<HTMLButtonElement>) => {
      props.onPointerEnter?.(e);
      setHovered(true);
    };

    const handlePointerLeave = (e: React.PointerEvent<HTMLButtonElement>) => {
      props.onPointerLeave?.(e);
      setHovered(false);
      mx.set(0);
      my.set(0);
      sheenX.set(50);
      sheenY.set(35);
    };

    return (
      <button
        ref={ref}
        onPointerMove={handlePointerMove}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        className="group/btn relative inline-flex items-center justify-center rounded-full cursor-pointer disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC]/60"
        {...props}
      >
        <motion.span
          ref={innerRef}
          style={
            shouldReduceMotion
              ? undefined
              : {
                  x: springX,
                  y: springY,
                }
          }
          whileHover={
            shouldReduceMotion || variant === "link"
              ? undefined
              : { scale: 1.03, y: -1 }
          }
          whileTap={shouldReduceMotion ? undefined : { scale: 0.965 }}
          transition={{ type: "spring", stiffness: 420, damping: 24 }}
          className={cn(
            "relative inline-flex items-center justify-center gap-2 rounded-full overflow-hidden font-body font-normal tracking-wide",
            variantClasses[variant],
            sizeClasses[size],
            className
          )}
        >
          {/* Live cursor-tracked inner liquid specular highlight */}
          {!shouldReduceMotion && variant !== "link" && (
            <motion.span
              aria-hidden="true"
              style={{ background: glossBg }}
              animate={{ opacity: hovered ? 1 : 0 }}
              transition={{ duration: 0.2 }}
              className="pointer-events-none absolute inset-0 rounded-full"
            />
          )}

          <span className="relative z-10 inline-flex items-center gap-2 transition-transform duration-200 ease-out group-hover/btn:tracking-[0.015em]">
            {children}
          </span>
        </motion.span>
      </button>
    );
  }
);

Button.displayName = "Button";
