# Homepage Jiugong

## Project Overview
This project is a React-based video/content streaming homepage, styled to resemble modern streaming platforms. It features a dark-themed UI with multiple content sections, including "Continue Watching", "Staff Picks", and categorized video lists. The application utilizes a component-based architecture with a heavy focus on visual presentation using Tailwind CSS.

## Tech Stack
*   **Framework:** React 18
*   **Build Tool:** Vite 7
*   **Language:** TypeScript 5.8
*   **Styling:** Tailwind CSS 3.4
*   **Animations:** Framer Motion, GSAP
*   **3D/Physics (Potential):** Three.js, Cannon-es, Matter.js (included in dependencies)

## Key Features
*   **Responsive Layout:** Designed with a mobile-first approach using Tailwind's responsive modifiers.
*   **Custom Design System:**
    *   **Colors:** Background (`#222222`), Surface (`#281942`), Accent (`#D6A562`).
    *   **Fonts:** Montserrat (Sans), Noto Serif Display (Serif).
*   **Interactive Components:**
    *   **Cards:** Versatile card component supporting wide variants, progress bars, tags, and numerical rankings.
    *   **Sections:** Horizontal scrolling containers for content discovery.

## Getting Started

### Prerequisites
*   Node.js (v18+ recommended)
*   npm or yarn

### Installation
```bash
npm install
```

### Development
Start the development server:
```bash
npm run dev
```

### Build
Build for production:
```bash
npm run build
```

## Project Structure

```
src/
├── assets/          # Static images (card thumbnails, etc.)
├── components/      # Reusable UI components
│   ├── Card.tsx     # Main content display card
│   ├── Section.tsx  # Horizontal scrolling section wrapper
│   ├── Header.tsx   # Navigation bar
│   ├── Hero.tsx     # Large top banner area
│   └── Footer.tsx   # Page footer
├── pages/
│   └── Home.tsx     # Main homepage layout assembly
├── App.tsx          # Root component
├── main.tsx         # Entry point
└── index.css        # Global styles & Tailwind directives
```

## Component Architecture

### `Card.tsx`
The core display unit. It accepts the following props:
*   `variant`: 'default' (standard aspect ratio) or 'wide' (for "Continue Watching").
*   `rank`: Optional number for "Staff Picks" (displays a large background number).
*   `progress`: Optional percentage for playback progress bars.
*   `tag`: Optional text badge (e.g., "Recently Added").

### `Home.tsx`
Orchestrates the layout by stacking multiple `Section` components, each mapping data to `Card` components.
