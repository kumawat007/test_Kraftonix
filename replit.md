# AeroMake 3D - 3D Model Marketplace

## Overview
AeroMake 3D is a futuristic dark-mode e-commerce landing page / marketplace for RC (Remote Control) items, Drones, Custom 3D Printing Services, and Mini Electronics components. Target audience: hobbyists, engineers, and tech enthusiasts.

## Recent Changes
- 2026-02-06: Initial MVP build with full 3D hero scene, product grid, cart, services section

## Architecture
- **Frontend**: React (Vite) + TypeScript, Tailwind CSS, Three.js + React Three Fiber + Drei
- **3D Engine**: @react-three/fiber v8 + @react-three/drei v9 (React 18 compatible)
- **State Management**: Zustand (cart store)
- **Animations**: Framer Motion
- **Icons**: Lucide React + react-icons/si
- **Backend**: Express.js with in-memory storage
- **Typography**: Space Grotesk (primary), Inter (fallback)

## Theme
- Dark mode only with futuristic industrial aesthetic
- Background: #0a0a0a (HSL 0 0% 4%)
- Primary accent: Cyber Blue (#0ea5e9, HSL 199 89% 48%)
- Secondary accent: Electric Orange (#f97316, HSL 24 95% 53%)
- Glassmorphism cards with subtle borders

## Key Sections
1. **Hero**: Full-screen 3D canvas with interactive drone model, OrbitControls, particle effects
2. **Products**: Filterable grid with glassmorphism cards, 4 categories
3. **Services**: Custom 3D printing section with wireframe torus knot animation
4. **Parts**: Electronics & components catalog
5. **Cart**: Slide-out drawer with Zustand state management

## Project Structure
- `client/src/components/` - All UI components (navbar, hero-scene, product-card, etc.)
- `client/src/lib/cartStore.ts` - Zustand cart state
- `client/src/pages/landing.tsx` - Main landing page
- `server/storage.ts` - In-memory product storage with seed data
- `server/routes.ts` - API endpoints (/api/products)
- `client/public/images/` - Generated product images

## User Preferences
- Futuristic industrial dark theme
- High-performance 3D rendering with Suspense fallbacks
- Clean, tech-inspired typography
