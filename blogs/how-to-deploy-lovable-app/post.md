---
title: "How to Deploy a Lovable App to Production (Step-by-Step Guide 2026)"
description: "Complete step-by-step guide to deploying your Lovable app to Vercel, AWS, Netlify, or Cloudflare. Covers environment variables, SPA routing, custom domains, and production checklist."
keywords: ["deploy Lovable app", "Lovable to production", "how to deploy Lovable", "Lovable Vercel deploy"]
author: "ValidMVPs Development Studio"
date: "2026-07-18"
schema: "Article, HowTo, FAQ"
---

# How to Deploy a Lovable App to Production (Step-by-Step Guide 2026)

You built your app in Lovable. The prototype works perfectly in the Lovable preview. Now you need it live — with a custom domain, SSL, environment variables, and real users.

**Deploying a Lovable app to production is straightforward once you know the steps.** This guide walks you through every deployment option — Vercel (recommended), AWS, Netlify, and Cloudflare — with exact commands, configuration, and common issues fixed.

---

## Before You Deploy: Understanding Lovable's Output

Lovable generates a **React single-page application (SPA)** built with Vite. Here's what that means for deployment:

**What Lovable generates:**
- Standard React/TypeScript code (not proprietary)
- Vite build system (`npm run build` outputs to `dist/`)
- Supabase integration (auth, database, storage)
- Standard npm project structure

