# TechMood Technology

**One Ecosystem. Many Possibilities. — منظومة واحدة، إمكانيات بلا حدود.**

The corporate website for **TechMood Technology**, the parent company that develops an ecosystem of 19 distinct digital products and platforms.

موقع الشركة الأم **TechMood Technology** الذي يعرض منظومة 19 منتجًا ومنصة رقمية، مع روابطها ومجالات عمل الشركة.

## Website / الموقع

Open `index.html` in a browser or serve the directory with any static web server. No build step, API keys, database, or environment variables are required. Deployable as a static site to Vercel.

يمكن تشغيل الموقع مباشرة بفتح `index.html` أو باستخدام خادم ملفات ثابت. لا يحتاج الموقع إلى قاعدة بيانات أو مفاتيح أو خطوات بناء.

**Features / المزايا**
- Responsive Arabic (RTL) and English (LTR) experience.
- Light and dark themes, with saved preferences.
- Nineteen venture cards, search, sector filters, and accessible details.
- Verified public website links only; no invented destinations or launch statuses.
- Reused original brand mark from TechMood's public `techmood` repository.

## Product links / روابط المنتجات

The current **19-product list** and its verified public Vercel domains are maintained in [docs/PRODUCTS.md](docs/PRODUCTS.md). The official product is **MentorMood**, not the old “TechMood Platform” name. The former SharkMood domain is not counted separately from SharksMood.

The founder's portfolio and the Jamal Badawi memorial are linked from the company website but do not count as products. Published URLs and successful builds do not prove that all workflows are production-ready.

## Architecture / الهيكل

- `TechMood Technology`: parent company, strategy, design, governance, partnerships.
- `TechMood Core`: proposed optional shared services (identity, notifications, AI, APIs, analytics). **These integrations are not presumed implemented.**
- Products keep their own source code, deployment, permissions, and domain-specific data.
- This repository is **not** the application repository `techmoodtech` and does not contain product backend code.

## Files
- `index.html` — semantic landing page and SEO metadata.
- `styles.css` — responsive design system, themes, mobile navigation.
- `app.js` — bilingual text, catalog, filters and product details.
- `assets/techmood-mark.svg` — self-contained original TechMood logo.
- `docs/PRODUCTS.md` — canonical portfolio listing.

## Review and safe deployment

All changes were made on the separate branch `feat/corporate-website-2026`. This company website is distinct from the MentorMood learning product and does not change Supabase or other product repositories.

## Maintenance

Update the `PRODUCTS` collection in `app.js` to change a product description, add a verified external link, or adjust a category. Keep portfolio totals aligned with the current 19-product catalog. Avoid inserting secrets, personal user data, or unverified claims in this public repository.
