# APISWEA Website

**Asian & Pacific Islander Social Work Educators Association**  
Production-ready static website for GitHub Pages deployment.

---

## 📁 File Structure

```
apiswea-site/
├── index.html          ← Homepage
├── membership.html     ← Membership plans & how to join
├── conference.html     ← 2026 Macau International Conference
├── scholarships.html   ← Fellowships & scholarships
├── about.html          ← About Us & Executive Board
├── style.css           ← Shared stylesheet (all pages)
└── README.md           ← This file
```

---

## 🚀 Deployment to GitHub Pages (Step-by-Step)

### Step 1 — Create a GitHub Account
1. Go to [github.com](https://github.com) and click **Sign up**
2. Choose a free plan
3. Verify your email address

### Step 2 — Create a New Repository
1. Click the **+** icon (top right) → **New repository**
2. Repository name: `apiswea-website` (or `apiswea.github.io` for a cleaner URL — see note below)
3. Set visibility to **Public**
4. **Do NOT** check "Initialize with README" (we'll upload our own files)
5. Click **Create repository**

> 💡 **URL tip:** If you name the repo `[yourusername].github.io`, the site will be at `https://[yourusername].github.io/`. Otherwise it will be at `https://[yourusername].github.io/apiswea-website/`.

### Step 3 — Upload the Website Files
**Option A — Upload via GitHub web interface (recommended for non-developers):**
1. On the empty repository page, click **uploading an existing file**
2. Drag and drop ALL files from this folder: `index.html`, `membership.html`, `conference.html`, `scholarships.html`, `about.html`, `style.css`
3. Scroll down, add a commit message like `Initial website upload`
4. Click **Commit changes**

**Option B — Using Git (for developers):**
```bash
git init
git add .
git commit -m "Initial website upload"
git branch -M main
git remote add origin https://github.com/[yourusername]/apiswea-website.git
git push -u origin main
```

### Step 4 — Enable GitHub Pages
1. In your repository, click **Settings** (top tab)
2. In the left sidebar, click **Pages**
3. Under **Source**, select **Deploy from a branch**
4. Set Branch to **main**, folder to **/ (root)**
5. Click **Save**
6. Wait 1–2 minutes, then your site will be live at the URL shown

### Step 5 — (Optional) Connect a Custom Domain
If APISWEA has a domain (e.g., `apiswea.org`):
1. In Settings → Pages → Custom domain, enter your domain
2. At your domain registrar (GoDaddy, Namecheap, etc.), add these DNS records:
   - Type: `A`, Name: `@`, Values: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - Type: `CNAME`, Name: `www`, Value: `[yourusername].github.io`
3. Check **Enforce HTTPS** in GitHub Pages settings

---

## ✏️ Updating Content

### To update text on any page:
1. Go to your repository on GitHub
2. Click on the file you want to edit (e.g., `conference.html`)
3. Click the **pencil icon** (Edit this file)
4. Make your changes
5. Click **Commit changes**
6. The site updates automatically within 1–2 minutes

### Common updates:
- **Conference deadlines** → Edit `conference.html`, find the timeline section
- **News items** → Edit `index.html`, find the "News & Announcements" section  
- **Board members** → Edit `about.html`, find the "Executive Board" section
- **Scholarship details** → Edit `scholarships.html`
- **Membership fees** → Edit `membership.html`, find the plan cards

---

## 🖼️ Images

All images are loaded from [Unsplash](https://unsplash.com) (free, no attribution required for web use). To replace any image:
1. Find a photo on Unsplash
2. Copy the image URL (right-click → Copy image address)
3. Replace the `src="https://images.unsplash.com/..."` in the relevant HTML file

---

## 🌐 Pages & URLs

| Page | File | URL (after deployment) |
|------|------|------------------------|
| Home | `index.html` | `https://[username].github.io/` |
| Membership | `membership.html` | `.../membership.html` |
| Conference | `conference.html` | `.../conference.html` |
| Scholarships | `scholarships.html` | `.../scholarships.html` |
| About Us | `about.html` | `.../about.html` |

---

## 🎨 Design Notes

- **Fonts:** Cormorant Garamond (headings) + Outfit (body) — loaded from Google Fonts
- **Primary color:** `#0c2340` (deep navy)
- **Accent:** `#c8963c` (gold)
- **All colors** are defined as CSS variables in `style.css` — edit `:root {}` at the top to change the color scheme globally

---

## 📧 Contact Emails Referenced in Site

| Purpose | Email |
|---------|-------|
| General inquiries | apiswea@gmail.com |
| Membership payments | apiwea@gmail.com |
| Treasurer (Dr. Peter Szto) | pszto@unomaha.edu |
| Doctoral Fellowship (Prof. Patrick Leung) | pleung@uh.edu |
| Conference submissions | apiwswea2026@163.com |

---

*Built for APISWEA · 2026*
