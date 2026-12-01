# 🍢 Mataam Shinwari (مطعم شنواری)
### Official Brand & Showcase Website | ذائقہ روایت کا

A premium, modern restaurant landing page and digital brand presence for **Mataam Shinwari**, located in Hyderabad, Sindh, Pakistan. Designed with a luxury aesthetic that celebrates authentic Shinwari culture, traditional Pakistani heritage, and open-flame cooking.

---

## ✨ Highlights & Features

- **🔥 Cinematic Brand Identity:** Warm cream canvas paired with deep charcoal, flame orange, and royal maroon inspired by traditional embers and Shinwari karahi culture.
- **📜 Bilingual Typography:** Native support for Urdu calligraphy and English editorial styling using Gulzar, Noto Nastaliq Urdu, Playfair Display, and Cormorant Garamond.
- **✨ Animated Preloader:** Custom brand loader with flame glow transitions into the hero section.
- **🍖 Signature Menu Showcase:** An editorial visual catalog featuring Dum Pukht, Peshawari Karahi, White Karahi, Chicken Cheese Handi, Gola Kabab, and more.
- **📸 From Fire to Table:** An immersive photo gallery spotlighting the restaurant's authentic kitchen crafts and table service.
- **⭐ Genuine Guest Reviews:** Verified customer ratings, feedback, and social proof.
- **📍 Location & Direct Contact:** Instant directions to Autobahn Road, Hyderabad, call-to-order links, and official social media integrations (Instagram & Facebook).
- **📱 Fully Responsive:** Optimized across desktop, tablet, and mobile screens.

---

## 🛠️ Tech Stack

- **Framework:** Next.js (App Router, Turbopack)
- **Styling:** Tailwind CSS v4
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Typography:** Google Fonts (`Playfair Display`, `Cormorant Garamond`, `Inter`, `Manrope`, `Gulzar`, `Noto Nastaliq Urdu`)
- **Hosting:** Netlify (with `@netlify/plugin-nextjs`)

---

## 🚀 Getting Started

### Installation

1. Navigate to the app directory:
   ```bash
   cd app-build
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📜 Credits & Rights

Developed with passion by **Wisdom Tech**.  
All rights reserved © 2026 **Mataam Shinwari**.

## Guest feedback setup

The feedback form is available at `/feedback?code=...` when `FEEDBACK_ACCESS_CODE` and `FEEDBACK_STORE_NAME` are set as server-side Netlify environment variables. Use different store names and access codes for production and deploy previews. Generate a long random value, configure it for the intended deployment context, and put the full HTTPS URL in the restaurant QR code. Do not commit the value or put a link to it on the public site. Replacing the value invalidates existing QR codes.

A shared QR URL can be copied; it does not verify a visit. Bill IDs are recorded as supplied, not verified. Reviews are published immediately. The public API omits bill IDs, but customers should avoid including private details in the public review text. Staff with access to the Netlify project can inspect the configured feedback store under Data & Storage > Blobs, including bill IDs. Restrict project access accordingly.

To investigate a review, open the production feedback store in Netlify under Data & Storage > Blobs. Each submission is stored under its UTC submission timestamp and a unique ID; open that timestamp and download the record to view its `billId`, rating, text, and displayed name. Match the bill ID against the restaurant's billing records. The preview store contains test data and is separate from production. The built-in browser used for testing could not reach Netlify's download endpoint, so verify downloads from the staff browser before relying on this workflow.

Netlify Blobs is required for storage; the feedback API returns an error outside a configured Netlify environment. Test with an isolated Netlify deployment or Netlify Dev, not a production store: site-wide stores are shared across deploys. Public reads show up to 50 recent submissions. One Netlify edge rule applies a shared limit of 30 requests per minute per IP and domain across `/feedback` and `/api/feedback`; a second protects the admin page. Verify both rules in the deploy log. Enforcement may be delayed and shared restaurant networks may reach the limit. Moderation is not yet implemented; assess abuse protection before publication.

The private staff page is `/admin/feedback`. Configure a separate, random `FEEDBACK_ADMIN_PASSWORD` of at least 24 characters as a secret in the appropriate Netlify deploy context, scoped to Functions. Sign in with username `admin` and that password. Keep the password separate from the guest QR code. The page is unavailable until configured; the Netlify edge rule limits access attempts per IP and domain.

## Restaurant admin

Open `/admin` and sign in with `FEEDBACK_ADMIN_PASSWORD`. The staff session expires after eight hours. Staff can add or rename categories, add dishes, edit prices, move dishes between categories, and hide or restore them in the priced menu. Enter multi-size prices as `Half 850 · Full 1,600`. Save opening and closing times in Hyderabad local time. A closing time earlier than opening is the following day.

For local development, set `FEEDBACK_ADMIN_PASSWORD` in `app-build/.env.local` and run the dev server. Menu and hours edits are saved to the ignored `app-build/.mataam/menu.json` file. Use one development server per checkout.

On Netlify, set a Functions-scoped `MENU_STORE_NAME` for the catalog and enable the staff password in the same deploy context. Use a different store name in preview deployments. A new store starts with the menu and hours from source. The first saved edit creates the catalog, and subsequent saves update it using conditional writes. Use the staff panel over HTTPS. Staff page loads and saves share the 10-requests-per-minute limit per IP and domain.
