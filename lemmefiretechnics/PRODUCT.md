# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: people at Belgian companies who book safety training for staff — HR, prevention advisers (conseiller en prévention / preventieadviseur), facility or site managers. They need a credible trainer for the legal fire-fighting team (équipier de première intervention / eerste interventieploeg) or first aid, often arriving from a Google Ads click or a search, comparing a few providers, and wanting to send a request quickly.

Secondary: professional firefighters and fire services looking for advanced modules (CFBT, vehicle extrication, forcible entry, USAR). These courses are given at the Brussels fire school; on the site they are mainly proof of expertise.

Also: individuals wanting first aid or fire training, and aspiring firefighters.

## Product Purpose

The marketing and booking site of Lemme Fire Technics BV: fire-safety, first-aid and technical-rescue training taught by David Leemans. Success is a contact-form request (or e-mail) from a company that wants a course, in French, Dutch or English.

## Positioning

Taught by a serving Brussels professional firefighter (since 2006, Sergent at the Anderlecht station, section chief, ex-military, training as officer), not a generic prevention-service catalogue. Courses are built from real interventions, given on site at the client's premises anywhere in Belgium (and abroad: China, Portugal), in FR, NL or EN, tailor-made.

## Operating Context

- Visitors land from Google Ads (/formations, /contact), organic search (course and level pages), and Google Business Profile.
- The only conversion path is the contact form (EmailJS → David's mailbox) or e-mail. No phone number, no online booking, no prices.
- Companies compare against large providers (Mensura, Securex, Croix-Rouge, Volta/Afirst).
- Belgian legal context: employers must train a fire-fighting service (Code du bien-être au travail, Livre III Titre 3).

## Capabilities and Constraints

- Vite + React 18 + TypeScript + Tailwind, react-router; every page is prerendered at build time (FR at /, NL at /nl, EN at /en, translated URLs). SEO titles/H1s were just optimised and must keep their wording.
- Content lives in src/data (formations, levels, brevets, gallery images) and src/i18n/locales; images go through scripts/optimize-images.mjs (WebP srcsets), videos through scripts/optimize-videos.mjs.
- Performance and GDPR matter: nothing third-party loads before consent; no web fonts from Google's servers (self-host if any).
- Courses: civilian — Équipier de Première Intervention (3 levels), Aide Médicale Urgente (RCP & premiers soins); firefighter — Lutte contre l'incendie (CFBT niveau 2), Secours technique (USAR Light, secours routier léger, forcement de porte).

## Brand Commitments

- The round Lemme Fire Technics logo (public/logo.png) stays as is.
- Red stays the signature colour (how it is used may change).
- Everything else about the current look (black background, red-orange gradients, glow badges) may change.
- Voice: first person, David speaking ("Je", "Contactez-moi"), direct and concrete.

## Evidence on Hand

- Real photos of trainings, equipment and David: public/CFBT, public/epi, public/premier_soin, public/st_vl, public/usar, public/Forcement_de_porte, public/materiel, public/groupe, public/david, public/chine, public/cours, public/instructeurs; instructor certificates in public/brevet (src/data/brevets.ts).
- Eight short training videos (public/videos), shown on level pages.
- Confirmed figures: 20+ years of experience, 500+ students, 10+ certificates (brevets).
- Training given in China (public/chine).
- No testimonials, client names or reviews yet; Google reviews may come later. Do not invent any.

## Product Principles

1. Credibility over spectacle: a prevention adviser must trust this trainer within seconds.
2. Real field experience is the differentiator; show the real person, real photos, real equipment.
3. Every page leads to the contact request, without pressure.
4. Three languages and search visibility are part of the product, not an afterthought.
5. Fast and private by default.
