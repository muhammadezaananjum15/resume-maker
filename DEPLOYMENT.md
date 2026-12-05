# Vercel deployment

This repository deploys the React app and Express API together through Vercel Services. The root [`vercel.json`](vercel.json) routes `/api/*` to the backend and all other paths to the frontend.

## Required Vercel project settings

In the Vercel project connected to this repository:

1. Set **Root Directory** to the repository root (`.`), not `Frontend`.
2. Set the project **Framework Preset** to **Services** so Vercel builds the root `services` configuration.
3. Add `MONGO_URI` and `JWT_SECRET` under **Settings → Environment Variables** for Production (and Preview too, if you test preview deployments), then redeploy.

Do not deploy this repo as a frontend-only project rooted at `Frontend`. Its local `vercel.json` is only for client-side page routing; that setup does not deploy the Express API and can make `/api/*` return the frontend HTML instead of JSON.

After deployment, open `/api/health`. The response should be JSON with `status: "ok"`; `database: "connected"` confirms MongoDB is ready for signup. If it reports `unavailable`, check the Vercel function logs and the Atlas network access rules for the backend's outbound connection.
