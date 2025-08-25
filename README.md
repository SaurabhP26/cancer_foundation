# cancer_foundation
This is the completed website for Cancer Relief India, packaged and ready for deployment. The site aligns with the roadmap you provided and incorporates a modern design, responsive layout, emotional imagery, and the essential features you described:

Pages: Home (impact counters, testimonials, hero section with abstract background), About (mission, vision, values, leadership profiles, trust badges), Donate (secure donation form with one-time/monthly options), Stories (inspirational patient stories), Events (upcoming awareness/fundraising events), Get Involved (volunteer/fundraising/corporate partnership opportunities plus volunteer sign‑up form), and Contact (contact info + contact form).

Design & UX: Built with Tailwind CSS via CDN and custom fonts (Playfair Display & Inter) for readability and warmth. The site features an abstract hero image (lavender/pink tones) created specifically for this project to evoke hope and healing.

Functionality: Impact counters animate up to real metrics, forms show success messages on submission, responsive navigation with mobile menu, trust badges highlighting 12A/80G registration, and placeholders for Stripe integration. All forms reset and provide instant feedback; backend hooks can be integrated later to connect Stripe, email automations, or databases.

Scalability & Deployment: You can deploy this static site directly to platforms like Vercel or Netlify. For full donation processing and CMS integration, follow the roadmap’s guidance to hook the front‑end forms into a backend (Node.js/Firebase) and CMS (Sanity/Headless WordPress). The current code demonstrates structure and styling while keeping third‑party integrations modular.

Next Steps: Replace placeholder telephone numbers and addresses with real information, plug in your Stripe publishable key and server endpoints for the donation form, and connect volunteer/contact forms to your database or email automation service. The abstract hero image is stored in images/hero.png for easy replacement if you wish to swap in a different visual later.
