import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CisEmblemSvg, IeeeMasterLogo } from "@/components/BrandLogos";

interface ContactFooterProps {
  prefillSubject?: string;
}

const DECEL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const linkListVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.06 },
  },
};

const itemSlideVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: DECEL_EASE },
  },
};

export function ContactFooter({ prefillSubject }: ContactFooterProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (prefillSubject) {
      setMessage((prev) =>
        prev.trim() ? prev : `I would like to inquire about: ${prefillSubject}`
      );
      setSubmitted(false);
    }
  }, [prefillSubject]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <footer
      id="contact"
      aria-label="Contact Us and Footer"
      className="relative w-full border-t border-white/10 overflow-hidden pt-24 sm:pt-28 pb-10"
    >
      {/* Subtle translucent sapphire refraction wave graphic along bottom-right corner */}
      <motion.svg
        aria-hidden="true"
        viewBox="0 0 600 420"
        fill="none"
        initial={{ opacity: 0, x: 24 }}
        whileInView={{ opacity: 0.72, x: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.9, ease: DECEL_EASE }}
        className="pointer-events-none absolute right-0 bottom-0 w-[420px] sm:w-[560px] h-auto"
      >
        <defs>
          <linearGradient id="cisGlassWave" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#7DD3FC" stopOpacity="0.16" />
            <stop offset="55%" stopColor="#0096D6" stopOpacity="0.09" />
            <stop offset="100%" stopColor="#001B3A" stopOpacity="0.02" />
          </linearGradient>
        </defs>
        <path
          d="M120 420 C 210 310, 310 260, 410 250 C 500 240, 560 170, 600 95 L 600 420 Z"
          fill="url(#cisGlassWave)"
        />
        {Array.from({ length: 8 }).map((_, i) => (
          <path
            key={i}
            d={`M ${90 + i * 24} 420 C ${200 + i * 16} ${320 - i * 8}, ${
              330 + i * 12
            } ${255 - i * 10}, 600 ${110 + i * 18}`}
            stroke="#7DD3FC"
            strokeOpacity={0.16 - i * 0.015}
            strokeWidth="1.2"
          />
        ))}
      </motion.svg>

      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
        <motion.div
          initial={{ clipPath: "inset(0 100% 0 0)", filter: "blur(5px)", opacity: 0.2 }}
          whileInView={{ clipPath: "inset(0 0% 0 0)", filter: "blur(0px)", opacity: 1 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.75, ease: DECEL_EASE }}
          className="mb-14"
        >
          <h2 className="font-display font-bold tracking-[-0.03em] text-[#F4F7FA] text-4xl sm:text-5xl leading-[1.08]">
            Contact Us
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start pb-20">
          {/* Left Column: Direct Unboxed Links */}
          <div className="lg:col-span-5">
            <motion.ul
              variants={linkListVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: "some" }}
              className="space-y-4"
            >
              <motion.li variants={itemSlideVariants}>
                <a
                  href="mailto:cis@ieee.org"
                  className="inline-flex items-center gap-2 font-body text-base text-[#F4F7FA] hover:text-[#7DD3FC] transition-colors group"
                >
                  <span>cis@ieee.org</span>
                  <span className="text-[#F26419] transition-transform duration-200 group-hover:translate-x-1">
                    →
                  </span>
                </a>
              </motion.li>
              <motion.li variants={itemSlideVariants}>
                <a
                  href="https://events.vtools.ieee.org/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 font-body text-base text-[#F4F7FA] hover:text-[#7DD3FC] transition-colors group"
                >
                  <span>IEEE vTools Events</span>
                  <span className="text-[#F26419] transition-transform duration-200 group-hover:translate-x-1">
                    →
                  </span>
                </a>
              </motion.li>
              <motion.li variants={itemSlideVariants}>
                <a
                  href="https://github.com/Yatharth-Saxena/Ieee-Cis"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 font-body text-base text-[#F4F7FA] hover:text-[#7DD3FC] transition-colors group"
                >
                  <span>Chapter GitHub</span>
                  <span className="text-[#F26419] transition-transform duration-200 group-hover:translate-x-1">
                    →
                  </span>
                </a>
              </motion.li>
            </motion.ul>
          </div>

          {/* Right Column: Minimalist Border-Bottom-Only Form with Cyan Focus Glow */}
          <motion.div
            variants={linkListVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: "some" }}
            className="lg:col-span-7 max-w-xl"
          >
            <form onSubmit={handleSubmit} className="space-y-7">
              <motion.div variants={itemSlideVariants} className="relative group">
                <label htmlFor="contact-name" className="sr-only">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (submitted) setSubmitted(false);
                  }}
                  placeholder="Your Name"
                  className="peer w-full bg-transparent border-0 border-b border-white/25 focus:border-[#7DD3FC] focus:outline-none py-3 font-body text-sm text-white placeholder:text-slate-400 transition-colors"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] bg-gradient-to-r from-[#0096D6] via-[#7DD3FC] to-[#0096D6] opacity-0 peer-focus:opacity-100 scale-x-0 peer-focus:scale-x-100 transition-all duration-300 shadow-[0_0_12px_rgba(125,211,252,0.5)]"
                />
              </motion.div>

              <motion.div variants={itemSlideVariants} className="relative group">
                <label htmlFor="contact-email" className="sr-only">
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (submitted) setSubmitted(false);
                  }}
                  placeholder="Email Address"
                  className="peer w-full bg-transparent border-0 border-b border-white/25 focus:border-[#7DD3FC] focus:outline-none py-3 font-body text-sm text-white placeholder:text-slate-400 transition-colors"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] bg-gradient-to-r from-[#0096D6] via-[#7DD3FC] to-[#0096D6] opacity-0 peer-focus:opacity-100 scale-x-0 peer-focus:scale-x-100 transition-all duration-300 shadow-[0_0_12px_rgba(125,211,252,0.5)]"
                />
              </motion.div>

              <motion.div variants={itemSlideVariants} className="relative group">
                <label htmlFor="contact-message" className="sr-only">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={3}
                  required
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (submitted) setSubmitted(false);
                  }}
                  placeholder="Message"
                  className="peer w-full bg-transparent border-0 border-b border-white/25 focus:border-[#7DD3FC] focus:outline-none py-3 font-body text-sm text-white placeholder:text-slate-400 transition-colors resize-none"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] bg-gradient-to-r from-[#0096D6] via-[#7DD3FC] to-[#0096D6] opacity-0 peer-focus:opacity-100 scale-x-0 peer-focus:scale-x-100 transition-all duration-300 shadow-[0_0_12px_rgba(125,211,252,0.5)]"
                />
              </motion.div>

              <motion.div
                variants={itemSlideVariants}
                className="flex flex-wrap items-center gap-4 pt-2"
              >
                <Button type="submit" variant="accent" size="lg">
                  Send Message →
                </Button>

                {submitted && (
                  <span className="inline-flex items-center gap-1.5 font-body text-xs text-[#7DD3FC]">
                    <Check className="w-4 h-4 text-[#F26419]" />
                    Message received — our chapter coordinators will reply soon.
                  </span>
                )}
              </motion.div>
            </form>
          </motion.div>
        </div>

        {/* Single Clean Bottom Footer Bar */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55, ease: DECEL_EASE }}
          className="pt-7 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left"
        >
          <div className="flex items-center gap-3">
            <IeeeMasterLogo className="h-6 w-auto" />
            <span className="h-4 w-px bg-white/20" aria-hidden="true" />
            <div className="flex items-center gap-2">
              <CisEmblemSvg className="w-6 h-6 shrink-0" />
              <div className="text-left leading-none">
                <span className="block font-display text-[9px] font-bold tracking-[0.14em] text-[#16AEE5] uppercase">
                  IEEE
                </span>
                <span className="block font-display text-[11px] font-bold tracking-tight text-[#F4F7FA]">
                  Computational Intelligence{" "}
                  <span className="text-[#16AEE5]">Society</span>
                </span>
              </div>
            </div>
          </div>

          <p className="font-display font-semibold text-[11px] tracking-[0.22em] text-[#7DD3FC] uppercase">
            NEURAL · FUZZY · EVOLUTIONARY
          </p>

          <p className="font-body text-xs text-[#94A3B8]">© 2026 IEEE CIS</p>
        </motion.div>
      </div>
    </footer>
  );
}
