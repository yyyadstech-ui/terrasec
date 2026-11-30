# TerraSec Consultancy — website

Static website for **TerraSec Consultancy Ltd** — independent game publishing and commercial consultancy.

- **Production domain (pending DNS):** `https://terrasecconsultancy.com`
- **GitHub Pages preview:** `https://yyyadstech-ui.github.io/terrasec/`
- **Contact:** `jason@terrasecconsultancy.com`
- **Company:** TerraSec Consultancy Ltd, England & Wales, company no. 16839637

## Hosting

This repository is the website root. It is deployed with GitHub Pages from the `main` branch, root folder (`/`), with no build step.

The site is plain HTML, CSS, and a small amount of JavaScript. There is no package manager, server runtime, database, analytics, or advertising pixel.

## Pages

| Page | File |
|---|---|
| Home | `index.html` |
| About | `about.html` |
| Services | `services.html` |
| Work | `work.html` |
| Case study 01 | `work-vertical-slice.html` |
| Case study 02 | `work-self-published.html` |
| Case study 03 | `work-live-service.html` |
| Collaboration | `work-collaboration.html` |
| Insights | `insights.html` |
| Essay 01 | `insight-five-questions.html` |
| Essay 02 | `insight-storefronts.html` |
| Essay 03 | `insight-launch-readiness.html` |
| Essay 04 | `insight-publishing-cost.html` |
| Team | `team.html` |
| Approach | `approach.html` |
| Press | `press.html` |
| FAQ | `faq.html` |
| Contact | `contact.html` |
| Legal & trust | `legal.html` |
| Privacy Policy | `privacy-policy.html` |
| Terms of Service | `terms-of-service.html` |
| Cookie Policy | `cookie-policy.html` |
| Acceptable Use | `acceptable-use.html` |
| Copyright & DMCA | `copyright-policy.html` |
| Accessibility | `accessibility.html` |
| Disclaimer | `disclaimer.html` |
| Security & Trust | `security.html` |
| 404 | `404.html` |

## DNS for the custom domain

## Custom domain status

The site is live at **`https://terrasecconsultancy.com`** through Cloudflare and GitHub Pages. The repository contains a `CNAME` file for the custom domain, and the GitHub Pages custom domain is bound.

**Do not re-add A/AAAA/CNAME records.** The site is already resolving to GitHub Pages. The remaining Cloudflare tasks are:

1. Enable **SSL/TLS → Edge Certificates → Always Use HTTPS**.
2. Add a **Redirect Rule** for `www.terrasecconsultancy.com/*` → `https://terrasecconsultancy.com/$1` (301).
3. Set **SSL/TLS → Overview → Encryption mode** to **Full (strict)**.

See [`DNS.md`](DNS.md) for the exact copy/paste instructions.

For reference, the GitHub Pages records are:

**Apex / root `terrasecconsultancy.com`**

| Type | Name | Value |
|---|---|---|
| A | @ | `185.199.108.153` |
| A | @ | `185.199.109.153` |
| A | @ | `185.199.110.153` |
| A | @ | `185.199.111.153` |
| AAAA | @ | `2606:50c0:8000::153` |
| AAAA | @ | `2606:50c0:8001::153` |
| AAAA | @ | `2606:50c0:8002::153` |
| AAAA | @ | `2606:50c0:8003::153` |

**`www` subdomain**

| Type | Name | Value |
|---|---|---|
| CNAME | www | `yyyadstech-ui.github.io` |

## Local preview

```powershell
python -m http.server 8099
```

Open `http://127.0.0.1:8099/`.

## Notes

- The contact form uses `mailto:` and does not store data on the website.
- The site sets no analytics or advertising cookies.
- Legal documents are a complete draft for a UK company with a US-facing audience; they should be reviewed by a qualified adviser before long-term reliance.
- Case studies are anonymised representative mandates. Always Follow the Money Ltd is named as a collaboration partner with its registered name noted.
