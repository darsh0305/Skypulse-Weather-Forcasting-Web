# Deployment Guide
## SkyPulse — Weather Application

---

**Document Version:** 1.0  
**Date:** June 29, 2026  

---

## 1. Overview

SkyPulse is a static client-side application with no backend or build step required. It can be deployed to any static file hosting service or run directly from the local filesystem.

---

## 2. Prerequisites

| Requirement | Details |
|-------------|---------|
| API Key | Free OpenWeatherMap API key ([sign up here](https://openweathermap.org/api)) |
| Browser | Chrome 90+, Firefox 88+, Safari 14+, or Edge 90+ |
| Files | `index.html`, `style.css`, `script.js` |

---

## 3. Local Setup

### Step-by-step

1. **Download/clone the project files**
   ```bash
   git clone <repository-url>
   cd weather-app
   ```

2. **Add your API key**  
   Open `script.js` and replace the placeholder on line 5:
   ```js
   const API_KEY = 'YOUR_API_KEY_HERE';  // ← Replace with your actual key
   ```

3. **Open in browser**  
   Double-click `index.html` or run:
   ```bash
   # Option A: Direct open
   start index.html          # Windows
   open index.html            # macOS
   xdg-open index.html       # Linux

   # Option B: Local server (recommended for best experience)
   npx serve .
   # or
   python -m http.server 8000
   ```

---

## 4. Hosting Options

### 4.1 GitHub Pages (Free)

1. Push the project to a GitHub repository
2. Go to **Settings → Pages**
3. Set source to the branch containing your files (e.g., `main`)
4. Click **Save**
5. Your app will be live at `https://<username>.github.io/<repo-name>/`

### 4.2 Netlify (Free)

**Option A — Drag & Drop:**
1. Go to [app.netlify.com](https://app.netlify.com)
2. Drag your project folder into the deploy zone
3. Your site is live instantly

**Option B — Git Integration:**
1. Connect your GitHub repository
2. Set build command to empty (no build needed)
3. Set publish directory to `/` (root)
4. Deploy

### 4.3 Vercel (Free)

1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in your project directory
3. Follow the prompts
4. Your site is deployed

### 4.4 Firebase Hosting (Free)

1. Install Firebase CLI: `npm install -g firebase-tools`
2. Run `firebase init hosting`
3. Set public directory to `.` (current directory)
4. Run `firebase deploy`

### 4.5 Surge.sh (Free)

1. Install Surge: `npm install -g surge`
2. Run `surge` in your project directory
3. Choose a domain (e.g., `skypulse.surge.sh`)
4. Done!

---

## 5. Comparison of Hosting Platforms

| Platform | Cost | Custom Domain | SSL | CI/CD | Setup Difficulty |
|----------|------|---------------|-----|-------|-----------------|
| GitHub Pages | Free | ✅ | ✅ | ✅ (via Actions) | Easy |
| Netlify | Free | ✅ | ✅ | ✅ | Very Easy |
| Vercel | Free | ✅ | ✅ | ✅ | Easy |
| Firebase | Free (Spark) | ✅ | ✅ | ✅ | Medium |
| Surge.sh | Free | ✅ | ✅ | ❌ | Very Easy |
| Local | Free | ❌ | ❌ | ❌ | Trivial |

---

## 6. Environment Configuration

### API Key Security

> ⚠️ **Important:** Since this is a client-side application, the API key is visible in the browser's source code. For production use, consider:

| Approach | Description |
|----------|-------------|
| **Environment Variables** | Use a build tool (Vite, Webpack) to inject keys at build time |
| **Backend Proxy** | Create a simple API proxy server that holds the key server-side |
| **Domain Restriction** | Restrict the API key to specific domains in OpenWeatherMap dashboard |
| **Rate Limiting** | Monitor API usage to detect abuse |

### For Free Tier Usage
The free tier provides 1,000,000 calls/month which is more than sufficient for personal or educational use. The exposed key risk is minimal for this use case.

---

## 7. Post-Deployment Checklist

- [ ] API key is configured in `script.js`
- [ ] App loads without errors in the browser console
- [ ] Search functionality works for valid cities
- [ ] Error messages display for invalid cities
- [ ] 5-day forecast cards render correctly
- [ ] App is responsive on mobile devices
- [ ] All fonts load correctly (Google Fonts)
- [ ] Weather icons display from OpenWeatherMap CDN
- [ ] HTTPS is enabled (for hosted deployments)
- [ ] Custom domain configured (if applicable)

---

## 8. Troubleshooting

| Issue | Cause | Solution |
|-------|-------|----------|
| "API configuration error" | Invalid or missing API key | Check `script.js`, ensure key is correct |
| No weather data displays | New API key not activated | Wait 2 hours after registration |
| Fonts don't load | Blocked by network/firewall | Check Google Fonts CDN access |
| Icons don't load | CDN blocked | Check `openweathermap.org` CDN access |
| CORS errors | Opening via `file://` protocol | Use a local HTTP server instead |
| Layout broken | Old browser | Update browser to latest version |

---

*End of Deployment Guide*
