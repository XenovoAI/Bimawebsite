# Beema Partners Sehore

Static, mobile-first insurance enquiry website. No build or server-side dependencies.

## Preview

Run `python -m http.server 3000` in this folder, then visit http://localhost:3000.

## Deploy

Publish the files to any static HTTPS host and connect beemapartnersehore.in. Configure the host to serve 404.html for unknown routes. Set suitable cache and security headers in the hosting configuration. Update canonical URLs, sitemap and structured data if the domain changes.

## Included

13 homepage sections, persistent Hinglish/English toggle, responsive menu, WhatsApp quote drafts, optional email contact draft, click-to-call, mobile action bar, accessible FAQs, local SVG artwork, metadata, structured data, sitemap, favicon, draft legal pages and a 404 page.

Forms do not send automatically or store leads. They open WhatsApp or the user's email client with a draft; the user sends it. No backend is required. Native validation accepts a 10-digit Indian mobile number, optionally prefixed with +91.

## Before launch

- Verify business identity, insurance distribution permissions and IRDAI registration. Replace the explicit pending registration text with approved details.
- Confirm authorized insurer relationships. The insurer name grid is an availability reference, not a verified partnership claim.
- Replace illustrative customer stories with verified, consented testimonials and replace team initials with real photos if desired.
- Review privacy and terms templates with the business; they are explicitly drafts. Remove noindex from approved legal pages if desired.
- Unsupported customer counts, 98% claim settlement, lowest-price, 5-minute issuance and 24/7 response claims are intentionally omitted.
- Verify postal address, map location, phone numbers and email delivery with the owner.
- Export social.svg to a 1200×630 PNG and update og:image for social platforms that do not render SVG previews.
- Google Fonts and the lazy-loaded Google Maps embed require internet. Fonts fall back to system fonts. No raster image payloads are used.
- Validate on actual mobile devices and measure production performance on the deployed host. No sub-3-second performance claim has been verified.

## Brand update

The site now uses the supplied logo's navy-and-white direction, with a restrained champagne accent. `logo.svg` is a vector recreation of the reference shown in chat, rather than the original uploaded image file. Replace it with the original vector artwork when available for exact brand fidelity. Header, footer, favicon and social artwork share this identity. Product cards use consistent inline SVG line icons.

Run `node verify.cjs` for the dependency-free functional smoke check. This checks rendering counts, language switching, form draft URLs, JSON-LD, anchor targets and local asset references; it is not a browser layout test.

## Live Vercel deployment

Production: https://beema-partners-sehore.vercel.app

Project: beema-partners-sehore. This folder is linked through `.vercel/` (not committed). To publish updates using the signed-in CLI, run `vercel.cmd deploy --prod --yes`. Deployment settings live in `vercel.json`; `.vercelignore` excludes development files and archives. The canonical, Open Graph, structured-data and sitemap URLs currently use the live Vercel domain. Update them when connecting an owned custom domain.

## Current website

Brand promise: BEEMA PARTNERS — Built for Agents. Designed for Growth. Your Trusted Partner in Insurance Distribution. Trust. Support. Growth.

The homepage includes the classic grouped insurance selector, third-party enquiry cards, assistance shortcuts and a compact 42-company logo directory. Logos are served from local assets; provenance is recorded in assets/insurers/sources.json. Original image downloads and research pages are excluded from Git and deployment. Kunal Vishwakarma: +91 73546 75529. Contact email: BEEMAPARTNERS@GMAIL.COM.


## Main domain update

The intended main domain is https://shridevkripaassociates.in. It and www.shridevkripaassociates.in are added to the Vercel project. Canonical, Open Graph, structured-data, robots and sitemap URLs use this domain. GoDaddy DNS must retain the root A record 76.76.21.21 and remove conflicting root A records 3.33.130.190 and 15.197.148.33. The existing www CNAME to shridevkripaassociates.in may stay. The Vercel fallback address remains https://beema-partners-sehore.vercel.app.
