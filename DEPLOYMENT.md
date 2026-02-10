# Deploy Portfolio to Vercel via GitHub

This guide walks you through deploying this portfolio to Vercel using a GitHub repository.

---

## Required Files & Folder Structure

Your project should follow this structure:

```
c:\00 Porfolio Loki\
├── index.html              # Main portfolio page (entry point)
├── profile.html            # (optional) Remove if unused
├── main.js                 # JavaScript functionality
├── styles.css              # Stylesheet
├── professional_photo.jpeg # Profile/hero image
├── resume.pdf              # Downloadable resume
├── vercel.json             # Vercel configuration
├── .gitignore              # Git ignore rules
└── DEPLOYMENT.md           # This file
```

### File Purposes

| File | Required | Purpose |
|------|----------|---------|
| `index.html` | Yes | Main entry point; Vercel serves this at `/` |
| `main.js` | Yes | Mobile menu, animations, form handling |
| `styles.css` | Yes | All styling |
| `professional_photo.jpeg` | Yes | Hero section image |
| `resume.pdf` | Yes | Downloadable resume |
| `vercel.json` | Yes | Vercel deployment config |
| `profile.html` | No | Old/unused page; safe to delete |

---

## Vercel Build Settings

For this **static HTML site**, use these values in Vercel:

| Setting | Value |
|---------|-------|
| **Framework Preset** | `Other` |
| **Build Command** | *(leave empty)* or `echo "Static site - no build"` |
| **Output Directory** | `.` (root) |
| **Install Command** | *(leave empty)* |
| **Root Directory** | *(leave empty)* |

No build step is needed. Vercel serves the files as-is.

---

## Step-by-Step Deployment

### 1. Initialize Git & Push to GitHub

In your project folder, run:

```powershell
cd "c:\00 Porfolio Loki"

# Initialize Git (if not already)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - Portfolio ready for deployment"

# Create repo on GitHub first, then:
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

### 2. Create GitHub Repository

1. Go to [github.com/new](https://github.com/new)
2. Set **Repository name** (e.g. `portfolio-lokesh`)
3. Choose **Public**
4. Do **not** add README, .gitignore, or license (you already have these)
5. Click **Create repository**
6. Copy the repository URL and use it in the `git remote add origin` command above

### 3. Deploy on Vercel

1. Go to [vercel.com](https://vercel.com) and sign in (use **Continue with GitHub**)
2. Click **Add New…** → **Project**
3. Import your GitHub repository (e.g. `portfolio-lokesh`)
4. Vercel will auto-detect the project. Verify:
   - **Framework Preset:** Other
   - **Build Command:** *(empty)*
   - **Output Directory:** `.`
5. Click **Deploy**
6. Wait for the deployment to finish (about 1–2 minutes)

### 4. Access Your Site

- Live URL: `https://your-project-name.vercel.app`
- Each `git push` to `main` triggers a new deployment

---

## Vercel Dashboard Settings (Reference)

| Section | Setting |
|---------|---------|
| **Build & Development** | |
| Build Command | *(empty)* |
| Output Directory | `.` |
| Install Command | *(empty)* |
| **Root Directory** | *(empty)* |

---

## Custom Domain (Optional)

1. In Vercel: **Project** → **Settings** → **Domains**
2. Add your domain (e.g. `lokeshmopada.com`)
3. Update DNS as instructed:
   - **A record:** `76.76.21.21`
   - **CNAME** (for `www`): `cname.vercel-dns.com`

---

## Troubleshooting

| Issue | Fix |
|-------|-----|
| 404 on page load | Ensure `index.html` is in the project root and `Output Directory` is `.` |
| CSS/JS not loading | Check that paths in HTML are relative (`styles.css`, not `/styles.css`) |
| Images not showing | Ensure image filenames and paths match exactly |
| Build fails | Leave Build Command empty; no build is required for this project |

---

## Checklist Before Deploy

- [ ] `index.html`, `main.js`, `styles.css` in project root
- [ ] `professional_photo.jpeg` present
- [ ] `resume.pdf` present
- [ ] `vercel.json` in project root
- [ ] All changes committed and pushed to GitHub
