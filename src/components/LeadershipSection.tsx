import { useState } from "react";
import { motion } from "framer-motion";
import type { LeaderMember } from "@/data/chapter-data";
import { MemberRoleIcon } from "@/components/MemberRoleIcon";
import { LiquidGlass } from "@/components/ui/liquid-glass";

interface LeadershipSectionProps {
  members: LeaderMember[];
}

const DECEL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function LeadershipSection({ members }: LeadershipSectionProps) {
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});

  const toggleFlip = (key: string) => {
    setFlippedIds((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const trackItems = [
    ...members.map((m) => ({ ...m, trackKey: `a-${m.id}` })),
    ...members.map((m) => ({ ...m, trackKey: `b-${m.id}` })),
  ];

  return (
    <section
      id="team"
      aria-label="Our Team"
      className="relative w-full py-24 sm:py-32 overflow-hidden border-t border-white/10"
    >
      {/* Boxless Raleway heading with optical curtain & focus sharpening scroll reveal */}
      <motion.div
        initial={{
          clipPath: "inset(0 100% 0 0)",
          filter: "blur(5px)",
          opacity: 0.25,
        }}
        whileInView={{
          clipPath: "inset(0 0% 0 0)",
          filter: "blur(0px)",
          opacity: 1,
        }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.78, ease: DECEL_EASE }}
        className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16 mb-14"
      >
        <h2 className="font-display font-bold tracking-[-0.03em] text-[#F4F7FA] text-4xl sm:text-5xl leading-[1.08]">
          Our Team
        </h2>
      </motion.div>

      {/* Continuous Infinite Horizontal Marquee */}
      <motion.div
        initial={{ opacity: 0, y: 20, filter: "blur(4px)" }}
        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.72, delay: 0.1, ease: DECEL_EASE }}
        className="marquee-wrapper marquee-edge-fade relative w-full overflow-hidden py-5"
      >
        <div className="animate-marquee gap-7 px-4">
          {trackItems.map((member) => {
            const isFlipped = !!flippedIds[member.trackKey];

            return (
              <div
                key={member.trackKey}
                data-cursor-label="Flip ↻"
                className="w-72 h-96 shrink-0 perspective-1000 group cursor-pointer"
                onClick={() => toggleFlip(member.trackKey)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    toggleFlip(member.trackKey);
                  }
                }}
                role="button"
                tabIndex={0}
                aria-pressed={isFlipped}
                aria-label={`${member.role} — ${member.name}. Toggle to view portrait.`}
              >
                <div
                  className={`relative w-full h-full transition-transform duration-700 preserve-3d group-hover:rotate-y-180 ${
                    isFlipped ? "rotate-y-180" : ""
                  }`}
                >
                  {/* Flipped / Non-Pic Side — Pure Layered Position Typography + Monumental Emblem Only */}
                  <div className="absolute inset-0 backface-hidden rounded-2xl">
                    <LiquidGlass
                      interactive
                      pressCompress
                      refractEdges={false}
                      tintedNavy
                      className="relative h-full w-full rounded-2xl overflow-hidden"
                    >
                      {/* Architectural Layer 1 (Deepest): Diagonal poster light beams & PCB traces */}
                      <svg
                        viewBox="0 0 288 384"
                        fill="none"
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 w-full h-full"
                      >
                        <defs>
                          <linearGradient
                            id={`slash-${member.trackKey}`}
                            x1="0"
                            y1="0"
                            x2="1"
                            y2="1"
                          >
                            <stop
                              offset="0%"
                              stopColor="#7DD3FC"
                              stopOpacity="0.18"
                            />
                            <stop
                              offset="52%"
                              stopColor="#0096D6"
                              stopOpacity="0.06"
                            />
                            <stop
                              offset="100%"
                              stopColor="#001B3A"
                              stopOpacity="0"
                            />
                          </linearGradient>
                          <radialGradient
                            id={`aura-${member.trackKey}`}
                            cx="50%"
                            cy="58%"
                            r="50%"
                          >
                            <stop
                              offset="0%"
                              stopColor="#38BDF8"
                              stopOpacity="0.34"
                            />
                            <stop
                              offset="55%"
                              stopColor="#0096D6"
                              stopOpacity="0.12"
                            />
                            <stop
                              offset="100%"
                              stopColor="#001B3A"
                              stopOpacity="0"
                            />
                          </radialGradient>
                        </defs>

                        {/* Diagonal bright poster-style light slashes matching portrait artwork */}
                        <polygon
                          points="-20,165 155,-10 192,-10 -20,202"
                          fill={`url(#slash-${member.trackKey})`}
                        />
                        <polygon
                          points="128,395 310,213 310,260 175,395"
                          fill={`url(#slash-${member.trackKey})`}
                        />

                        {/* Circuit board traces anchored top-left & bottom-right with hollow pin nodes */}
                        <g
                          stroke="#7DD3FC"
                          strokeOpacity="0.36"
                          strokeWidth="1.25"
                        >
                          <path d="M0 78 L36 42 L58 42" />
                          <circle cx="62" cy="42" r="3" />
                          <path d="M0 104 L50 54 L92 54" />
                          <circle cx="96" cy="54" r="2.8" />
                          <path d="M288 308 L244 352 L204 352" />
                          <circle cx="200" cy="352" r="3" />
                          <path d="M288 334 L254 368 L228 368" />
                          <circle cx="224" cy="368" r="2.6" />
                        </g>

                        {/* Radial sapphire backlight depth glow */}
                        <rect
                          width="288"
                          height="384"
                          fill={`url(#aura-${member.trackKey})`}
                        />
                      </svg>

                      {/* Architectural Layer 2: Precision Double-Ring Orbital Axis */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-[56%] -translate-y-1/2 flex items-center justify-center"
                      >
                        <div className="w-56 h-56 rounded-full border border-dashed border-[#7DD3FC]/15" />
                      </div>

                      {/* Architectural Layer 3: Sculpted Position Header + Elevated Heroic Emblem */}
                      <div className="relative z-10 flex h-full flex-col items-center justify-between pt-8 pb-10 px-6">
                        <div className="text-center">
                          <h3 className="font-display font-bold tracking-[-0.02em] text-[#F4F7FA] text-[22px] sm:text-2xl leading-tight drop-shadow-[0_4px_14px_rgba(0,10,28,0.65)]">
                            {member.role}
                          </h3>
                          <span
                            aria-hidden="true"
                            className="mx-auto mt-3 block w-8 h-[2px] rounded-full bg-gradient-to-r from-[#0096D6] to-[#7DD3FC] opacity-75"
                          />
                        </div>

                        {/* Full-Size Elevated Emblem with Orbital Depth Ring */}
                        <div className="relative flex-1 w-full flex items-center justify-center">
                          <div
                            aria-hidden="true"
                            className="absolute w-48 h-48 rounded-full border border-[#7DD3FC]/25 bg-gradient-to-br from-[#7DD3FC]/[0.12] via-transparent to-[#0096D6]/[0.06] shadow-[inset_0_1px_18px_rgba(125,211,252,0.18)]"
                          />
                          <MemberRoleIcon
                            kind={member.icon}
                            className="relative z-10 w-44 h-44 text-[#E2E8F0] transition-transform duration-500 ease-out group-hover:scale-105 drop-shadow-[0_20px_30px_rgba(0,8,24,0.85)]"
                          />
                        </div>
                      </div>
                    </LiquidGlass>
                  </div>

                  {/* Picture Side — Clean Full-Bleed Portrait with Minimal Name Scrim Only */}
                  <div className="absolute inset-0 rotate-y-180 backface-hidden rounded-2xl overflow-hidden bg-[#000D1F] border border-white/25 shadow-[0_24px_50px_-12px_rgba(0,0,0,0.75)]">
                    <img
                      src={member.portrait}
                      alt={`${member.name} — ${member.role}`}
                      loading="lazy"
                      className="w-full h-full object-cover object-top"
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#000D1F]/92 via-[#000D1F]/40 to-transparent pt-20 pb-5 px-6">
                      <h3 className="font-display font-bold tracking-[-0.02em] text-[#F4F7FA] text-xl leading-tight drop-shadow-[0_2px_10px_rgba(0,0,0,0.7)]">
                        {member.name}
                      </h3>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
