# 🚀 How to Host BirthdayMagic Online (100% Free & Fast)

This folder contains the complete, production-ready source code and pre-compiled production build for **BirthdayMagic**.

You can host this website online in just a few minutes using any of the methods below.

---

## ⚡ Method 1: Instant Drag & Drop on Netlify (Easiest — No Git or Coding Needed)

This is the fastest method (takes ~30 seconds):

1. Go to **[https://app.netlify.com/drop](https://app.netlify.com/drop)** in your web browser.
2. Sign in or create a free Netlify account.
3. Open this folder on your computer:
   `c:\Users\souma hazra\OneDrive\Desktop\birthbay wishes`
4. Drag and drop the **`dist`** folder directly into the Netlify Drop box on the website.
5. 🎉 **Done!** Netlify will immediately give you a live HTTPS web address (e.g., `https://birthday-magic-surprise.netlify.app`).
6. You can change the site name to something custom in **Site configuration → Change site name**.

---

## ⚡ Method 2: Host on Vercel (Recommended for Git Users)

1. Upload this `birthbay wishes` folder to a GitHub repository:
   ```bash
   git init
   git add .
   git commit -m "Initial commit of BirthdayMagic"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/birthday-magic.git
   git push -u origin main
   ```
2. Go to **[https://vercel.com](https://vercel.com)** and sign in with GitHub.
3. Click **"Add New..." → "Project"**.
4. Select your `birthday-magic` repository and click **"Import"**.
5. Framework preset will automatically detect **Vite**.
6. Click **"Deploy"**!
7. Within 30 seconds, your site is live with custom domain support and SSL.

---

## ⚡ Method 3: Cloudflare Pages

1. Go to **[Cloudflare Dashboard](https://dash.cloudflare.com/)** → **Workers & Pages**.
2. Click **Create Application → Pages → Connect to Git**.
3. Select this repository.
4. Set Build Settings:
   - Framework preset: `Vite`
   - Build command: `npm run build`
   - Build output directory: `dist`
5. Click **Save and Deploy**.

---

## 💻 How to Run Locally on Your Computer

If you ever want to test or make edits locally:

1. Open PowerShell or Command Prompt in this folder:
   ```bash
   cd "C:\Users\souma hazra\OneDrive\Desktop\birthbay wishes"
   ```
2. Install dependencies (only needed once):
   ```bash
   npm install
   ```
3. Start the local server:
   ```bash
   npm run dev
   ```
4. Open **http://localhost:5173** in your browser!
5. To rebuild the production bundle after making code edits:
   ```bash
   npm run build
   ```

---

## 📁 Key Files in this Folder

- **`dist/`**: The compiled static website ready for instant hosting.
- **`src/`**: All React components, templates, sound effects engine, photo stories, and styling.
- **`vercel.json`**: Routing configuration for Vercel so shareable gift URLs (`?gift=id`) work seamlessly.
- **`netlify.toml`**: Routing configuration for Netlify.
- **`package.json`**: Project dependencies and build scripts.
- **`index.html`**: The main HTML entry point with Google Fonts pre-loaded.
