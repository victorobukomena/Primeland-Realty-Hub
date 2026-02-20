# Primeland Realty Nigeria - Website

## Overview
A professional multi-page website for Primeland Realty, a Nigerian real estate agency. Built with React + Express + PostgreSQL.

## Project Architecture
- **Frontend**: React with Wouter routing, TailwindCSS, Shadcn UI components
- **Backend**: Express.js with PostgreSQL (Drizzle ORM)
- **Design**: Navy blue (#1A3C5E), white, gold (#C9A84C) color scheme
- **Fonts**: Plus Jakarta Sans (body), Playfair Display (headings)

## Pages
- `/` - Home (hero, stats, why choose us, featured properties, testimonials, newsletter CTA)
- `/about` - About Us (story, mission/vision, values, team, differentiators)
- `/services` - Services (6 real estate services with feature lists)
- `/properties` - Properties (7 listings with search + type/category filters)
- `/contact` - Contact Us (contact form, details, Google Maps embed)

## Key Files
- `client/src/components/Navigation.tsx` - Responsive nav with mobile menu
- `client/src/components/Footer.tsx` - Footer with social links
- `client/src/pages/` - All page components
- `shared/schema.ts` - Database schemas (users, contactMessages)
- `server/routes.ts` - API endpoints (POST /api/contact)
- `server/storage.ts` - Database storage layer

## API Endpoints
- `POST /api/contact` - Submit contact form message

## Running
- `npm run dev` starts the Express + Vite dev server on port 5000
