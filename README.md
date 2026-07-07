# Rising Voices Rwanda Website

This repository contains a responsive, content-rich website with a real backend/CMS for **Rising Voices Rwanda**.

## What is included

- Interactive homepage with:
  - Hero section and clear calls to action
  - Animated impact dashboard
  - About section (story, mission, vision, values, structure)
  - Programs overview with search
  - Impact stories and testimonials
  - Partnerships across Africa
  - Category-based gallery with image/video support
  - News and stories with search
  - Events calendar with registration modal
  - Volunteer, school inquiry, partnership, and newsletter forms
  - Contact section and social links
  - Live chat-style offline message form
- Dedicated program pages for:
  - Debate & Public Speaking
  - Abacus Mental Math
  - Robotics
  - Artificial Intelligence
  - Non-Residential Camps
- Secure admin panel (`admin.html`) for no-code updates of:
  - Impact statistics
  - Partners
  - News stories
  - Events
  - Inquiry status and export
- Backend API with:
  - Authenticated CMS updates
  - Server-stored content shared across devices
  - Form submission ingestion
  - Email, CRM webhook, and Google Sheets integration hooks

## Project structure

- `index.html` - Main website
- `admin.html` - Authenticated CMS dashboard
- `styles/main.css` - Shared styling
- `scripts/data.js` - Fallback content/defaults
- `scripts/api.js` - Frontend API client
- `scripts/main.js` - Homepage rendering and interactivity
- `scripts/admin.js` - Admin panel logic
- `scripts/program-page.js` - Program page rendering
- `programs/*.html` - Dedicated program pages
- `backend/server.js` - Express server and API routes
- `backend/db.js` - File-backed persistence layer
- `backend/integrations.js` - Email/CRM/Google Sheets forwarding
- `content/site-content.json` - Seed CMS content
- `stories/*.html` - News story pages
- `assets/resources/*.md` - Downloadable resource content

## How to use

1. Install dependencies:
   - `npm install`
2. Copy env template:
   - `copy .env.example .env`
3. Start server:
   - `npm run dev`
4. Open:
   - Website: [http://localhost:8787](http://localhost:8787)
   - Admin: [http://localhost:8787/admin.html](http://localhost:8787/admin.html)
5. Default admin credentials (change in `.env`):
   - Email: `admin@risingvoicesrwanda.org`
   - Password: `ChangeMe123!`

## Notes

- Content is persisted on the server in `backend/data/state.json` (generated at runtime).
- Configure SMTP/CRM/Google Sheets values in `.env` to activate integrations.
- Change admin defaults immediately before production deployment.
