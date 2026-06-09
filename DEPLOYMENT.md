# Deployment Guide

## Quick Deploy Options

### Option 1: GitHub Pages (Free & Easy)

1. Create a GitHub repository
2. Upload all files to the `main` branch
3. Go to Settings → Pages
4. Select "Deploy from a branch" → select `main`
5. Your site will be live at: `https://yourusername.github.io/portfolio`

### Option 2: Netlify (Recommended)

1. Go to [netlify.com](https://netlify.com)
2. Click "Add new site" → "Deploy manually"
3. Drag and drop the `portfolio` folder
4. Done! You get a free subdomain and HTTPS

### Option 3: Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click "New Project" → "Import a Git Repository"
3. Select your portfolio repo
4. Click Deploy
5. Get a free domain at `yourdomain.vercel.app`

### Option 4: AWS S3 + CloudFront

1. Create an S3 bucket
2. Upload all files with "public" permissions
3. Enable "Static website hosting" in bucket settings
4. Create CloudFront distribution pointing to S3
5. Use Route 53 for custom domain

### Option 5: Traditional Web Hosting

1. Upload all files to your hosting provider via FTP
2. Ensure all file paths are correct
3. Set permissions (644 for files, 755 for directories)
4. Configure DNS if using custom domain

## Custom Domain Setup

### Using Netlify
1. Go to Site Settings → Domain management
2. Click "Add custom domain"
3. Follow the DNS configuration instructions
4. Update your domain registrar DNS records

### Using GitHub Pages
1. Add `CNAME` file in root with your domain name
2. Update DNS A record to GitHub's IP: `185.199.108.153`

## Performance Optimization

### Before Deployment

1. **Minify CSS** (optional - already quite optimized):
   ```bash
   npm install -g csso-cli
   csso css/styles.css -o css/styles.min.css
   ```

2. **Minify JavaScript** (optional):
   ```bash
   npm install -g terser
   terser js/script.js -o js/script.min.js
   ```

3. **Optimize images**:
   ```bash
   # Use online tools like TinyPNG, ImageOptim, or Squoosh
   ```

4. **Test with Lighthouse**:
   - Open DevTools → Lighthouse
   - Run audit for Performance, Accessibility, Best Practices, SEO

### Update HTML if minifying
Change the script and style links:
```html
<!-- From: -->
<link rel="stylesheet" href="css/styles.css" />
<script src="js/script.js"></script>

<!-- To: -->
<link rel="stylesheet" href="css/styles.min.css" />
<script src="js/script.min.js"></script>
```

## SSL/HTTPS

- **GitHub Pages**: Automatic HTTPS ✅
- **Netlify**: Automatic HTTPS ✅
- **Vercel**: Automatic HTTPS ✅
- **Traditional Hosting**: Use Let's Encrypt (free) or purchase SSL certificate

## DNS Configuration Examples

### A Record (for root domain)
- Type: A
- Host: @
- Value: 185.199.108.153 (for GitHub) or provider-specific IP

### CNAME Record (for www subdomain)
- Type: CNAME
- Host: www
- Value: yourusername.github.io (for GitHub)

### MX Record (if using email)
- Type: MX
- Host: @
- Value: your-mail-provider's MX record

## Contact Form Setup

### Option 1: FormSubmit.co (Recommended - No Backend)

1. Update the form action in `index.html`:
```html
<form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
```

2. Go to [formspree.io](https://formspree.io)
3. Create new form with your email
4. Copy the form ID
5. Update the form in HTML

### Option 2: Netlify Forms

1. Deploy to Netlify
2. Add `netlify` attribute to form:
```html
<form name="contact" method="POST" netlify>
```

3. Submissions appear in Netlify dashboard

### Option 3: Email Service Integration

- **SendGrid**: API-based email sending
- **Mailgun**: Transactional email service
- **AWS SES**: Simple Email Service
- Requires backend server to process form data

## Analytics Setup

### Google Analytics
1. Create Google Analytics account
2. Get your Measurement ID
3. Add to HTML head:
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

### Visitor Counter (Optional)
Use services like:
- Visitor Analytics
- Statcounter
- GoAccess (self-hosted)

## SEO Optimization

### Add Meta Tags to index.html

```html
<head>
  <!-- Basic Meta -->
  <meta name="description" content="Cybersecurity professional portfolio - Surya Varshith">
  <meta name="keywords" content="cybersecurity, portfolio, security professional">
  <meta name="author" content="Surya Varshith">
  
  <!-- Open Graph (Social Media) -->
  <meta property="og:title" content="Surya Varshith | Cybersecurity Professional">
  <meta property="og:description" content="Cybersecurity portfolio showcasing projects, skills, and experience">
  <meta property="og:image" content="https://yoursite.com/assets/og-image.jpg">
  <meta property="og:url" content="https://yoursite.com">
  
  <!-- Twitter Card -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Surya Varshith | Cybersecurity Professional">
  <meta name="twitter:description" content="Cybersecurity portfolio">
  <meta name="twitter:image" content="https://yoursite.com/assets/og-image.jpg">
  
  <!-- Favicons -->
  <link rel="icon" type="image/png" href="assets/favicon.png">
  <link rel="apple-touch-icon" href="assets/apple-touch-icon.png">
</head>
```

### Create sitemap.xml

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://yoursite.com/</loc>
    <lastmod>2026-06-07</lastmod>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://yoursite.com/#projects</loc>
    <lastmod>2026-06-07</lastmod>
    <priority>0.8</priority>
  </url>
</urlset>
```

## Monitoring & Maintenance

### Regular Checks
- Test all links (internal and external)
- Verify contact form submissions
- Check mobile responsiveness
- Monitor performance with Lighthouse
- Update resume/projects annually

### Uptime Monitoring
- Use UptimeRobot (free tier available)
- Get email alerts if site goes down
- Monitor response times

## Troubleshooting

### Common Issues

1. **Styles not loading**
   - Check CSS file path in HTML
   - Verify file permissions
   - Clear browser cache (Ctrl+Shift+Delete)

2. **JavaScript not working**
   - Open DevTools (F12) → Console
   - Check for error messages
   - Verify script.js path is correct
   - Check browser compatibility

3. **Images not displaying**
   - Verify image path in HTML
   - Check image format (jpg, png, webp)
   - Ensure images are in assets/ folder
   - Check file permissions

4. **Form not submitting**
   - Check form action URL
   - Verify email configuration
   - Open DevTools → Network tab
   - Check for CORS errors

5. **Animations stuttering**
   - Reduce matrix animation speed
   - Disable browser extensions
   - Check hardware acceleration
   - Test on different browser

## Support & Resources

- **HTML/CSS/JS Docs**: [MDN Web Docs](https://developer.mozilla.org)
- **CSS Tricks**: [CSS-Tricks](https://css-tricks.com)
- **Web Performance**: [web.dev](https://web.dev)
- **Accessibility**: [WCAG Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)

---

**Happy deploying! 🚀**
