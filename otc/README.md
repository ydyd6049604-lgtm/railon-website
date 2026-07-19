# Railon OTC Calculator

Internal OTC deal calculator with live sync via Firebase Realtime Database.

## URLs

- Firebase Hosting: https://railon-otc.web.app
- GitHub Pages (same folder): https://railon.com.mx/otc/ (after deploy)

## Data

| Path | Purpose |
|------|---------|
| `otc/rows/{id}` | Deal rows (amount, bank, rate, payment flags, status, …) |
| `otc/rates/{YYYY-MM-DD}` | Daily FX rates |

Client config uses the Firebase **web** API key (public by design).  
**Never** commit the Firebase Admin SDK private key.

## Local preview

```bash
npx --yes serve otc -p 5173
```

## Deploy hosting

```bash
export GOOGLE_APPLICATION_CREDENTIALS=/path/to/serviceAccount.json
npx firebase-tools deploy --only hosting --project railon-otc
```
