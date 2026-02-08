# Diona - Premium Headlight Polishing Website

## Overview
Business website for Diona, a headlight polishing and automotive detailing service. Built with a sleek navy blue and charcoal design in Serbian language.

## Recent Changes
- 2026-02-08: Initial build with hero, services, about, contact sections
- 2026-02-08: Translated to Serbian, added warranty stickers, gradient logo, social icons
- 2026-02-08: Full-stack conversion - contact form now saves to PostgreSQL database
- 2026-02-08: Interactive service cards with detailed pricing modals
- 2026-02-08: Gallery preview section on homepage + dedicated /galerija page with photo/video filtering and lightbox

## Project Architecture
- **Frontend**: React + Vite + Tailwind v4 + Framer Motion
- **Backend**: Express.js with API routes
- **Database**: PostgreSQL with Drizzle ORM
- **Routing**: wouter (frontend), Express (backend API)
- **Fonts**: Outfit (display), Inter (body)

### Key Files
- `client/src/pages/Home.tsx` - Main landing page
- `client/src/pages/Gallery.tsx` - Full gallery page with filtering and lightbox
- `client/src/components/sections/` - Hero, Services, About, GalleryPreview, Contact sections
- `client/public/media/` - 6 photos (.jpg) + 6 videos (.mp4)
- `client/src/components/layout/` - Navbar, Footer
- `shared/schema.ts` - Database schema (inquiries table)
- `server/routes.ts` - API routes (POST/GET /api/inquiries)
- `server/storage.ts` - Database storage interface
- `server/db.ts` - Database connection

### API Endpoints
- `POST /api/inquiries` - Submit contact form (name, email, message)
- `GET /api/inquiries` - List all inquiries

## User Preferences
- Language: Serbian
- Colors: Deep navy blue + charcoal
- Style: Clean, modern, premium automotive aesthetic
- Social: Instagram, TikTok, Gmail icons (black/blue themed)