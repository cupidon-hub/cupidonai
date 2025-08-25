# Cupidonbet.ai (Secure Static Site) – with your fist image

This package uses your uploaded fist image as **logo** (`logo.png`) and **hero** (`hero.png`). It includes a secure invite gate (no codes in the UI), plus a dashboard with alerts, sports picks, and lottery quick-picks.

## Deploy (GitHub → Vercel)
1. Create a new GitHub repo and upload all files in this folder to the repo root.
2. In Vercel → **Add New Project → Import Git Repository** → select your repo → Deploy.
3. In Vercel → **Project → Settings → Environment Variables**, add:
   - `MASTER_CODE` = `deeznut`   ← your private owner code
   - `ACCESS_CODES` = `zanmim`   ← guest codes (CSV if multiple)
4. Click **Deployments → Redeploy** to apply env vars.
5. (Optional) Add your domain under **Settings → Domains** and set DNS.

## Edit the site
- Replace images: overwrite `logo.png` and/or `hero.png` with any image you want (same names).
- Text/sections: edit `index.html` and `dashboard.html` in any code editor.
- Colors/theme: Tailwind classes in the HTML (e.g., `bg-slate-950`, `bg-brandBlue`).
- Codes: change env vars in Vercel (`MASTER_CODE`, `ACCESS_CODES`) and redeploy (no file changes needed).

## Files
- `index.html` – landing + invite modal
- `dashboard.html` – protected dashboard
- `script.js` – calls `/api/verify` (no codes in client)
- `api/verify.js` – serverless function validates codes via env vars
- `logo.png`, `hero.png` – your fist artwork
- `vercel.json` – ensure Node 18
- `README.md` – this guide

## Notes
- Lottery generator is random client-side; it does not increase odds.
- Site is for research & entertainment; not financial or betting advice.
