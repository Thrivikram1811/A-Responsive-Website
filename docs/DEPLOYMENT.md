# Deployment Guide

This project is a static site (HTML + CSS + JS) and can be deployed anywhere that serves static files — for free.

---

## GitHub Pages (Recommended for GitHub repos)

1. Push your code to a GitHub repository.
2. Go to **Settings → Pages**.
3. Under **Source**, choose **Deploy from a branch**.
4. Select branch: `main`, folder: `/ (root)`.
5. Click **Save**.
6. Your site will be live at `https://<username>.github.io/<repo-name>/` within ~60 seconds.

**Custom domain:**
Add a `CNAME` file to the repo root containing your domain (e.g. `www.yourdomain.com`), then point your DNS `CNAME` record to `<username>.github.io`.

---

## Netlify

**Drag & Drop (fastest)**
1. Go to [app.netlify.com/drop](https://app.netlify.com/drop).
2. Drag the project folder onto the page.
3. Done — you'll get a `*.netlify.app` URL instantly.

**Continuous deployment from GitHub**
1. Log in to Netlify and click **Add new site → Import an existing project**.
2. Connect GitHub and select your repository.
3. Build settings: Build command — *(leave empty)*, Publish directory — `.` (root).
4. Click **Deploy site**.

Every push to `main` will automatically redeploy.

---

## Vercel

```bash
npm install -g vercel
vercel
```

Follow the prompts. Vercel detects a static site automatically — no configuration needed.

---

## Cloudflare Pages

1. Log in to [dash.cloudflare.com](https://dash.cloudflare.com) and go to **Pages**.
2. Click **Create a project → Connect to Git**.
3. Select your repository.
4. Build settings: Framework preset — **None**, Build command — *(leave empty)*, Output directory — `/`.
5. Click **Save and Deploy**.

Cloudflare Pages includes a global CDN and free SSL automatically.

---

## Self-Hosted (Nginx)

```nginx
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;
    root /var/www/responsive-website;
    index index.html;

    location / {
        try_files $uri $uri/ =404;
    }

    # Cache static assets
    location ~* \.(css|js|png|jpg|webp|svg|ico|woff2)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # Gzip
    gzip on;
    gzip_types text/html text/css application/javascript;
}
```

Pair with [Certbot](https://certbot.eff.org/) for free SSL:
```bash
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
```

---

## Environment Checklist Before Going Live

- [ ] Replace placeholder text (name, bio, project descriptions)
- [ ] Update social media links in the footer
- [ ] Add real project images to `assets/images/`
- [ ] Connect contact form to a real backend (e.g. [Formspree](https://formspree.io), [EmailJS](https://www.emailjs.com))
- [ ] Set up Google Analytics or Plausible for traffic insights
- [ ] Add a `sitemap.xml` for SEO
- [ ] Test on Chrome, Firefox, Safari, and a real mobile device
- [ ] Run [PageSpeed Insights](https://pagespeed.web.dev) and target 90+ scores
