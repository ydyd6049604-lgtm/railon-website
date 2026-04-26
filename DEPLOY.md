# Railon — Deployment & DNS Guide

## File Structure
```
railon/
├── index.html          (Homepage)
├── services.html       (Services)
├── compliance.html     (Compliance)
├── pricing.html        (Pricing)
├── about.html          (About)
├── contact.html        (Contact)
├── style.css           (Shared styles)
├── nav.js              (Shared nav/footer)
├── CNAME               (GitHub Pages domain)
└── legal/
    ├── terms.html
    ├── privacy.html
    └── aml.html
```

## Step 1 — GitHub Setup

1. Create repository: `railon-website` (public)
2. Upload all files maintaining folder structure
3. Go to: Settings → Pages → Source: Deploy from branch → main → / (root)
4. Wait ~2 minutes for deployment

## Step 2 — Add CNAME file (already in package)
Content: `railon.com.mx`

## Step 3 — DNS Records in Squarespace

Go to: squarespace.com → Domains → railon.com.mx → DNS Settings

### A Records (GitHub Pages):
| Type | Host | Value | TTL |
|------|------|-------|-----|
| A | @ | 185.199.108.153 | 3600 |
| A | @ | 185.199.109.153 | 3600 |
| A | @ | 185.199.110.153 | 3600 |
| A | @ | 185.199.111.153 | 3600 |

### CNAME Record (www):
| Type | Host | Value | TTL |
|------|------|-------|-----|
| CNAME | www | YOUR-GITHUB-USERNAME.github.io | 3600 |

### MX Records (Zoho Mail - Free):
| Type | Host | Value | Priority | TTL |
|------|------|-------|----------|-----|
| MX | @ | mx.zoho.com | 10 | 3600 |
| MX | @ | mx2.zoho.com | 20 | 3600 |
| MX | @ | mx3.zoho.com | 50 | 3600 |

### TXT Record (Email authentication):
| Type | Host | Value | TTL |
|------|------|-------|-----|
| TXT | @ | v=spf1 include:zoho.com ~all | 3600 |

## Step 4 — Zoho Mail Setup

1. Go to: zoho.com/mail → Sign up with Google
2. Select "Add Existing Domain"
3. Enter: railon.com.mx
4. Verify domain using TXT record (above)
5. Create: info@railon.com.mx
6. Done

## Step 5 — GitHub Pages Custom Domain

In repository: Settings → Pages → Custom domain → railon.com.mx → Save
Check "Enforce HTTPS" (after DNS propagates, ~24h)

## Timeline
- DNS propagation: 4-24 hours
- HTTPS: automatic after DNS propagates
- Email: active within 24 hours of TXT verification
