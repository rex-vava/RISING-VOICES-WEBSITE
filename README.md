# Rising Voices Rwanda Website

This repository contains a responsive, content-rich website scaffold for **Rising Voices Rwanda**, based on the provided concept note.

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
- Simple admin panel (`admin.html`) for no-code updates of:
  - Impact statistics
  - Partners
  - News stories
  - Events
  - Inquiry export

## Project structure

- `index.html` - Main website
- `admin.html` - Admin dashboard for content updates
- `styles/main.css` - Shared styling
- `scripts/data.js` - Default structured content and local storage helpers
- `scripts/main.js` - Homepage rendering and interactivity
- `scripts/admin.js` - Admin panel logic
- `scripts/program-page.js` - Program page rendering
- `programs/*.html` - Dedicated program pages

## How to use

1. Open `index.html` in your browser.
2. Open `admin.html` to update site content without coding.
3. Data updates are stored in browser local storage and reflected on the site.

## Notes

- Form submissions are saved in browser local storage for demo/prototype behavior.
- For production, connect forms to a backend service and replace local storage with a database/CMS.
- Partner logo support can be added by extending the `partners` structure in `scripts/data.js`.
