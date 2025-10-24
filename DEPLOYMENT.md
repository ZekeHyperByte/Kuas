# KUAS Website Clone - Deployment Guide

Complete guide to deploying the KUAS website clone to Vercel.

## 📋 Table of Contents

- [Prerequisites](#prerequisites)
- [Method 1: Vercel CLI (Quick Deploy)](#method-1-vercel-cli-quick-deploy)
- [Method 2: GitHub + Vercel Integration (Recommended)](#method-2-github--vercel-integration-recommended)
- [Method 3: Vercel Dashboard Upload](#method-3-vercel-dashboard-upload)
- [Post-Deployment Configuration](#post-deployment-configuration)
- [Custom Domain Setup](#custom-domain-setup)
- [Environment Variables](#environment-variables)
- [Troubleshooting](#troubleshooting)
- [Post-Deployment Checklist](#post-deployment-checklist)

---

## Prerequisites

Before deploying, ensure you have:

- ✅ A [Vercel account](https://vercel.com/signup) (free tier is sufficient)
- ✅ Git installed on your machine
- ✅ Node.js and npm installed (for Vercel CLI)
- ✅ All project files committed to version control

---

## Method 1: Vercel CLI (Quick Deploy)

This method is fastest for testing and quick deployments.

### Step 1: Install Vercel CLI

```bash
npm install -g vercel
```

### Step 2: Login to Vercel

```bash
vercel login
```

Follow the prompts to authenticate (usually via email confirmation).

### Step 3: Deploy (Preview)

Navigate to your project directory and run:

```bash
cd /path/to/kuas-website-clone
vercel
```

The CLI will:
- Detect your project settings
- Ask a few configuration questions (accept defaults)
- Deploy a preview version
- Provide a preview URL (e.g., `kuas-website-clone-xxxxx.vercel.app`)

### Step 4: Deploy to Production

Once you've tested the preview:

```bash
vercel --prod
```

This deploys to your production URL.

### Expected Output:

```
🔍  Inspect: https://vercel.com/yourname/kuas-website-clone/xxxxx
✅  Production: https://kuas-website-clone.vercel.app
```

---

## Method 2: GitHub + Vercel Integration (Recommended)

This method enables automatic deployments on every push to your repository.

### Step 1: Initialize Git Repository (if not done)

```bash
cd /path/to/kuas-website-clone

# Initialize git (if not already done)
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: Complete KUAS website clone

- Homepage with 8-slide hero slider
- Admission pages (undergraduate, graduate, scholarship)
- Academics overview page
- About KUAS page
- Contact page
- FAQ page with search
- Comprehensive CSS (2,114 lines)
- Interactive JavaScript (930 lines)
- Reusable components (header, footer)
- Vercel deployment configuration

🤖 Generated with Claude Code
"
```

### Step 2: Create GitHub Repository

1. Go to [GitHub](https://github.com) and create a new repository
2. Name it: `kuas-website-clone`
3. Keep it public or private (your choice)
4. **Don't** initialize with README (you already have one)

### Step 3: Push to GitHub

```bash
# Add GitHub remote
git remote add origin https://github.com/YOUR_USERNAME/kuas-website-clone.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### Step 4: Import to Vercel

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click **"Add New"** → **"Project"**
3. Import your GitHub repository:
   - Select **"Import Git Repository"**
   - Find `kuas-website-clone` in the list
   - Click **"Import"**

4. Configure Project:
   - **Framework Preset:** Other (or None)
   - **Root Directory:** `./` (leave as default)
   - **Build Command:** Leave empty (static site)
   - **Output Directory:** Leave empty
   - Click **"Deploy"**

5. Wait for deployment to complete (~30-60 seconds)

### Step 5: Enable Auto-Deploy

With GitHub integration, Vercel automatically:
- ✅ Deploys previews for every pull request
- ✅ Deploys to production on every push to `main` branch
- ✅ Runs builds in parallel
- ✅ Provides deployment notifications

---

## Method 3: Vercel Dashboard Upload

If you don't want to use Git:

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click **"Add New"** → **"Project"**
3. Select **"Upload Files"**
4. Drag and drop your project folder
5. Click **"Deploy"**

**Note:** This method doesn't support auto-deploy. You'll need to manually upload for each update.

---

## Post-Deployment Configuration

### Verify Deployment

After deployment, verify these URLs work:

| Page | URL |
|------|-----|
| Homepage | `https://your-site.vercel.app/` |
| Admission | `https://your-site.vercel.app/pages/admission/` |
| Scholarship | `https://your-site.vercel.app/pages/admission/scholarship.html` |
| FAQ | `https://your-site.vercel.app/pages/contact/faq.html` |

### Check Build Logs

1. Go to Vercel Dashboard
2. Click on your project
3. Select the deployment
4. View **"Build Logs"** to check for any issues

### Performance Optimization

Vercel automatically provides:
- ✅ Global CDN distribution
- ✅ Automatic HTTPS
- ✅ Gzip/Brotli compression
- ✅ Image optimization
- ✅ Edge caching

---

## Custom Domain Setup

### Option 1: Add Custom Domain via Vercel

1. Go to your project in Vercel Dashboard
2. Click **"Settings"** → **"Domains"**
3. Enter your domain (e.g., `kuas-clone.com`)
4. Follow DNS configuration instructions:
   - **For Apex Domain** (example.com):
     - Add A record: `76.76.21.21`
   - **For Subdomain** (www.example.com):
     - Add CNAME record: `cname.vercel-dns.com`

5. Wait for DNS propagation (5 minutes - 48 hours)

### Option 2: Use Vercel Nameservers

1. Go to **"Domains"** → **"Transfer Domain"**
2. Update nameservers at your domain registrar
3. Vercel manages all DNS automatically

---

## Environment Variables

Currently, this project doesn't require environment variables. If you need to add them:

1. Go to **"Settings"** → **"Environment Variables"**
2. Add key-value pairs:
   - `API_KEY` = `your-api-key`
   - `SITE_URL` = `https://your-site.vercel.app`

3. Redeploy for changes to take effect

---

## Troubleshooting

### Issue: 404 Errors on Page Refresh

**Cause:** Vercel doesn't know how to route `.html` files without extension

**Solution:** Already configured in `vercel.json`:
```json
{
  "cleanUrls": true
}
```

### Issue: Images Not Loading

**Cause:** Incorrect image paths

**Solution:**
- Ensure all image paths start with `/` (e.g., `/images/logo.png`)
- Check that images are in the correct directory
- Verify case sensitivity (`Logo.png` ≠ `logo.png` on Linux)

### Issue: Components Not Loading

**Cause:** CORS or fetch issues

**Solution:**
- Ensure `components.js` is loading correctly
- Check browser console for errors
- Verify header/footer paths in `components.js`

### Issue: CSS/JS Not Applying

**Cause:** Cache issues

**Solution:**
- Hard refresh: `Ctrl+Shift+R` (Windows) or `Cmd+Shift+R` (Mac)
- Clear browser cache
- Check Network tab in browser DevTools

### Issue: Build Fails

**Common Causes:**
- Missing files
- Invalid `vercel.json` syntax
- Incorrect file permissions

**Solution:**
1. Check build logs in Vercel Dashboard
2. Test locally: `vercel dev`
3. Validate `vercel.json` syntax

### Issue: Slow Load Times

**Solution:**
- Optimize images (use WebP format)
- Enable lazy loading (already implemented)
- Check Vercel Analytics for insights

---

## Post-Deployment Checklist

Use this checklist to verify your deployment:

### Functionality Checks

- [ ] **Homepage loads correctly**
  - Hero slider auto-plays
  - All 8 slides visible
  - Navigation works
  - Mobile menu toggles

- [ ] **Navigation works**
  - All menu links functional
  - Dropdown menus work
  - Mobile hamburger menu works
  - Search functionality (if implemented)

- [ ] **Scholarship page displays properly**
  - Tables render correctly
  - All scholarship information visible
  - Breadcrumbs work

- [ ] **FAQ page works**
  - Accordions expand/collapse
  - Search filters questions
  - All categories display

- [ ] **Forms work (if any)**
  - Validation functions
  - Error messages display
  - Submission works

- [ ] **Footer links functional**
  - All footer links work
  - Social media icons present
  - Contact information correct

### Performance Checks

- [ ] **Images load**
  - All images display
  - Lazy loading works
  - No broken image icons

- [ ] **Mobile responsive**
  - Test on mobile devices
  - Tablet view works
  - Desktop layout correct

- [ ] **Load time acceptable**
  - Initial load < 3 seconds
  - Time to Interactive < 5 seconds
  - Use [Google PageSpeed Insights](https://pagespeed.web.dev/)

### SEO & Metadata

- [ ] **Meta tags present**
  - Title tags on all pages
  - Description meta tags
  - Open Graph tags (optional)

- [ ] **Sitemap accessible**
  - `/sitemap.txt` loads

- [ ] **Robots.txt** (optional)
  - Create if needed for SEO

### Security Checks

- [ ] **HTTPS enabled**
  - Green padlock in browser
  - All resources load over HTTPS

- [ ] **Security headers**
  - Configured in `vercel.json`
  - Check with [Security Headers](https://securityheaders.com/)

---

## Updating Your Deployment

### Via GitHub (Auto-Deploy)

```bash
# Make changes to your files
git add .
git commit -m "Update: Description of changes"
git push origin main
```

Vercel will automatically deploy changes.

### Via Vercel CLI

```bash
# Make changes
vercel --prod
```

### Rollback to Previous Version

1. Go to Vercel Dashboard → Deployments
2. Find the previous working deployment
3. Click **"⋯"** → **"Promote to Production"**

---

## Monitoring & Analytics

### Vercel Analytics

1. Go to **"Analytics"** tab in Vercel Dashboard
2. View:
   - Page views
   - Visitor countries
   - Device types
   - Performance metrics

### Google Analytics (Optional)

Add to `<head>` of all pages:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

---

## Support

### Vercel Resources

- 📚 [Vercel Documentation](https://vercel.com/docs)
- 💬 [Vercel Community](https://github.com/vercel/vercel/discussions)
- 🎫 [Support Tickets](https://vercel.com/support)

### Project Support

- 🐛 Report issues in your repository
- 📖 Check README.md for project details
- ❓ Review FAQ page

---

## Summary

**Recommended Workflow:**
1. Use **GitHub + Vercel Integration** for automatic deployments
2. Test locally with `python test-server.py` before committing
3. Push to GitHub to trigger automatic deployment
4. Monitor deployment in Vercel Dashboard
5. Use post-deployment checklist to verify

**Deployment Time:** ~2-3 minutes from push to live

**Cost:** $0 (Free tier supports unlimited static sites)

---

*Last Updated: 2025*

*Built with ❤️ using Claude Code*
