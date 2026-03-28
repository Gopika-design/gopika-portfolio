# Gopika Portfolio — Netlify Deploy Guide

## Deploy in 3 Steps

### Step 1 — Extract this ZIP
Unzip this file on your computer.

### Step 2 — Push to GitHub (or use Netlify CLI)

**Option A: GitHub (recommended)**
1. Go to github.com → New repository → name it `gopika-portfolio`
2. Inside the unzipped folder, run:
   ```
   git init
   git add .
   git commit -m "init portfolio"
   git remote add origin https://github.com/YOUR_USERNAME/gopika-portfolio.git
   git push -u origin main
   ```

**Option B: Netlify CLI**
```
npm install -g netlify-cli
npm install
netlify deploy --prod
```

### Step 3 — Connect to Netlify
1. Go to netlify.com → Add new site → Import from Git
2. Select your GitHub repo
3. Build settings are auto-detected from `netlify.toml`:
   - Build command: `npm run build`
   - Publish directory: `dist`
4. Click **Deploy site** ✅

Your site will be live at `https://your-site-name.netlify.app`

## Local Development
```
npm install
npm run dev
```
