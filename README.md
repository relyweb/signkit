# SignKit

Professional email signatures for Gmail, Outlook & Apple Mail in 60 seconds. Static site, no account, no build, no dependencies.

Live: https://relyweb.github.io/signkit/

## Files
- `index.html` — landing page + tool, install guide, pricing, FAQ (FAQPage JSON-LD), SEO/OG meta
- `app.js` — generator, templates, copy, license check, team mode. `CONFIG` at the top.
- `robots.txt`, `sitemap.xml`, `GTM.md`

## Free vs Pro
- Free: 2 templates (Classic, Compact), live preview, Copy signature (rich HTML), Copy HTML, "Made with SignKit" link.
- Pro ($5/mo or $29/yr): 6 templates, no branding, CTA button, booking link, team mode (CSV → one HTML file).

## Lemon Squeezy setup
1. Create a store at lemonsqueezy.com.
2. Create a product "SignKit Pro" with two variants: $5/month subscription and $29/year subscription.
3. In the product, enable **Generate license keys** (License keys tab). Activation limit: e.g. 3. Expiry: tied to subscription.
4. Copy the product's checkout link (Share → Checkout URL).
5. Paste it into `app.js`:
   ```js
   checkoutUrl: "https://YOURSTORE.lemonsqueezy.com/buy/<id>",
   ```
6. Optional: in the product's confirmation email / thank-you page, tell buyers to paste the key into "Enter license key" on the site.

License check: the page POSTs `license_key=<key>` (form-encoded) to `https://api.lemonsqueezy.com/v1/licenses/validate`. If the JSON response has `valid === true`, the key is saved in `localStorage` and Pro unlocks. This endpoint needs no API secret, so it is safe in a static site. It is client-side gating: honest-user protection, not DRM.

## Deploy (GitHub Pages)
```sh
git init -b main && git add . && git commit -m "SignKit"
gh repo create relyweb/signkit --public --source . --push
gh api -X POST repos/relyweb/signkit/pages -f 'source[branch]=main' -f 'source[path]=/'
```
Updates: commit and push to `main`.

## Local
Open `index.html` in a browser, or `python3 -m http.server`. Check: `node --check app.js`.

## Required: lock licenses to your store
In `app.js` set `CONFIG.storeId` to your Lemon Squeezy store ID (Settings → Stores, numeric). Until it's set, a valid license key from *any* Lemon Squeezy store unlocks Pro.
Stored keys are re-checked weekly, so a cancelled or expired subscription loses Pro automatically.
