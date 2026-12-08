import { useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "framer-motion";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LiquidGlass } from "@/components/ui/liquid-glass";
import { CisEmblemSvg, IeeeMasterLogo } from "@/components/BrandLogos";

interface NavbarProps {
  /** Renders the docked CIS emblem (`layoutId="cis-brand-emblem"`) inside the navbar. */
  logoDocked?: boolean;
  /** Reveals the surrounding glass pill bar, navigation links, and CTA. */
  visible?: boolean;
  onJoinClick?: () => void;
}

const NAV_LINKS = [
  { label: "Overview", href: "#overview" },
  { label: "Past Events", href: "#projects" },
  { label: "Our Team", href: "#team" },
  { label: "Upcoming", href: "#events" },
  { label: "Contact", href: "#contact" },
];

export function Navbar({
  logoDocked = true,
  visible = true,
  onJoinClick,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const [activeHref, setActiveHref] = useState<string>("#overview");
  const [isScrolled, setIsScrolled] = useState(false);

  const shouldReduceMotion = !!useReducedMotion();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 70);
  });

  const handleNavClick = (href: string) => {
    setActiveHref(href);
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const pillTargetHref = hoveredHref ?? activeHref;

  return (
    <header
      className={`fixed left-0 right-0 z-50 px-4 sm:px-6 lg:px-10 pointer-events-none transition-[top] duration-300 ${
        isScrolled ? "top-3" : "top-4"
      }`}
    >
      <div
        className={`mx-auto transition-all duration-300 ${
          isScrolled ? "max-w-[1160px]" : "max-w-[1340px]"
        } ${visible ? "pointer-events-auto" : "pointer-events-none"}`}
      >
        <div className="relative">
          <motion.div
            initial={
              shouldReduceMotion
                ? { opacity: 1, scaleX: 1 }
                : { opacity: 0, scaleX: 0.92 }
            }
            animate={
              visible
                ? { opacity: 1, scaleX: 1 }
                : { opacity: 0, scaleX: 0.92 }
            }
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="origin-left relative rounded-full"
          >
            {/* Top-edge specular liquid lens rim highlight */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-12 -top-px h-px z-30 bg-gradient-to-r from-transparent via-[#7DD3FC]/80 to-transparent"
            />
            <LiquidGlass
              interactive
              refractEdges
              tintedNavy
              className={`rounded-full transition-all duration-300 ${
                isScrolled
                  ? "shadow-[0_24px_54px_-8px_rgba(0,6,18,0.88)]"
                  : "shadow-[0_18px_46px_-10px_rgba(0,8,22,0.72)]"
              }`}
            >
              <nav
                aria-label="Primary Navigation"
                className={`px-5 sm:px-8 flex items-center justify-between gap-5 transition-[height] duration-300 ${
                  isScrolled ? "h-[60px]" : "h-[74px] sm:h-[78px]"
                }`}
              >
                {/* Left: Prominent CIS Swoosh Slot + IEEE CIS Lockup */}
                <a
                  href="#overview"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick("#overview");
                  }}
                  className="flex items-center gap-3.5 shrink-0 group focus:outline-none"
                >
                  <span
                    className="w-10 h-10 shrink-0 block"
                    aria-hidden="true"
                  />

                  <div className="leading-tight">
                    <span className="block font-display text-[10.5px] font-extrabold tracking-[0.16em] text-[#38BDF8] uppercase">
                      IEEE
                    </span>
                    <span className="hidden sm:block font-display text-[14.5px] lg:text-[15.5px] font-bold tracking-tight text-[#F4F7FA] whitespace-nowrap group-hover:text-white transition-colors">
                      Computational Intelligence{" "}
                      <span className="text-[#7DD3FC]">Society</span>
                    </span>
                    <span className="sm:hidden font-display text-[13px] font-bold text-[#F4F7FA]">
                      CIS Chapter
                    </span>
                  </div>
                </a>

                {/* Center: Generously Proportioned Optical Liquid-Droplet Navigation Links */}
                <ul
                  className="hidden md:flex items-center gap-1.5 lg:gap-2 px-2 py-1.5 rounded-full bg-[#000D1F]/40 border border-white/[0.1] shadow-[inset_0_1px_2px_rgba(0,0,0,0.45)]"
                  onMouseLeave={() => setHoveredHref(null)}
                >
                  {NAV_LINKS.map((item) => {
                    const hasLiquidPill = pillTargetHref === item.href;
                    return (
                      <li key={item.href} className="relative">
                        <a
                          href={item.href}
                          onMouseEnter={() => setHoveredHref(item.href)}
                          onFocus={() => setHoveredHref(item.href)}
                          onBlur={() => setHoveredHref(null)}
                          onClick={(e) => {
                            e.preventDefault();
                            handleNavClick(item.href);
                          }}
                          className={`relative z-10 inline-flex items-center px-4 py-2 rounded-full font-body text-[13.5px] transition-colors duration-200 ${
                            hasLiquidPill
                              ? "text-white font-normal"
                              : "text-[#CBD5E1] hover:text-white"
                          }`}
                        >
                          {hasLiquidPill && (
                            <motion.span
                              layoutId="nav-liquid-pill"
                              transition={{
                                type: "spring",
                                stiffness: 360,
                                damping: 28,
                              }}
                              className="absolute inset-0 -z-10 rounded-full bg-gradient-to-b from-white/[0.24] via-white/[0.11] to-[#0096D6]/[0.26] border border-[#7DD3FC]/40 shadow-[inset_0_1px_1.5px_rgba(255,255,255,0.52),0_4px_14px_rgba(0,150,214,0.3)]"
                            />
                          )}
                          {item.label}
                        </a>
                      </li>
                    );
                  })}
                </ul>

                {/* Right: Clearly Visible Full IEEE Master Brand Logo + Glossy CTA + Mobile Toggle */}
                <div className="flex items-center gap-3 sm:gap-4 shrink-0">
                  <div
                    className="hidden lg:inline-flex items-center rounded-full bg-[#001D3D]/75 border border-[#7DD3FC]/25 px-3.5 py-1.5 shadow-[inset_0_1px_1px_rgba(255,255,255,0.2)]"
                    title="IEEE Master Brand"
                  >
                    <IeeeMasterLogo className="h-7 w-auto" />
                  </div>

                  <Button
                    variant="accent"
                    size="md"
                    onClick={() => {
                      if (onJoinClick) {
                        onJoinClick();
                      } else {
                        handleNavClick("#contact");
                      }
                    }}
                    className={`px-5 sm:px-6 text-[13px] font-medium tracking-wide transition-all ${
                      isScrolled ? "h-9" : "h-10 sm:h-11"
                    }`}
                  >
                    Join Chapter →
                  </Button>

                  <button
                    type="button"
                    aria-label={mobileOpen ? "Close menu" : "Open menu"}
                    aria-expanded={mobileOpen}
                    onClick={() => setMobileOpen((prev) => !prev)}
                    className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-[#F4F7FA] hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    {mobileOpen ? (
                      <X className="w-4 h-4" />
                    ) : (
                      <Menu className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </nav>
            </LiquidGlass>
          </motion.div>

          {/* Docked Shared-Layout CIS Emblem anchored directly inside larger Navbar left slot */}
          {logoDocked && (
            <motion.a
              href="#overview"
              aria-label="IEEE Computational Intelligence Society home"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick("#overview");
              }}
              layoutId="cis-brand-emblem"
              transition={{
                type: "spring",
                stiffness: 155,
                damping: 22,
                mass: 0.9,
              }}
              className={`absolute left-5 sm:left-8 z-20 flex items-center justify-center w-10 h-10 ${
                isScrolled ? "top-[10px]" : "top-[17px] sm:top-[19px]"
              }`}
            >
              <CisEmblemSvg className="w-10 h-10 drop-shadow-[0_2px_14px_rgba(22,174,229,0.58)]" />
            </motion.a>
          )}
        </div>
      </div>

      {/* Liquid Lens Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
            className="pointer-events-auto md:hidden mx-auto max-w-[1340px] mt-2"
          >
            <LiquidGlass tintedNavy className="rounded-3xl p-5">
              <div className="mb-3 pb-3 border-b border-white/15 flex items-center justify-between">
                <IeeeMasterLogo className="h-6 w-auto" />
              </div>
              <ul className="flex flex-col gap-2">
                {NAV_LINKS.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item.href);
                      }}
                      className="block px-3 py-2 rounded-xl font-body text-sm text-[#CBD5E1] hover:text-white hover:bg-white/10 transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </LiquidGlass>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
