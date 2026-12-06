<div align="center">
  <img src="https://susavocado.com/SusAvocado_Logo-1.png" alt="SusAvocado Logo" width="160" />

  <h1>SKUNK REDEMPTIONS</h1>

  <p>
    <strong>Official Monthly Prize Redemption Portal for SusAvocado &amp; Select Goldenpulls Breaks</strong>
  </p>

  <p>
    <img src="https://img.shields.io/badge/React-19-111111?style=for-the-badge&logo=react&logoColor=39FF14" alt="React 19" />
    <img src="https://img.shields.io/badge/TypeScript-5.8-111111?style=for-the-badge&logo=typescript&logoColor=39FF14" alt="TypeScript" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-v4-111111?style=for-the-badge&logo=tailwindcss&logoColor=39FF14" alt="Tailwind CSS v4" />
    <img src="https://img.shields.io/badge/Vite-6-111111?style=for-the-badge&logo=vite&logoColor=39FF14" alt="Vite 6" />
    <img src="https://img.shields.io/badge/Google_Apps_Script-Backend-111111?style=for-the-badge&logo=google&logoColor=39FF14" alt="Google Apps Script" />
  </p>

  <p>
    <a href="https://susavocado.com"><strong>Live Website</strong></a>
    &nbsp;•&nbsp;
    <a href="https://www.whatnot.com/s/T6DrveM1">Whatnot</a>
    &nbsp;•&nbsp;
    <a href="https://www.instagram.com/susavocado_pulls/">Instagram</a>
  </p>
</div>

---

## Overview

**Skunk Redemptions** is a production web application built for trading card live-break communities. Participants who go hitless ("skunk") in a break receive a unique single-use code they can redeem on this portal to enter a monthly giveaway for graded and rare collectible cards.

<!--
  TIP: To add a screenshot right on GitHub:
  1. Click the pencil icon (Edit) on this README in GitHub.
  2. Drag and drop a screenshot of your live website here — GitHub will automatically upload and link it!
-->

---

## Key Features

| Feature | Description |
| --- | --- |
| **Real-Time Code Validation** | Debounced lookup verifies unique redemption codes against a Google Sheets database before allowing entry submission, with live loading, valid, and error indicators. |
| **Animated Prize Showcase** | Monthly featured slabs display with 3D flip-in reveal effects, floating animations, and glassmorphic spec cards built with Motion and Tailwind CSS. |
| **Previous Winners Archive** | Chronological history highlighting past monthly winners and the graded cards they claimed. |
| **Serverless Form Backend** | Connects to a Google Apps Script web app endpoint stored via environment variables (`VITE_GOOGLE_SCRIPT_URL`) to keep live endpoints out of source control. |
| **Mobile-First Dark UI** | Responsive layout with custom neon-green accents, floating background parallax effects, and an animated entry confirmation modal. |

---

## How It Works

```text
User enters code ──▶ 800ms debounced validation ──▶ Google Apps Script ──▶ Google Sheet lookup
                                                                                  │
Confirmation modal ◀── Entry recorded ◀── Form submitted ◀── Code verified ◀──────┘
```

---

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite
- **Styling:** Tailwind CSS v4, `clsx`, `tailwind-merge`
- **Motion & Icons:** Motion (`motion/react`), Lucide React
- **Backend & Data:** Google Apps Script Web App + Google Sheets
- **Deployment:** Static production build (`base: './'`) hosted via cPanel

---

<details>
<summary><strong>Project Structure</strong></summary>

```text
├── index.html          # Application entry point
├── src/
│   ├── App.tsx         # Prize showcase, code validation, redemption form, and winners archive
│   ├── main.tsx        # React root entry
│   ├── index.css       # Tailwind CSS theme tokens and custom styles
│   └── vite-env.d.ts   # TypeScript declarations for Vite environment variables
├── .env.example        # Template for required environment variables
├── vite.config.ts      # Vite configuration with relative paths for static hosting
└── tsconfig.json       # TypeScript configuration
```

</details>

<details>
<summary><strong>Local Setup &amp; Deployment</strong></summary>

### Prerequisites
- Node.js 18+
- npm

### Run Locally

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd <your-repo-folder>
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Copy `.env.example` to `.env` and add your deployed Google Apps Script Web App URL:
   ```bash
   cp .env.example .env
   ```
   ```env
   VITE_GOOGLE_SCRIPT_URL="https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec"
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

### Build for Production

```bash
npm run build
```

Upload the generated `dist/` contents (`index.html` and `assets/`) directly to any static web host or cPanel `public_html` directory.

| Script | Purpose |
| --- | --- |
| `npm run dev` | Start the local Vite development server |
| `npm run build` | Generate the production static bundle in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run TypeScript type-checking (`tsc --noEmit`) |

</details>
