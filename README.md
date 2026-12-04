# Protea Khula Digital

A responsive website foundation for Protea Khula Digital, a South African website design and digital development agency.

## Positioning

**Web Design. Development. Digital Growth.**

Primary service: website design and development.  
Target market: businesses across South Africa, across industries.

## Technology

- React 18
- Vite 6
- Tailwind CSS 4 with the official Vite plugin
- React Router
- Lucide React

## Run locally

Install Node.js LTS, then:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, usually http://localhost:5173.

## Production build

```bash
npm run build
npm run preview
```

## Routes

- `/` Home
- `/services` Website Services
- `/work` Our Work (demonstration concepts)
- `/digital-solutions` Digital Solutions
- `/about` About
- `/contact` Contact

## Important before launch

- Replace all placeholder visuals with licensed or client-approved images.
- Replace example contact details and social links with confirmed business accounts.
- The contact form uses Formspree when configured. Copy `.env.example` to `.env.local`, replace the placeholder with your real Formspree endpoint, and restart the Vite server.
- The form cannot submit until a real endpoint is configured. Do not publish with the placeholder endpoint.
- A starter privacy notice is available at `/privacy`. Before launch, complete the provider, retention, Information Officer, security and cross-border processing details; obtain appropriate legal/compliance review for POPIA.
- Add real project screenshots and testimonials only with permission.
- Review service scope, pricing, hosting, maintenance, terms and cancellation policies before publishing offers.
- Verify SEO metadata, analytics, accessibility and mobile behaviour before deployment.


## Indicative service pricing

### Once-off website development
- Starter Website: R2,500
- Professional Website: R6,500
- E-commerce Website: R14,000

### Monthly website maintenance
- Essential Care: R350/month
- Growth Care: R650/month
- Business Care: R1,200/month

These are proposed introductory prices. Confirm final scope and quotation in writing. Domain, hosting, premium third-party services, payment provider charges, extensive content work and work outside maintenance allowances may be charged separately.


## Contact form setup

1. Create a Formspree form and configure its notification destination to the business inbox.
2. Copy `.env.example` to `.env.local`.
3. Replace the placeholder `VITE_FORMSPREE_ENDPOINT` with the endpoint shown by Formspree.
4. Restart the development server and submit a test enquiry.
5. Confirm that the notification arrives, check spam, and review the provider's data-processing and retention terms.

The endpoint is intended to be public in a browser-based form; never put private API keys or email passwords in `VITE_` variables. Add provider-side spam protection and domain restrictions where available. The included privacy notice is a starting draft and must be completed before collecting real enquiries.