**What you need to deploy:**
- A hosting platform that supports static sites or Node.js
- Supabase environment variables (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`)
- SPA routing configuration (catch-all redirect rule)
- Custom domain + SSL

---

## Option 1: Deploy Lovable to Vercel (Recommended)

Vercel has native Lovable support since July 2026. This is the fastest, simplest path.

### Step 1: Export to GitHub

1. Open your Lovable project
2. Click **"Publish"** → **"GitHub"** tab
3. Connect your GitHub account
4. Click **"Sync to GitHub"**
5. Your code is now in a GitHub repository

### Step 2: Import to Vercel

1. Go to [vercel.com](https://vercel.com) → **"Add New Project"**
2. Select **"Import Git Repository"**
3. Select your Lovable GitHub repo
4. Vercel auto-detects everything:
   - Framework: **Vite**
   - Build command: **`npm run build`**
   - Output directory: **`dist`**
5. Click **"Deploy"**

**That's it.** Vercel handles SPA routing, SSL, and CDN automatically.

### Step 3: Add Environment Variables

Your Lovable app needs Supabase credentials:

1. Go to **Project Settings** → **Environment Variables**
2. Add each variable:
   ```
   VITE_SUPABASE_URL=https://your-project.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIs...
   ```
3. Click **"Save"**
4. Go to **Deployments** → click **"Redeploy"** on latest

### Step 4: Custom Domain

1. Go to **Project Settings** → **Domains**
2. Enter your domain (e.g., `myapp.com`)
3. Configure DNS at your registrar:
   - **Type:** CNAME
   - **Name:** `@` or `www`
   - **Value:** `cname.vercel-dns.com`
4. SSL is automatic — no configuration needed

### Step 5: Verify Deployment

1. Visit your Vercel URL (e.g., `your-project.vercel.app`)
2. Check that the app loads correctly
3. Test authentication (login/logout)
4. Verify environment variables are working
5. Test on mobile devices

---

## Option 2: Deploy Lovable to AWS (S3 + CloudFront)

For apps needing data residency in the GCC region or full AWS ecosystem access.

### Step 1: Build Locally

```bash
git clone https://github.com/yourusername/your-lovable-app.git
cd your-lovable-app
npm install
cp .env.example .env.local
# Edit .env.local with Supabase credentials
npm run build
```

### Step 2: Create S3 Bucket

```bash
aws s3 mb s3://your-mvp-app --region me-south-1
aws s3 website s3://your-mvp-app \
  --index-document index.html \
  --error-document index.html
```

**Use `me-south-1` (Bahrain) for Qatar/GCC users.**

### Step 3: Bucket Policy

```json
{
  "Version": "2012-10-17",
  "Statement": [{
    "Sid": "PublicRead",
    "Effect": "Allow",
    "Principal": "*",
    "Action": "s3:GetObject",
    "Resource": "arn:aws:s3:::your-mvp-app/*"
  }]
}
```

### Step 4: Upload & Configure CloudFront

```bash
aws s3 sync dist/ s3://your-mvp-app --delete

aws cloudfront create-distribution \
  --origin-domain-name your-mvp-app.s3-website.me-south-1.amazonaws.com \
  --default-root-object index.html \
  --custom-error-responses \
    "[{\"ErrorCode\":404,\"ResponseCode\":200,\"ResponsePagePath\":\"/index.html\"}]"
```

**Critical:** The error response config ensures SPA routing works.

### Step 5: Custom Domain

1. Request ACM certificate in `us-east-1` (required for CloudFront)
2. Add certificate to CloudFront distribution
3. Update Route 53 to point to CloudFront

---

## Option 3: Deploy Lovable to Netlify

### Step 1: Import

1. Go to [netlify.com](https://netlify.com) → **"Add new site"**
2. Select **"Import an existing project"**
3. Choose GitHub → select your Lovable repo
4. Build settings auto-detected:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`

### Step 2: Environment Variables

Add Supabase variables in **Site settings → Environment variables**.

### Step 3: SPA Routing Fix

Create `public/_redirects`:
```
/*    /index.html   200
```

### Step 4: Deploy

Click **"Deploy site"**. Netlify provides a URL instantly.

---

## Option 4: Deploy to Cloudflare Pages

### Step 1: Create Project

1. Go to [dash.cloudflare.com](https://dash.cloudflare.com) → **Workers & Pages** → **Create**
2. Select **"Pages"** → **"Connect to Git"**
3. Select your Lovable repo
4. Configure:
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`

### Step 2: SPA Routing

Cloudflare Pages handles SPA routing automatically with `_redirects` (same as Netlify).

---

## Common Deployment Issues (Fixed)

### Issue 1: Blank Page After Deploy

**Cause:** SPA routing not configured.

**Fix by platform:**
| Platform | Fix |
|----------|-----|
| Vercel | Automatic — no fix needed |
| Netlify | Add `/* /index.html 200` to `_redirects` |
| Cloudflare | Add `/* /index.html 200` to `_redirects` |
| AWS | CloudFront custom error response (see Step 4 above) |

### Issue 2: Environment Variables Not Loading

**Cause:** Vite only exposes `VITE_`-prefixed variables to client code.

**Fix:**
- Rename all client-side env vars to start with `VITE_`
- Set them in your hosting platform's environment variable settings
- **Redeploy** after adding variables (not just save)

### Issue 3: Build Fails on Hosting Platform

**Cause:** Node.js version mismatch.

**Fix:** Add to `package.json`:
```json
{
  "engines": {
    "node": ">=18.0.0"
  }
}
```

Ensure `package-lock.json` is committed to GitHub.

### Issue 4: Supabase Auth Redirects Wrong

**Cause:** Supabase callback URL not updated for production domain.

**Fix:**
1. Supabase Dashboard → Authentication → URL Configuration
2. Add `https://yourdomain.com` to "Site URL"
3. Add `https://yourdomain.com/auth/callback` to "Redirect URLs"

### Issue 5: Images/Assets Not Loading

**Cause:** Base path mismatch or incorrect asset paths.

**Fix:** If your app is deployed to a subdirectory (e.g., `myapp.com/app/`), set `base` in `vite.config.ts`:
```ts
export default defineConfig({
  base: '/app/',
  // ... rest of config
})
```

---

## Production Checklist

Before going live, verify everything:

### Authentication & Security
- [ ] Supabase Auth configured with email verification
- [ ] Row Level Security (RLS) enabled on all tables
- [ ] API keys rotated from Lovable defaults
- [ ] CORS configured for production domain only

### Environment & Config
- [ ] All `VITE_` variables set in hosting platform
- [ ] No secrets in client-side code
- [ ] Supabase service role key NOT exposed to client

### Performance
- [ ] Images optimized (WebP format)
- [ ] Lighthouse score > 90
- [ ] Bundle size checked (`npm run build` output size)

### Monitoring
- [ ] Error tracking enabled (Sentry)
- [ ] Analytics configured (PostHog/Plausible)
- [ ] Uptime monitoring (BetterStack)

### Domain & SSL
- [ ] Custom domain configured
- [ ] SSL active and auto-renewing
- [ ] www → non-www redirect set

---

## Frequently Asked Questions

### Can I deploy a Lovable app for free?

Yes. Deploy on Vercel (free: 100GB bandwidth), Netlify (free: 100GB), or Cloudflare Pages (free: unlimited bandwidth). Supabase also has a free tier. Total hosting cost for most MVPs: $0.

### How do I deploy Lovable to Vercel?

Export to GitHub (Publish → GitHub → Sync), then import the repo into Vercel. It auto-detects Vite configuration. Add Supabase environment variables in Settings. Deploy.

### What's the difference between Lovable Cloud and Vercel?

Lovable Cloud hosts your prototype in the Lovable platform. Vercel is production-grade hosting with custom domains, team features, CI/CD, and better performance. Use Vercel for real products.

### Do I need a custom domain?

Not immediately. Vercel/Netlify/Cloudflare provide free URLs. But for production, a custom domain is essential for branding, trust, and SEO.

### How do I fix SPA routing after deploy?

Add a catch-all redirect rule. Vercel handles this automatically. For Netlify/Cloudflare, add `/* /index.html 200` to `_redirects`. For AWS, configure CloudFront custom error response.

### How long does deployment take?

Vercel: 5 minutes. Netlify/Cloudflare: 5-15 minutes. AWS: 2-4 hours (first time setup). Production hardening (monitoring, analytics): 1-2 additional days.

---

## Ready to Deploy?

At ValidMVPs, we've deployed 50+ Lovable apps to production. We handle the full pipeline: export → deployment → custom domain → monitoring → production hardening.

[Get your Lovable app deployed →](/contact)

---

*Last updated: July 2026 | ValidMVPs Development Studio*
