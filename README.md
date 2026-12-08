# Bhanu Pratap Patkar — Software Engineer Portfolio

Minimalist, systems-focused developer portfolio engineered with **Next.js 16**, **React 19**, **TypeScript**, and **Tailwind CSS v4**. Built around a **Linear Obsidian + Emerald Signal** aesthetic with lightweight CSS/SVG interactive architecture visualizations instead of heavy WebGL bundles.

## Highlights

- **Converging Architecture Hub:** Interactive SVG beam diagram connecting Frontend, Backend/LLD, Cloud/DevOps, and GenAI/DSA pillars with live engineering notes.
- **Split Blueprint Project Showcase:** Numbered hairline project index paired with 4 dedicated interactive runtime simulators:
  - **SocialSphere:** AWS EC2 request lifecycle (`Redis Cache Hit 11ms` vs `MongoDB Cache Miss 68ms`).
  - **Eventually Consistent Form:** 5-State Finite State Machine with HTTP `503` exponential backoff & 3-layer duplicate prevention simulator.
  - **FutureBlink AI:** Visual AI workflow DAG execution pulse.
  - **Constitution of DSA Patterns:** 4-step constraint-to-pattern complexity engine.
- **Zero-Bloat Performance:** Pure CSS/SVG motion, Geist Sans + JetBrains Mono typography, and smooth dark/light theme transitions via `next-themes`.
- **Plug-and-Play Experience Schema:** Modular `ExperienceTimeline` component driven by `lib/constants.ts`.

## Tech Stack

- **Framework:** Next.js 16 (App Router), React 19, TypeScript 5
- **Styling:** Tailwind CSS v4, CSS Custom Properties, SVG Beam Animations
- **Icons & Theming:** `lucide-react`, `@icons-pack/react-simple-icons`, `next-themes`

## Project Structure

```text
├── app/
│   ├── contact/          # Direct contact page
│   ├── projects/         # Full Split Blueprint showcase & archive
│   ├── resume/           # Tech stack, capabilities & modular experience section
│   ├── globals.css       # Design tokens, dark/light palettes & SVG beam keyframes
│   ├── layout.tsx        # Fonts, ThemeProvider, Navbar & Footer shell
│   └── page.tsx          # Landing page (Hero + Hub + Blueprints + Capabilities)
├── components/
│   ├── layout/           # Navbar & Footer
│   ├── portfolio/        # Architecture Hub, Project Simulators, Blueprints & Experience
│   ├── theme/            # ThemeProvider & animated ThemeToggle
│   └── ui/               # Custom icons & SpotlightCursor
├── lib/
│   ├── constants.ts      # Profile, capabilities, social links & experience schema
│   └── projects.ts       # Flagship blueprints & engineering archive data
└── public/               # Static assets & downloadable resume PDF