# IEEE Computational Intelligence Society (IEEE CIS) — Web Showcase

Interactive web platform for the **IEEE Computational Intelligence Society (IEEE CIS)** student chapter, built with React, TypeScript, Tailwind CSS v4, and Framer Motion over a seamless Midnight-Navy woven silk canvas and Liquid Lens Glass UI system.

## Key Features

- **Choreographed Brand Intro & Articulated Hero Rig:**
  - Animated CIS orb and crescent swoosh formation docking seamlessly into the Liquid Lens navigation bar via shared `layoutId` spring physics.
  - 5-layer contour-split photorealistic humanoid robot (`HeroRobotSVG`) with nested elbow, wrist, index-knuckle, and head kinematics plus live pointer-tracked dual camera optics.
  - Checkerboard-free DJI Phantom research quadcopter (`HeroDroneSVG`) with animated perspective rotor fans and pulsing navigation beacons.
  - Layered 2-line display typography (`z-10` under the `z-20` robot layer) with specular light emphasis on core theme keywords.
- **Liquid Lens Glass Materiality (`LiquidGlass`):**
  - Layered backdrop blur/saturation, top/bottom specular rim bevels, pointer-tracking radial sheen highlights, and subtle SVG edge displacement refraction (`feTurbulence` + `feDisplacementMap`).
- **Continuous Woven Silk Canvas & Concept B Cursor (`InteractiveAtmosphere`):**
  - High-definition `1080×1080` periodic woven midnight-navy textile tile scrolling smoothly from top-right to bottom-left (`linear` GPU translation), automatically respecting `prefers-reduced-motion`.
  - Precision architectural white pointer arrow with soft atmospheric sapphire halo on desktop fine pointers.
- **Interactive Chapter Sections:**
  - **Past Events (`WorksWheel`):** Scroll/drag 3D cylindrical showcase transforming from a circular focal ring to an interactive showcase drum with detail modal inspection.
  - **Our Team (`LeadershipSection`):** Infinite horizontal marquee of flip cards matching the poster circuit-trace aesthetic (`Position + full-size role emblem` on front, full-bleed portrait on back).
  - **Upcoming Events & Contact (`EventsSection` & `ContactFooter`):** Interactive flagship seat reservation, expandable schedule rows, form validation with intent prefill, and official IEEE & CIS brand attribution.

## Tech Stack

- **Framework:** React 19 + TypeScript 5.7
- **Build Tool:** Vite 6
- **Styling:** Tailwind CSS v4 (`Raleway` + `Merriweather`)
- **Animation:** Framer Motion 12 (`useScroll`, `useSpring`, `useMotionValue`, `LayoutGroup`)
- **Icons:** Lucide React + custom vector brand/role emblems

## Getting Started

```bash
# 1. Clone the repository
git clone https://github.com/Yatharth-Saxena/Ieee-Cis.git
cd Ieee-Cis

# 2. Install dependencies
npm install

# 3. Start local development server
npm run dev

# 4. Type-check and build for production
npm run build

# 5. Preview the production bundle locally
npm run preview
```

## Project Structure

```text
├── index.html                  # Document shell & Google Fonts (Raleway, Merriweather)
├── public/
│   ├── favicon.svg             # Site icon
│   └── assets/
│       ├── bg-midnight-silk.png
│       ├── focus-*.jpg         # Past events / research imagery
│       ├── member-*.jpg        # Team member portraits
│       ├── drone/phantom-body.png
│       └── robot/              # 5-layer articulated robot PNG parts
└── src/
    ├── App.tsx                 # Intro timeline coordinator & detail modal
    ├── index.css               # Theme tokens, silk utilities & Liquid Lens styles
    ├── main.tsx                # Application mount
    ├── data/chapter-data.ts    # Chapter events, team roster & metadata
    ├── lib/utils.ts            # Class merging utility
    └── components/
        ├── BrandLogos.tsx      # Official IEEE & CIS vector emblems
        ├── ContactFooter.tsx   # Contact links, form & attribution footer
        ├── EventsSection.tsx   # Flagship & upcoming event rows
        ├── HeroDroneSVG.tsx    # Spinning-rotor Phantom quadcopter rig
        ├── HeroRobotSVG.tsx    # Articulated 5-layer robot manipulator rig
        ├── HeroSection.tsx     # Z-layered Hero stage & screen-tap choreography
        ├── InteractiveAtmosphere.tsx # Woven silk loop & Concept B cursor
        ├── LeadershipSection.tsx     # Our Team 3D flip card marquee
        ├── MemberRoleIcon.tsx  # Custom role insignia SVGs
        ├── Navbar.tsx          # Floating Liquid Lens navigation bar
        └── ui/
            ├── button.tsx      # Magnetic liquid button primitive
            ├── liquid-glass.tsx# Reusable optical refraction surface
            └── works-wheel.tsx # 3D orbital & drum event browser
```
