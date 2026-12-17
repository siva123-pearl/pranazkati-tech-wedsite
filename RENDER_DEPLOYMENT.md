# Deploying Pranazakti Technology on Render

This guide covers deploying the full-stack Vite + React + Express + Firebase application as a **Render Web Service**.

## 1. Render Web Service Settings

Create a new **Web Service** in Render connected to your repository and configure:

| Setting | Value |
| --- | --- |
| **Environment** | `Node` |
| **Build Command** | `npm install && npm run build` |
| **Start Command** | `npm start` |
| **Health Check Path** | `/api/health` |

> **Why this works:**
> - `npm run build` compiles the Vite production bundle into `dist/` and copies unbundled static media into `dist/src/assets/`.
> - `npm start` runs `tsx server.ts --production` (`tsx` is in `dependencies` so it is installed even when `NODE_ENV=production`).
> - `server.ts` automatically binds to `0.0.0.0` using Render's injected `process.env.PORT` (defaulting to `3000` locally), serves `dist/`, handles `/api/*`, `/robots.txt`, and `/sitemap.xml`, and falls back to `dist/index.html` for all React Router paths.

## 2. Environment Variables in Render

Configure these under **Environment → Environment Variables** in your Render dashboard:

| Variable | Required | Value / Notes |
| --- | --- | --- |
| `NODE_ENV` | Recommended | `production` |
| `APP_URL` | Recommended | Your public Render URL (for example, `https://pranazakti-technology.onrender.com` or your custom domain) so `robots.txt` and `sitemap.xml` emit canonical URLs. |
| `ENQUIRY_WEBHOOK_URL` | Optional | Server-side webhook URL (`https://...`) to receive JSON POST notifications when enquiries pass validation at `/api/enquiries/validate`. |
| `PORT` | Managed by Render | Do not hardcode in Render—Render assigns `PORT` automatically at runtime. |

> **Security note:** Never add private Firebase Admin credentials or server-only webhook secrets into `VITE_*` client environment variables. The public Firebase Web SDK configuration in `firebase-applet-config.json` is client-safe and protected by `firestore.rules`.

## 3. Post-Deploy Firebase Setup (Required for Admin Sign-In)

After your first deploy on Render, Google Sign-In on `/admin` will fail with `auth/unauthorized-domain` until your Render hostname is authorized:

1. Open the **Firebase Console** for project **`delta-shell-m1w5c`**.
2. Navigate to **Authentication → Settings → Authorized domains**.
3. Click **Add domain** and add your Render hostname (e.g. `your-service.onrender.com`) **and every custom domain** you attach (e.g. `www.pranazakti.com` and `pranazakti.com`).
4. Confirm `firestore.rules` is deployed to Firestore database `ai-studio-bc363898-27e0-49ba-9ef5-6ff6101540f1`.
