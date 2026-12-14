# Muhammad Fikry – Portfolio Website

Personal developer portfolio website for **Muhammad Fikry** (`https://muhammadfikry.my.id`), an Informatics undergraduate student focusing on Software Engineering, Web Development, Mobile Application Development, and Internet of Things.

Built with a static-first frontend architecture designed with a **Modern Minimalist Developer Portfolio** identity, supporting responsive layouts across mobile, tablet, laptop, and desktop devices.

---

## Technology Stack

- **Framework & Language**: React 19, TypeScript (Strict Mode), Vite 6
- **Styling & UI**: Tailwind CSS v4, CSS Custom Properties (Light & Dark themes)
- **Routing**: React Router DOM v7
- **Animations & Micro-Interactions**: Motion (`motion/react`), HTML5 Canvas (`InteractiveDotGrid`), Tailwind CSS transitions
- **Icons**: Lucide React, local colored SVG technology logos (`public/logos/`)
- **Internationalization**: `i18next` & `react-i18next` (Indonesian & English)

---

## Key Features

- **Home (`/`)**: Hero section with interactive Canvas dot-grid background, typing-effect interactive CLI terminal, verified statistics, Featured Projects spotlight, and direct WhatsApp contact CTA.
- **About (`/about`)**: Academic profile, career objective, areas of interest, categorized Technical Skills, Soft Skills, language proficiencies, and Technology & Tools masonry grid.
- **Projects (`/projects` & `/projects/:slug`)**: Category filter (`Web`, `Mobile`, `IoT`, `UI/UX`) and dedicated detail pages for:
  - **Scholar Indo** (`/projects/scholar-indo`) — Full-stack language class management platform with live demonstration link and research manuscript PDF.
  - **Falak Qibla** (`/projects/falak-qibla`) — Android application for Islamic astronomy learning and Qibla direction with APK link, YouTube video embed, and manuscript PDF.
  - **Smart Parking** (`/projects/smart-parking`) — ESP32 IoT automated parking prototype with wiring diagram, local demonstration video, and manuscript PDF.
  - **SIAKAD** (`/projects/siakad`) — Role-based Laravel & MySQL academic information system.
  - **LabBook FSains** (`/projects/labbook-fsains`) — Android UI/UX design case study for faculty laboratory reservations.
- **Experience (`/experience`)**: Scroll-revealed chronological timeline grouped by Academic, Volunteer, and Organization & Committee roles with interactive photo lightbox and video modal.
- **Training & Certifications (`/certifications`)**: Training summaries and filterable minimalist certificate gallery (`All`, `Technology & Programming`, `Academic`, `Volunteer`) with WebP thumbnails and PDF/image viewer modal.
- **Publications (`/publications`)**: Peer-reviewed journal publication in *JATI* (SINTA 4) featuring original abstract, contributions, Article & LoA PDF viewers, and APA/BibTeX citation copy.
- **Contact (`/contact`)**: Direct communication links (Email, WhatsApp, GitHub, Instagram, LinkedIn) and domicile details.
- **Accessibility & UX**: Bilingual switching (`ID` / `EN`), Light & Dark Mode with flash-free `/theme-init.js`, keyboard navigation, skip-to-content link, `prefers-reduced-motion` support, and mobile-ready `>= 44 px` touch targets.

---

## Project Structure

```text
├── public/                 # Static assets copied directly to dist/
│   ├── documents/          # Certificate PDFs/images, manuscripts, publication PDFs & LoA
│   ├── experience/         # Experience photos, videos, and video posters
│   ├── images/             # Profile photo and optimized WebP certificate thumbnails
│   ├── logos/              # Local SVG technology & tool logos
│   ├── projects/           # Project screenshots, flowcharts, wiring diagram & demo video
│   ├── _headers            # Security headers configuration
│   ├── _redirects          # SPA routing fallback
│   ├── favicon.svg         # Site favicon
│   ├── robots.txt          # Search engine crawler directives
│   ├── sitemap.xml         # XML sitemap
│   └── theme-init.js       # Pre-paint theme & language initializer
├── src/
│   ├── components/         # Reusable UI, layout, navigation, gallery, terminal & badge components
│   ├── data/               # Structured portfolio, project, experience, skill & site data
│   ├── hooks/              # Language, page metadata & theme hooks
│   ├── lib/                # Localization and i18n configuration
│   ├── locales/            # Indonesian (id) and English (en) translation JSON files
│   ├── pages/              # Route page components & project detail views
│   ├── styles/             # Global styles, theme tokens & interaction CSS utilities
│   ├── types/              # TypeScript interfaces
│   ├── App.tsx             # Route definitions and code-split page imports
│   └── main.tsx            # Application entry point
├── index.html              # HTML entry with SEO/Open Graph/JSON-LD metadata
├── eslint.config.js        # ESLint configuration
├── package.json            # Project metadata, scripts & dependencies
├── tsconfig.json           # Root TypeScript configuration
└── vite.config.ts          # Vite & Tailwind v4 build configuration
```

---

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Run Locally

```bash
npm run dev
```

*(On Windows PowerShell where script execution policies restrict `npm.ps1`, run `npm.cmd install`, `npm.cmd run dev`, `npm.cmd run build`, etc.)*

### 3. Type Check, Lint, and Production Build

```bash
npm run typecheck
npm run lint
npm run build
```

The production-ready static files are generated in `dist/`. You can preview the built bundle locally with:

```bash
npm run preview
```
