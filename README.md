# KINDFOLIO. — A Little Home for Your People

[![React](https://img.shields.io/badge/React-19.3-61dafb?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8.3-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Axios](https://img.shields.io/badge/Axios-1.21-5A29E4?style=flat-square&logo=axios&logoColor=white)](https://axios-http.com/)
[![Lucide](https://img.shields.io/badge/Icons-Lucide-F56565?style=flat-square)](https://lucide.dev/)
[![Design](https://img.shields.io/badge/Design-Anti--AI%20Editorial-cb997e?style=flat-square)](#-anti-ai-ui-visual-identity)

> **University TP N°7 – API Consumption in React**  
> *Crafted under the **Anti-AI UI Design Philosophy** as an authentic, bespoke digital address book & stationer's ledger.*

---

## 📖 Table of Contents

- [Overview](#-overview)
- [Anti-AI UI Visual Identity](#-anti-ai-ui-visual-identity)
- [Color Palette & Typography](#-color-palette--typography)
- [Core Features](#-core-features)
- [Component Architecture](#-component-architecture)
- [TP N°7 Requirements Compliance](#-tp-n7-requirements-compliance)
- [Tech Stack](#-tech-stack)
- [Getting Started](#-getting-started)
- [Available Scripts](#-available-scripts)
- [License](#-license)

---

## 🌿 Overview

**KINDFOLIO.** is a bespoke digital address book built with **React 19** and **Vite**. Connecting to the [JSONPlaceholder Users API](https://jsonplaceholder.typicode.com/users), it transforms standard mock user data into a tactile, vintage-inspired personal stationery ledger. 

Rejecting modern cookie-cutter SaaS templates, Kindfolio reimagines user directory navigation through physical stationery metaphors: unbleached cotton paper surfaces, Smyth-sewn ledger rulings, monogram ink stamps, and traditional thumb-index filing.

---

## 🏛️ Anti-AI UI Visual Identity

Modern software frequently suffers from generic AI-generated aesthetic homogeny: neon purple gradients, gratuitous `backdrop-filter` glassmorphism, floating drop-shadowed bubbles, and generic Inter typography. 

**KINDFOLIO.** adopts an **Anti-AI Design Manifesto** inspired by heirloom stationers' archival registries, library card catalogs, and letterpress bookplates:

| Conventional Modern SaaS | The Kindfolio Anti-AI Approach |
| :--- | :--- |
| Frosted glass & neon gradients | Pure tactile cotton paper (`#ffe8d6`) with double hairline ink rules |
| Floating cards with heavy shadows | Letterpress catalog index cards & Smyth-sewn ruled ledger sheets |
| Plain pagination or infinite scroll | Tactile **A–Z Thumb-Index tabs** mimicking physical leather address books |
| Generic rounded pills & glowing badges | Archival folio serials (`Folio No. 04`), wax seal monograms & bracketed tags |
| Uninspired stock vector illustrations | Authentic woodcut/intaglio botanical bookplate art with olive branch motifs |
| Silent automated layouts | Stationer’s Colophon detailing typographic and technical provenance |

---

## 🎨 Color Palette & Typography

### Palette Tokens

| Swatch | Color Name | Hex Code | Purpose |
| :---: | :--- | :--- | :--- |
| <img src="https://via.placeholder.com/18/cb997e/000000?text=+" width="18" height="18" /> | **Terracotta** | `#cb997e` | Wax seals, active thumb tabs, primary action CTAs |
| <img src="https://via.placeholder.com/18/ddbea9/000000?text=+" width="18" height="18" /> | **Dusty Peach** | `#ddbea9` | Secondary card fills, unbleached book edges |
| <img src="https://via.placeholder.com/18/ffe8d6/000000?text=+" width="18" height="18" /> | **Soft Cream** | `#ffe8d6` | Cotton paper background surface |
| <img src="https://via.placeholder.com/18/b7b7a4/000000?text=+" width="18" height="18" /> | **Warm Gray** | `#b7b7a4` | Ruled ledger guidelines, pencil annotations, muted borders |
| <img src="https://via.placeholder.com/18/a5a58d/000000?text=+" width="18" height="18" /> | **Sage Green** | `#a5a58d` | Botanical accents, status chips, organizational badges |
| <img src="https://via.placeholder.com/18/6b705c/000000?text=+" width="18" height="18" /> | **Deep Olive** | `#6b705c` | Primary ink typography, editorial serif titles, hairline rules |

### Editorial Typography

- **Playfair Display**: High-contrast editorial serif used for mastheads, person names, section titles, and drop-caps.
- **DM Sans**: Geometric, legible sans-serif for tabular data (email, telephone, coordinates, search queries).
- **Cormorant Garamond**: Classic book italic used for catalog serials (*"Folio No. 01"*), section subtitles, and marginalia.

---

## ✨ Core Features

- 📇 **Dual Presentation Modes**:
  - **Catalog Index Cards**: Archival file cards with personalized monogram stamps, full details, and action tools.
  - **Ruled Ledger Sheet**: A compact tabular view modeled after accounting daybooks with alternating ruled lines.
- 🔤 **A–Z Thumb-Index Quick Jumper**: Instant letter-based filtering with live active counts, replicating traditional edge-cut tabbed directories.
- 🔍 **Live Search Catalog**: Case-insensitive filtering across contact names, emails, and affiliations with immediate match tallies.
- 📋 **One-Click Clipboard Copy**: Built-in clipboard copying for contact emails and telephone numbers with tactile confirmation states.
- ⚡ **Robust Asynchronous Lifecycles**:
  - Tactile stationery skeleton loaders during network latency.
  - Archival telegram-style error banners with one-click retry triggers.
- 📜 **Interactive Ex-Libris Modal**: Detailed story dialog showcasing the artistic provenance, typography, and architectural goals of the project.

---

## 📁 Component Architecture

```
src/
├── assets/              # Botanical hero illustrations and SVGs
├── components/
│   ├── Header.jsx       # Archival masthead with ex-libris badge, entry tally & modal triggers
│   ├── UserList.jsx     # API ingestion, view toggle, search & A-Z thumb-index orchestration
│   ├── UserCard.jsx     # Reusable contact card & ledger row with copy-to-clipboard interactions
│   ├── SearchBar.jsx    # Stationer's catalog query bar with real-time match counter
│   └── Footer.jsx       # Vintage colophon, fleuron dividers & technical credit
├── App.jsx              # Frontispiece hero layout, statistics ribbons & Ex-Libris modal
├── main.jsx             # React DOM entry point
└── index.css            # Complete bespoke CSS design system (Zero third-party CSS frameworks)
```

---

## ⚡ TP N°7 Requirements Compliance

| Requirement | Implementation Details | Status |
| :--- | :--- | :---: |
| **API Endpoint** | Fetches remotely from `https://jsonplaceholder.typicode.com/users` | ✅ Complete |
| **State Declaration** | `users` state declared via `useState([])` | ✅ Complete |
| **Loading State** | `loading` state paired with custom stationery skeletons | ✅ Complete |
| **Error Handling** | Telegram error card with reusable `fetchUsers` retry trigger | ✅ Complete |
| **API Client** | Asynchronous retrieval powered by `axios.get()` storing `response.data` | ✅ Complete |
| **Initial Fetch** | `useEffect()` hook executes request on component mount | ✅ Complete |
| **Props Propagation** | Granular contact entity passed into `UserCard.jsx` via props | ✅ Complete |
| **Dynamic Rendering** | Efficient `.map()` rendering with unique key bindings | ✅ Complete |
| **Required Fields** | Renders `name`, `email`, `phone`, `address.city`, and `company.name` | ✅ Complete |
| **Search Function** | Live case-insensitive search by user name with empty feedback states | ✅ Complete |
| **Alphabetical Filter** | Thumb-index tabs (`A-Z`) for instantaneous alphabetical jumping | ✅ Complete |
| **View Modes** | Switch between tactile Index Cards and Ruled Ledger Sheet | ✅ Complete |
| **Total Count** | Real-time entry counter synchronized across navigation and list header | ✅ Complete |

---

## 🛠️ Tech Stack

- **Framework**: [React 19](https://react.dev/)
- **Build Tool**: [Vite 8](https://vitejs.dev/)
- **Data Fetching**: [Axios](https://axios-http.com/)
- **Iconography**: [Lucide React](https://lucide.dev/)
- **Styling**: Handcrafted CSS3 (CSS Variables, Flexbox, Grid, Custom Keyframes)
- **Data Provider**: [JSONPlaceholder](https://jsonplaceholder.typicode.com/)

---

## 🚀 Getting Started

### Prerequisites

Ensure you have **Node.js** (v18.0.0 or higher recommended) and **npm** installed on your workstation.

```bash
node -v
npm -v
```

### Installation

1. Clone or navigate to the project directory:
   ```bash
   cd kindfolio
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Launch the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to:
   ```
   http://localhost:5173
   ```

---

## 📜 Available Scripts

| Command | Action |
| :--- | :--- |
| `npm run dev` | Runs the development server with Hot Module Replacement (HMR). |
| `npm run build` | Compiles and bundles production-ready assets into the `dist/` directory. |
| `npm run preview` | Locally serves the production build for verification. |

---

## 📄 License

This project was developed for **University TP N°7 – API Consumption in React**. Feel free to use and adapt this project for educational and personal portfolio purposes.
