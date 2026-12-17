# Aurelia Studio: wedding photography website
React + Vite + React Router + Lucide. Five pages: Home, Gallery, Services, About, Contact.
## Run
`npm install` then `npm run dev` (build: `npm run build`).
## Replace content
- Text, services, packages, testimonials, gallery: `src/data/content.js` (the only file an admin panel needs to replace with API calls).
- Photos: swap the placeholder files in `public/images/p1.svg ... p12.svg` for your own JPGs and update the `img()` helper in `content.js`.
- Contact details, phone and WhatsApp number: `site` in `content.js`. Prices are placeholders.
- Enquiry form: validates in the browser; connect it to a backend at the TODO in `src/pages/Contact.jsx`.
