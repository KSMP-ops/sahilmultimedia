# SAHIL Multimedia — Standalone Admin Studio

A separate Next.js backend portal designed to be hosted as its **own Vercel project** (for example `admin.sahilmultimedia.com`), sharing the exact same MongoDB Atlas database as the public `sahilmultimedia` website.

## How It Connects to the Main Website

Both Vercel projects point to the **same MongoDB cluster & database**:
- `blog_posts` — Blog articles matching the exact structure of `/blog` and `/blog/[slug]`
- `creatives` — Creatives & projects displayed on `/projects` and the homepage
- `cms_tombstones` — Tracks deleted starter items so they stay deleted
- `enquiries` — Contact form submissions from the main website

When you create, edit, or delete content here, it writes to MongoDB and optionally calls `POST ${PUBLIC_SITE_URL}/api/revalidate` (authenticated with `REVALIDATE_SECRET`) to refresh the live website immediately.

## Deploy as a Separate Vercel Project

1. Push this repository to GitHub (or put `admin-portal/` in its own repo).
2. In Vercel, click **Add New → Project** and select this repository.
3. Set **Root Directory** to `admin-portal`.
4. Add the following **Environment Variables** in Vercel:

| Variable | Value |
| --- | --- |
| `MONGODB_URI` | Same MongoDB Atlas connection string as the main site |
| `MONGODB_DB` | `sahil_multimedia` (must match main site) |
| `MONGODB_COLLECTION` | `enquiries` |
| `MONGODB_BLOG_COLLECTION` | `blog_posts` |
| `MONGODB_CREATIVES_COLLECTION` | `creatives` |
| `MONGODB_TOMBSTONE_COLLECTION` | `cms_tombstones` |
| `ADMIN_PASSWORD` | Strong password to sign in to this Admin portal |
| `ADMIN_SESSION_SECRET` | Random long string (optional, recommended) |
| `NEXT_PUBLIC_PUBLIC_SITE_URL` | `https://your-main-site.vercel.app` (or custom domain) |
| `PUBLIC_SITE_URL` | `https://your-main-site.vercel.app` (or custom domain) |
| `REVALIDATE_SECRET` | Same random secret set on the main website |

5. On the **main website** Vercel project, make sure these matching variables are set:
   - `MONGODB_URI`, `MONGODB_DB`, `MONGODB_BLOG_COLLECTION`, `MONGODB_CREATIVES_COLLECTION`, `MONGODB_TOMBSTONE_COLLECTION`
   - `REVALIDATE_SECRET` (same value as above)

## Local Development

```powershell
cd admin-portal
npm install
npm run dev
```

Runs on `http://localhost:3001` so you can run the public website (`http://localhost:3000`) and Admin Studio (`http://localhost:3001`) side by side.
