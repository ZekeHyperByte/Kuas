# KUAS Website Clone - Quick Start Guide

Get up and running with the KUAS website clone in under 5 minutes!

## 🚀 Quick Start (30 seconds)

```bash
# Clone the repository
git clone https://github.com/yourusername/kuas-website-clone.git

# Navigate to project
cd kuas-website-clone

# Start local server
python test-server.py
```

Your browser will automatically open to `http://localhost:8000` 🎉

---

## 📋 Table of Contents

1. [System Requirements](#system-requirements)
2. [Installation](#installation)
3. [Running Locally](#running-locally)
4. [Making Changes](#making-changes)
5. [Deploying](#deploying)
6. [Common Tasks](#common-tasks)
7. [Troubleshooting](#troubleshooting)

---

## System Requirements

- **Python 3.x** (for local server)
- **Web Browser** (Chrome, Firefox, Safari, Edge)
- **Git** (for version control)
- **Text Editor** (VS Code, Sublime Text, etc.)

**Optional:**
- **Node.js & npm** (for Vercel CLI deployment)
- **Vercel account** (for hosting)

---

## Installation

### Option 1: Clone from GitHub

```bash
git clone https://github.com/yourusername/kuas-website-clone.git
cd kuas-website-clone
```

### Option 2: Download ZIP

1. Download ZIP from GitHub
2. Extract to your desired location
3. Open terminal in the extracted folder

### Verify Installation

Check that you have these files:

```
kuas-website-clone/
├── index.html           ✓
├── css/main.css         ✓
├── js/main.js           ✓
├── images/              ✓
├── pages/               ✓
├── components/          ✓
└── test-server.py       ✓
```

---

## Running Locally

### Method 1: Simple Python Server (Recommended)

```bash
python test-server.py
```

**What it does:**
- Starts server on `http://localhost:8000`
- Auto-opens your browser
- Press `Ctrl+C` to stop

### Method 2: Python Built-in Server

```bash
# Python 3
python3 -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

Then open: `http://localhost:8000`

### Method 3: VS Code Live Server

1. Install "Live Server" extension in VS Code
2. Right-click `index.html`
3. Select "Open with Live Server"

### Method 4: Enhanced Server (with colors)

```bash
python server.py
```

**Features:**
- Beautiful console output
- Color-coded request logs
- Network URL for testing on other devices

---

## Making Changes

### Edit HTML Pages

```bash
# Open any HTML file in your editor
code index.html
# or
vim index.html
```

**Common pages to edit:**
- `index.html` - Homepage
- `pages/admission/scholarship.html` - Scholarship page
- `pages/contact/faq.html` - FAQ page

### Edit CSS Styles

```bash
code css/main.css
```

**CSS is organized by sections:**
- Lines 1-100: Variables and reset
- Lines 101-300: Typography and grid
- Lines 301-500: Header and navigation
- Lines 501-800: Components (buttons, cards, forms)
- Lines 801+: Page-specific styles

### Edit JavaScript

```bash
code js/main.js
```

**JavaScript features:**
- Lines 29-181: Hero slider
- Lines 191-223: Smooth scrolling
- Lines 233-282: Mobile menu
- Lines 350-434: Table filters
- Lines 444-511: Lazy loading
- Lines 591-805: Form validation

### Hot Reload

Most local servers support hot reload. Just save your file and refresh the browser (or it auto-refreshes).

---

## Deploying

### Deploy to Vercel (2 minutes)

#### Quick Deploy with CLI

```bash
# Install Vercel CLI (one time)
npm install -g vercel

# Login (one time)
vercel login

# Deploy
vercel --prod
```

#### Deploy with GitHub (Auto-deploy)

```bash
# 1. Commit your changes
git add .
git commit -m "Your changes"

# 2. Push to GitHub
git push origin main

# 3. Import to Vercel
# Visit https://vercel.com/new
# Select your GitHub repo
# Click "Deploy"
```

**Full deployment guide:** See [DEPLOYMENT.md](DEPLOYMENT.md)

---

## Common Tasks

### Add a New Page

1. **Create HTML file:**
   ```bash
   touch pages/newpage.html
   ```

2. **Copy template structure:**
   ```html
   <!DOCTYPE html>
   <html lang="en">
   <head>
       <meta charset="UTF-8">
       <meta name="viewport" content="width=device-width, initial-scale=1.0">
       <title>New Page - KUAS</title>
       <link rel="stylesheet" href="/css/main.css">
   </head>
   <body>
       <div id="header-placeholder"></div>

       <!-- Your content here -->

       <div id="footer-placeholder"></div>
       <script src="/js/components.js"></script>
       <script src="/js/main.js"></script>
   </body>
   </html>
   ```

3. **Add navigation link** in `components/header.html`

4. **Test locally**

### Download Images from KUAS Site

```bash
chmod +x download-assets.sh
./download-assets.sh
```

This downloads images to `/images/` directory.

### Add Custom Styling

Add to `css/main.css`:

```css
/* Custom styles */
.my-custom-class {
    background-color: var(--color-primary);
    padding: var(--spacing-md);
    border-radius: 8px;
}
```

Use CSS variables for consistency:
- `var(--color-primary)` - Primary color (#32373c)
- `var(--color-accent-blue)` - Accent blue (#0073aa)
- `var(--spacing-lg)` - Large spacing (2rem)
- `var(--font-size-xl)` - Extra large font

### Add JavaScript Functionality

Add to `js/main.js`:

```javascript
// Your custom function
const myCustomFunction = () => {
    console.log('Custom function called');
    // Your code here
};

// Call it in initializeWebsite()
const initializeWebsite = () => {
    // ... existing code ...
    myCustomFunction();
};
```

### Update Navigation Menu

Edit `components/header.html`:

```html
<li class="nav-item">
    <a href="/pages/your-page.html" class="nav-link">Your Page</a>
</li>
```

### Add FAQ Question

Edit `pages/contact/faq.html`:

```html
<details class="faq-item">
    <summary>Your question here?</summary>
    <div class="faq-answer">
        <p>Your answer here.</p>
    </div>
</details>
```

---

## Troubleshooting

### Server Won't Start

**Error:** `Address already in use`

**Solution:**
```bash
# Use different port
python test-server.py 8001
# or kill the process using port 8000
lsof -ti:8000 | xargs kill -9
```

### Images Not Loading

**Check:**
1. Image path starts with `/` (e.g., `/images/logo.png`)
2. Image file exists in correct directory
3. Case sensitivity (Linux: `Logo.png` ≠ `logo.png`)

**Quick fix:**
```bash
# List images
ls -la images/
```

### Components Not Loading (Header/Footer)

**Error:** Blank header/footer

**Cause:** Running from `file://` protocol instead of `http://`

**Solution:** Must use a local server (Python, Live Server, etc.)

### CSS Not Applying

**Solutions:**
1. Hard refresh: `Ctrl+Shift+R` (Windows/Linux) or `Cmd+Shift+R` (Mac)
2. Clear browser cache
3. Check CSS file path in HTML: `<link rel="stylesheet" href="/css/main.css">`
4. Verify CSS file exists

### JavaScript Errors

**Check browser console:**
- Press `F12` (DevTools)
- Click "Console" tab
- Look for error messages

**Common fixes:**
- Ensure all script tags are before `</body>`
- Check for typos in function names
- Verify file paths

### Mobile Menu Not Working

**Check:**
1. `main.js` is loaded
2. Mobile menu toggle ID matches: `id="mobile-menu-toggle"`
3. Main nav ID matches: `id="main-nav"`
4. Browser console for JavaScript errors

---

## Project Structure

```
kuas-website-clone/
│
├── index.html                  # Homepage
├── test-server.py              # Simple local server
├── server.py                   # Enhanced server with logging
├── README.md                   # Full documentation
├── DEPLOYMENT.md               # Deployment guide
├── SITEMAP.md                  # Complete page list
├── QUICK-START.md              # This file
├── sitemap.txt                 # URL sitemap
├── vercel.json                 # Vercel configuration
├── package.json                # Project metadata
├── .gitignore                  # Git ignore rules
│
├── css/
│   └── main.css                # Main stylesheet (2,114 lines)
│
├── js/
│   ├── main.js                 # Interactive features (930 lines)
│   └── components.js           # Component loader (312 lines)
│
├── components/
│   ├── header.html             # Reusable header
│   └── footer.html             # Reusable footer
│
├── pages/
│   ├── admission/
│   │   ├── index.html          # Admission overview
│   │   ├── under.html          # Undergraduate admission
│   │   ├── graduate.html       # Graduate admission
│   │   └── scholarship.html    # Scholarships
│   ├── academics/
│   │   └── index.html          # Academics overview
│   ├── about/
│   │   └── index.html          # About KUAS
│   └── contact/
│       ├── index.html          # Contact page
│       └── faq.html            # FAQ with search
│
└── images/
    ├── logos/                  # KUAS logos
    ├── hero/                   # Hero slider images (8)
    ├── academics/              # Program thumbnails
    ├── banners/                # Page banners
    ├── news/                   # News images
    ├── social/                 # Social media icons
    └── common/                 # Common UI elements
```

---

## Useful Commands Cheat Sheet

```bash
# Start server
python test-server.py

# List all HTML pages
find . -name "*.html"

# Count lines of code
wc -l css/main.css js/main.js

# Search for text in files
grep -r "search term" pages/

# Git commands
git status                      # Check status
git add .                       # Stage all changes
git commit -m "Message"         # Commit
git push origin main            # Push to GitHub

# Vercel deployment
vercel                          # Deploy preview
vercel --prod                   # Deploy production
vercel logs                     # View logs
```

---

## Next Steps

1. ✅ Run the site locally
2. ✅ Explore existing pages
3. ✅ Make your first edit
4. ✅ Deploy to Vercel
5. ⬜ Create additional pages (see SITEMAP.md)
6. ⬜ Customize styling
7. ⬜ Add new features

---

## Resources

- **Full Documentation:** [README.md](README.md)
- **Deployment Guide:** [DEPLOYMENT.md](DEPLOYMENT.md)
- **Page List:** [SITEMAP.md](SITEMAP.md)
- **Original Site:** [kuas.ac.jp/en](https://www.kuas.ac.jp/en/)
- **Vercel Docs:** [vercel.com/docs](https://vercel.com/docs)

---

## Getting Help

1. Check the **FAQ page**: `/pages/contact/faq.html`
2. Read **README.md** for detailed documentation
3. Review **browser console** for JavaScript errors
4. Check **Network tab** in DevTools for loading issues

---

## Tips for Success

✅ **Always test locally** before deploying
✅ **Use browser DevTools** (F12) for debugging
✅ **Commit often** with descriptive messages
✅ **Follow existing code style** for consistency
✅ **Test on mobile** using browser device emulation
✅ **Check all pages** after making global changes

---

*Happy coding! 🚀*

*Built with ❤️ using Claude Code*
