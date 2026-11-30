# Monalisa Sahoo — Data Analyst Portfolio

A responsive, modern portfolio website for **Monalisa Sahoo**, an Entry-Level Data Analyst, built according to [PRD.MD](./PRD.MD). It showcases analytical projects, technical and business intelligence skills, internship experience, education, downloadable resume, and an interactive contact form.

---

## Features

- **Modern Dark Glassmorphism UI:** Built with Tailwind CSS v4, custom CSS variables, ambient background effects, and self-hosted `Inter Variable` and `JetBrains Mono Variable` fonts.
- **Hero & Resume Download:** Features an animated analytics preview card, role introduction, social links, and direct download for `Monalisa_Sahoo_Resume.pdf`.
- **About & Quick Highlights:** Presents career objectives alongside summary cards covering education, internship experience, featured projects, and analytics tooling.
- **Technical & Analytical Skills:** Organized across Programming & Libraries, Data Analysis, BI & Visualization, Databases, ETL & Version Control, plus core analytical capabilities and soft skills.
- **Interactive Project Case Studies:** Four featured analytics and BI projects with accessible detail modals (`Escape` key support, backdrop dismiss, scroll locking, and focus restoration):
  1. **Gurgaon Real Estate Data Analysis** — Exploratory Data Analysis (`Python`, `Pandas`, `Seaborn`, `Matplotlib`)
  2. **Flipkart Sales Analysis Dashboard** — Business Intelligence (`Power BI`, `Power Query`, `DAX`)
  3. **Bank Loan and Credit Risk Analysis** — Financial Analytics (`Python`, `SQL`, `Excel`, `Power BI`)
  4. **HR Analytics and Employee Attrition Dashboard** — People Analytics (`Excel`, `SQL`, `Power BI`)
- **Experience & Impact Metrics:** Highlights the Data Analyst Internship at **Gwing Sft Pvt Ltd** (Remote) with animated counters for key outcomes.
- **Validated Contact Form:** Client-side form validation (`src/utils/validation.ts`) integrated with Formspree via `VITE_CONTACT_API_URL`, plus direct email, phone, and social links.
- **Accessibility & Reduced Motion:** Semantic HTML landmarks, keyboard-friendly navigation, and `prefers-reduced-motion` support via `useReducedMotion`.

---

## Tech Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite 8 (`@vitejs/plugin-react`)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Animations:** Motion for React (`motion`)
- **Icons:** Lucide React (`lucide-react`) & React Icons (`react-icons`)
- **Typography:** `@fontsource-variable/inter` & `@fontsource-variable/jetbrains-mono`
- **Linting:** ESLint 10 with `typescript-eslint`

---

## Project Structure

```text
├── public/
│   ├── favicon.svg              # Site favicon
│   └── robots.txt               # Search engine directives
├── src/
│   ├── assets/
│   │   └── resume/
│   │       └── Monalisa_Sahoo_Resume.pdf
│   ├── components/
│   │   ├── common/              # ScrollToTop, SocialLinks, TechIcon
│   │   ├── layout/              # MainLayout, Navbar, Footer, BackgroundEffects
│   │   └── ui/                  # AnimatedCounter, Button, Container, GlassCard, Reveal, SectionHeading
│   ├── data/                    # Typed content modules (profile, navigation, skills, projects, experience)
│   ├── hooks/                   # Custom hooks (useActiveSection, useReducedMotion)
│   ├── sections/                # Hero, About, Skills, Projects, Experience, Education, SoftSkills, Contact
│   ├── styles/                  # Global CSS tokens and glassmorphism utilities (globals.css)
│   ├── types/                   # Shared TypeScript interfaces (portfolio.ts)
│   ├── utils/                   # Helpers (cn.ts, validation.ts)
│   ├── App.tsx                  # Root page composition
│   └── main.tsx                 # React entry point
├── .env.example                 # Example environment variables
├── index.html                   # HTML shell & Open Graph metadata
├── package.json                 # Dependencies and npm scripts
├── PRD.MD                       # Product Requirements Document
└── vite.config.ts               # Vite & manual chunking configuration
```

---

## Getting Started

### Prerequisites

- **Node.js** (LTS recommended) and **npm**

### Installation

1. Install dependencies:

   ```bash
   npm install
   ```

2. Configure environment variables (optional):

   Copy `.env.example` to `.env` if you want to customize the contact form endpoint:

   ```bash
   cp .env.example .env
   ```

   ```env
   # Serverless or Formspree endpoint for contact form submissions
   VITE_CONTACT_API_URL=https://formspree.io/f/mdegrzzp
   ```

   > If `VITE_CONTACT_API_URL` is not set, the contact form defaults to the configured Formspree endpoint in `src/sections/Contact/Contact.tsx`.

3. Start the development server:

   ```bash
   npm run dev
   ```

---

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run typecheck` | Run TypeScript type checking (`tsc -b --noEmit`) |
| `npm run lint` | Run ESLint across the project |
| `npm run build` | Run TypeScript build check and bundle production assets into `dist/` |
| `npm run preview` | Preview the production build locally |

---

## Contact

- **Location:** Bangalore, Karnataka, India
- **Email:** Monalisasahoo404@gmail.com
- **LinkedIn:** [linkedin.com/in/monalisa-sahoo-b150052a8](https://linkedin.com/in/monalisa-sahoo-b150052a8)
- **GitHub:** [github.com/monalisa-insights](https://github.com/monalisa-insights)
