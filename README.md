<div align="center">

# LIFE**CONNECT** — Blood & Organ Registry

### *Your Small Act. Their New Beginning.*

[![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-06B6D4?style=flat-square&logo=tailwindcss)](https://tailwindcss.com/)
[![Zustand](https://img.shields.io/badge/Zustand-State-orange?style=flat-square)](https://zustand-demo.pmnd.rs/)
[![Framer Motion](https://img.shields.io/badge/Framer-Motion-0055FF?style=flat-square&logo=framer)](https://www.framer.com/motion/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

> A modern, real-time platform bridging the gap between blood/organ donors and those in urgent medical need — built with a strong social-impact mission.

</div>

---

## 📋 Table of Contents
- [✨ Features](#-features)
- [🧱 Tech Stack](#-tech-stack)
- [📁 Project Structure](#-project-structure)
- [🚀 Getting Started](#-getting-started)
- [⚙️ How It Works](#️-how-it-works)
- [🗂️ State Management](#️-state-management)
- [🔍 Search Logic](#-search-logic)
- [🛣️ Roadmap](#️-roadmap)
- [🤝 Contributing](#-contributing)
- [📄 License](#-license)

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
Frontend Framework  →  React 18 + TypeScript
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
lifeconnect/
│
├── public/
├── src/
│   ├── components/
│   │   ├── RegistrationForm.tsx   # 3-step donor registration form
│   │   └── SearchSection.tsx      # Donor search UI + results grid
│   │
│   ├── store.ts                   # Zustand global state + search logic
│   ├── utils/
│   │   └── cn.ts                  # Tailwind class merge utility
│   │
│   ├── App.tsx                    # Root layout: Nav, Hero, Stats, Footer
│   ├── main.tsx                   # React entry point
│   └── index.css                  # Tailwind base import
│
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) `v18+`
- npm or yarn

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/your-username/lifeconnect.git

# 2. Navigate into the directory
cd lifeconnect

# 3. Install dependencies
npm install

# 4. Start the dev server
npm run dev
```

App runs at **`http://localhost:5173`** 🎉

### Production Build

```bash
npm run build
```

Output goes to `/dist` — deploy to Vercel, Netlify, or any static host.

---

## ⚙️ How It Works

```
┌─────────────────┐     ┌──────────────────┐     ┌──────────────────────┐
│  1. REGISTER    │────▶│   2. SEARCH       │────▶│  3. CONNECT          │
│                 │     │                  │     │                      │
│ Donor fills in  │     │ Patient filters  │     │ Direct phone call    │
│ 3-step form →   │     │ by type, group   │     │ to matched donor     │
│ stored in state │     │ and city         │     │ via tel: link        │
└─────────────────┘     └──────────────────┘     └──────────────────────┘
```

### Registration Steps

| Step | Fields |
|---|---|
| Step 1 | Donation Type — `Blood` or `Organ` |
| Step 2 | Full Name + Blood Group / Organ Type |
| Step 3 | City + Contact Number |

---

## 🗂️ State Management

Powered by **Zustand** — lightweight, zero-boilerplate global state.

```ts
interface User {
  id: string;
  name: string;
  type: 'donor' | 'requester';
  donationType: 'blood' | 'organ';
  group?: string;        // e.g. "A+", "O-", "Kidney"
  location: string;
  contact: string;
  status: 'available' | 'busy';
}
```

Pre-seeded with **12 sample donors** across multiple cities so search works immediately on first run.

---

## 🔍 Search Logic

```ts
searchUsers: (type, group, location) =>
  users.filter(u =>
    u.type === 'donor' &&
    u.donationType === type &&
    (group === '' || u.group === group) &&
    (location === '' || u.location.toLowerCase().includes(location.toLowerCase()))
  )
```

- **Type** — required (`blood` or `organ`)
- **Group** — optional, blank returns all
- **Location** — case-insensitive partial match (`"new"` → `"New York"`)

---

## 🛣️ Roadmap

- [ ] 🔐 User Authentication (JWT / OAuth)
- [ ] 🗺️ Map-based location picker
- [ ] 🔔 Real-time push notifications for urgent requests
- [ ] 📊 Admin dashboard for hospital partners
- [ ] 🌐 Multi-language support (i18n)
- [ ] 📱 React Native mobile app
- [ ] 🏥 Hospital & blood bank API integration
- [ ] 🤖 AI-powered compatibility matching

---

## 🤝 Contributing

```bash
# Fork → branch → commit → push → PR

git checkout -b feature/your-feature-name
git commit -m "feat: your feature description"
git push origin feature/your-feature-name
```

---

## 📄 License

MIT License — see [LICENSE](LICENSE) for details.

---

<div align="center">

Made with ❤️ to save lives. **Give it a ⭐ if it helped you!**

</div>
