<div align="center">

# LIFE**CONNECT** — Blood & Organ Registry

### *Your Small Act. Their New Beginning.*

[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-06B6D4?style=flat-square&logo=tailwindcss)](https://tailwindcss.com/)
[![Zustand](https://img.shields.io/badge/Zustand-State-orange?style=flat-square)](https://zustand-demo.pmnd.rs/)
[![Framer Motion](https://img.shields.io/badge/Framer-Motion-0055FF?style=flat-square&logo=framer)](https://www.framer.com/motion/)
[![Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-000000?style=flat-square&logo=vercel)](https://blood-and-organ-donor-webpage.vercel.app/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

> A modern, real-time platform bridging the gap between blood/organ donors and those in urgent medical need — built with a strong social-impact mission.

### 🌐 Live Demo: [blood-and-organ-donor-webpage.vercel.app](https://blood-and-organ-donor-webpage.vercel.app/)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/TAYAB-HUB/blood-and-organ-donor-webpage)

</div>

---

## 📋 Table of Contents
- [🌐 Live Demo](#-live-demo)
- [✨ Features](#-features)
- [🧱 Tech Stack](#-tech-stack)
- [📁 Project Structure](#-project-structure)
- [🚀 Getting Started](#-getting-started)
- [☁️ Deploy to Vercel](#️-deploy-to-vercel)
- [⚙️ How It Works](#️-how-it-works)
- [🗂️ State Management](#️-state-management)
- [🔍 Search Logic](#-search-logic)
- [🛣️ Roadmap](#️-roadmap)
- [🤝 Contributing](#-contributing)
- [📄 License](#-license)

---

## 🌐 Live Demo

Experience the live application deployed on Vercel:
🔗 **[https://blood-and-organ-donor-webpage.vercel.app/](https://blood-and-organ-donor-webpage.vercel.app/)**

---

## ✨ Features

| Feature | Description |
|---|---|
| 🔴 **Donor Registration** | 3-step guided form to register as a blood or organ donor |
| 🔍 **Smart Search** | Filter donors by type (blood/organ), group, and city |
| 📱 **Responsive Design** | Fully optimized for mobile, tablet, and desktop |
| ⚡ **Live Matching** | Instant donor discovery from the in-memory registry |
| 🏥 **Emergency CTA** | One-click emergency access always visible in the navbar |
| 💫 **Animated UI** | Smooth transitions and micro-interactions via Framer Motion |
| ✅ **Form Validation** | Zod-powered schema validation with real-time error feedback |
| 🩸 **Blood & Organ Support** | All 8 blood groups + 5 organ types (Kidney, Liver, Heart, Cornea, Lungs) |

---

## 🧱 Tech Stack

```
Frontend Framework  →  React 19 + TypeScript
Styling             →  Tailwind CSS v4
Animations          →  Framer Motion
State Management    →  Zustand
Form Handling       →  React Hook Form
Validation          →  Zod
Icons               →  Lucide React
Build Tool          →  Vite
Utility             →  clsx + tailwind-merge
```

---

## 📁 Project Structure

```
blood-and-organ-donor-webpage/
│
├── public/
├── src/
│   ├── components/
│   │   ├── RegistrationForm.tsx   # 3-step donor registration form
│   │   └── SearchSection.tsx      # Donor search UI + results grid
│   │
│   ├── page/                      # Page-level components
│   ├── utils/                     # Utility functions
│   ├── store.ts                   # Zustand state management
│   ├── App.tsx                    # Root component + routing
│   ├── main.tsx                   # React entry point
│   └── index.css                  # Global styles (Tailwind)
│
├── index.html
├── vite.config.ts
├── vercel.json                    # Vercel SPA routing config
├── tsconfig.json
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** v18+ and **npm**

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/TAYAB-HUB/blood-and-organ-donor-webpage.git
cd blood-and-organ-donor-webpage

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
```

The optimized output will be in the `dist/` folder.

---

## ☁️ Deploy to Vercel

### Option 1 — One-Click Deploy (Easiest)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/TAYAB-HUB/blood-and-organ-donor-webpage)

### Option 2 — Import from GitHub

1. Go to [vercel.com/new](https://vercel.com/new)
2. Click **"Add New Project"** → **"Import Git Repository"**
3. Select `TAYAB-HUB/blood-and-organ-donor-webpage`
4. Vercel auto-detects **Vite** — the settings will be:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. Click **Deploy** 🚀

> **Note:** The `vercel.json` in this repo already handles client-side React Router routing — no extra configuration needed!

### Option 3 — Vercel CLI

```bash
npm install -g vercel
vercel login
vercel
```

---

## ⚙️ How It Works

1. **Register** as a donor → fill out the 3-step form (personal info → blood/organ type → contact details)
2. **Submit** → donor is added to the in-memory Zustand store
3. **Search** → filter by donor type, blood group, or city to find matching donors
4. **Connect** → view contact info of matched donors

---

## 🗂️ State Management

The app uses **Zustand** for lightweight, reactive global state:

- `donors[]` — list of all registered donors
- `addDonor(donor)` — registers a new donor
- `searchDonors(filters)` — returns filtered donor results

---

## 🔍 Search Logic

Donors can be filtered by:
- **Type:** Blood / Organ
- **Blood Group:** A+, A−, B+, B−, AB+, AB−, O+, O−
- **Organ:** Kidney, Liver, Heart, Cornea, Lungs
- **City:** Free-text city search

---

## 🛣️ Roadmap

- [ ] 🔐 Firebase Authentication (donor login)
- [ ] 🗄️ Persistent database (Firestore / Supabase)
- [ ] 📧 Email notification to matched donors
- [ ] 📍 Location-based donor map
- [ ] 🌐 Multi-language support

---

## 🤝 Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/my-feature`
3. Commit your changes: `git commit -m "Add my feature"`
4. Push to the branch: `git push origin feature/my-feature`
5. Open a Pull Request

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).

---

<div align="center">
Made with ❤️ for saving lives · <a href="https://github.com/TAYAB-HUB">TAYAB-HUB</a>
</div>
