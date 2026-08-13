# L'Étoile Artisan Bakery & Café 🥖🎂

An award-winning, luxury artisan bakery static website featuring an interactive menu with live search and category filtering, custom cake configurator, slide-over shopping cart drawer, dark/light theme switcher, order checkout modal, and responsive design.

---

## 🌟 Features

- **Warm Artisan Aesthetic**: Custom CSS design system with warm cinnamon, honey amber, and soft parchment cream colors, plus a deep espresso dark mode.
- **Interactive Daily Bakery Menu**: Live search and tab-based filtering across Breads, Pastries, Custom Cakes, Drinks, and Gluten-Free selections.
- **Custom Cake Configurator Widget**: Interactive tier stack visualization, flavor/filling selection, live quote calculator, and custom inscription.
- **Slide-over Shopping Cart**: Add to order, quantity adjustments (`+` / `-`), automatic tax and subtotal calculations, `localStorage` persistence.
- **Order Checkout Workflow**: Order pickup vs. local express delivery selector with interactive toast feedback.
- **Dark / Light Theme Toggle**: Persistent theme choice (`light` / `dark`).
- **Live Store Status**: Calculates local time to indicate live open/closed status.
- **Production-Ready Static Architecture**: Zero external frameworks or heavy dependencies required. Fast page load with standard HTML5, CSS3, and ES6 JavaScript.

---

## 📁 Project Structure

```text
c:/Users/Sinch/Downloads/Bakery/
├── index.html            # Main semantic HTML5 markup & modal overlays
├── styles.css            # Custom CSS design system, dark mode & layout grid
├── app.js                # Menu dataset, filter/search, cart state, cake builder
├── server.js             # Local Node.js static file server (for local dev testing only)
├── netlify.toml          # Netlify static deployment & security headers config
├── .gitignore            # Git ignore rules
├── README.md             # Project documentation
└── assets/
    └── images/
        └── hero_bakery.png # High-resolution hero display image
```

---

## 🛠️ Local Development & Testing

### Option A: Standard Web Browser
Open `index.html` directly in any web browser (Chrome, Edge, Firefox, Safari).

### Option B: Local Node.js Server
Run the built-in local static server helper:

```bash
node server.js
```

Then visit [http://localhost:8080](http://localhost:8080) in your browser.

---

## 🚀 Production Deployment Guide (GitHub → Netlify)

### 1. Backend Analysis
- `server.js` is a lightweight local Node.js static file server used **only for local development testing**.
- The project is a **100% static web application**.
- **No backend server process, database, or API server is required for production.** Netlify will directly host and serve all static files over global CDN.

### 2. Step 1: Initialize Git & Commit Code

Open your terminal in `C:\Users\Sinch\Downloads\Bakery` and run:

```bash
git init
git add .
git commit -m "Initial commit: L'Étoile Bakery static web application"
```

### 3. Step 2: Push to GitHub

1. Go to [GitHub.com](https://github.com) and click **New Repository**.
2. Name your repository (e.g., `etoile-artisan-bakery`) and choose Public or Private.
3. Push your code to GitHub:

```bash
git remote add origin https://github.com/<YOUR_GITHUB_USERNAME>/etoile-artisan-bakery.git
git branch -M main
git push -u origin main
```

### 4. Step 3: Deploy to Netlify

#### Method 1: Netlify GitHub Integration (Recommended for auto-deploys)
1. Log in to [Netlify.com](https://www.netlify.com/).
2. Click **Add new site** → **Import an existing project**.
3. Select **GitHub** and authorize Netlify.
4. Select your repository (`etoile-artisan-bakery`).
5. Configure deployment settings:
   - **Branch to deploy**: `main`
   - **Build command**: *(Leave blank)*
   - **Publish directory**: `.` *(or root)*
6. Click **Deploy site**.
7. Netlify will publish your site to `https://<random-name>.netlify.app`. You can customize the site domain under **Site settings → Change site name** (e.g. `etoile-artisan-bakery.netlify.app`).

#### Method 2: Netlify CLI (Direct Deployment)
Alternatively, deploy directly from your command line:

```bash
npx netlify-cli deploy --prod --dir=.
```

---

## 🔐 Environment Variables

No environment variables are required. The application runs purely client-side.

---

## ✅ Production Verification Checklist

- [x] All asset paths use clean relative paths (`styles.css`, `app.js`, `assets/images/hero_bakery.png`).
- [x] No `file:///` or `localhost` dependencies in production code.
- [x] `netlify.toml` included with security headers and static asset caching.
- [x] `.gitignore` configured to ignore unnecessary files.
- [x] Fully tested responsive layout across mobile, tablet, and desktop viewports.
