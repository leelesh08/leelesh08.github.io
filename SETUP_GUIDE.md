# Portfolio Setup & Customization Guide

## 🚀 Quick Start (5 Minutes)

### Step 1: Download the Portfolio
All files are already organized. Navigate to the `portfolio/` directory.

### Step 2: Start Local Server
Choose one option based on your system:

**Python 3 (Recommended)**:
```bash
cd portfolio
python -m http.server 8000
# Visit: http://localhost:8000
```

**Python 2**:
```bash
cd portfolio
python -m SimpleHTTPServer 8000
```

**Node.js**:
```bash
cd portfolio
npx http-server
```

**PHP**:
```bash
cd portfolio
php -S localhost:8000
```

### Step 3: Open in Browser
Visit `http://localhost:8000` to see your portfolio

---

## 📝 Customization Steps

### 1. Update Personal Information

**Edit `index.html`:**

**A. Hero Section (Line ~150)**
```html
<h1 class="hero-name">
  <span class="glitch" data-text="YOUR_NAME">YOUR_NAME</span><br/>
  <span class="g glitch" data-text="YOUR_LAST_NAME">YOUR_LAST_NAME</span>
</h1>
<p class="hero-role">Your Title · Your Subtitle</p>
<p class="hero-desc">
  Write your compelling about statement here...
</p>
```

**B. About Section (Line ~280)**
```html
<p>Hi — I'm <strong>Your Name</strong>, your background here...</p>
```

**C. Education Card (Line ~325)**
```html
<div class="edu-school">Your University Name, City</div>
<div class="edu-meta">
  <span>2022 — 2026</span>
  <span class="cgpa">CGPA: X.X</span>
</div>
```

**D. Stats (Line ~275)**
```html
<div class="stat"><div class="stat-num">X+</div><div class="stat-label">PROJECTS</div></div>
<div class="stat"><div class="stat-num">X+</div><div class="stat-label">CERTS</div></div>
<div class="stat"><div class="stat-num">X.X</div><div class="stat-label">CGPA</div></div>
```

### 2. Update Skills Section

**Edit `index.html` (Line ~445)**

Add or remove skill tags:
```html
<div class="skill-cat reveal reveal-delay-1">
  <div class="skill-cat-head">
    <div class="skill-cat-icon">🔐</div>
    <div class="skill-cat-name">YOUR_CATEGORY</div>
  </div>
  <div class="skill-tags">
    <span class="skill-tag">Skill 1</span>
    <span class="skill-tag">Skill 2</span>
    <span class="skill-tag c">Language</span>
  </div>
</div>
```

**Color variations:**
- `skill-tag` → Green tag
- `skill-tag c` → Cyan tag

### 3. Update Projects

**Edit `index.html` (Line ~510)**

For each project, update:
```html
<div class="proj-card reveal reveal-delay-1">
  <div class="proj-num">PROJECT / 01</div>
  <div class="proj-icon">🔌</div>
  <h3 class="proj-title">Your Project Name</h3>
  <p class="proj-desc">Your project description here...</p>
  <div class="proj-tags">
    <span class="ptag">Tech 1</span>
    <span class="ptag">Tech 2</span>
  </div>
  <div class="proj-learn">
    <strong>Key Learning:</strong> What you learned...
  </div>
  <a href="YOUR_GITHUB_LINK" target="_blank" class="proj-link">
    <!-- SVG stays same -->
    VIEW_SOURCE
  </a>
</div>
```

### 4. Update Experience

**Edit `index.html` (Line ~625)**

```html
<div class="tl-item reveal">
  <div class="tl-dot special"></div> <!-- For current role -->
  <div class="tl-card">
    <div class="tl-meta">
      <span class="tl-badge isro">CURRENT</span> <!-- Or INTERNSHIP -->
      <span class="tl-date">Jan 2026 — Present</span>
    </div>
    <div class="tl-title">Your Job Title</div>
    <div class="tl-company">Company Name</div>
    <ul class="tl-points">
      <li>Achievement 1</li>
      <li>Achievement 2</li>
      <li>Achievement 3</li>
    </ul>
  </div>
</div>
```

### 5. Update Certifications

**Edit `index.html` (Line ~690)**

```html
<div class="cert-card reveal reveal-delay-1">
  <div class="cert-logo">🛡️</div>
  <div class="cert-issuer">ISSUER NAME</div>
  <div class="cert-name">Certification Name</div>
  <div class="cert-date">Month Year</div>
</div>
```

### 6. Update Journey Timeline

**Edit `index.html` (Line ~750)**

```html
<div class="journey-item reveal">
  <div class="journey-content">
    <div class="journey-year">2022</div>
    <div class="journey-title-txt">Milestone Title</div>
    <div class="journey-desc">Description of what happened...</div>
  </div>
  <div class="journey-node"><div class="journey-dot"></div></div>
</div>
```

### 7. Update Contact Information

**Edit `index.html` (Line ~920)**

```html
<a href="mailto:your@email.com" class="contact-link">
  <div class="contact-link-icon">✉️</div>
  <div class="contact-link-text">
    <h4>EMAIL</h4>
    <p>your@email.com</p>
  </div>
</a>

<a href="https://www.linkedin.com/in/yourprofile" target="_blank" class="contact-link">
  <!-- icon SVG -->
  <div class="contact-link-text">
    <h4>LINKEDIN</h4>
    <p>yourprofile</p>
  </div>
</a>

<a href="https://github.com/yourprofile" target="_blank" class="contact-link">
  <!-- icon SVG -->
  <div class="contact-link-text">
    <h4>GITHUB</h4>
    <p>github.com/yourprofile</p>
  </div>
</a>

<a href="tel:+your-number" class="contact-link">
  <div class="contact-link-icon">📱</div>
  <div class="contact-link-text">
    <h4>PHONE</h4>
    <p>+XX XXXXXXXXXX</p>
  </div>
</a>
```

### 8. Add Your Resume

**Place in `assets/` folder:**
1. Save your resume as PDF
2. Name it `Varshith_Resume.pdf` or update the path
3. Update the download link in resume section (Line ~850)

```html
<a href="assets/YOUR_RESUME_NAME.pdf" download class="btn btn-solid">
  DOWNLOAD
</a>
```

### 9. Add Profile Photo

**Option A: Place in `assets/` folder:**
1. Add your photo to `assets/profile.jpg`
2. Update hero section:

```html
<div class="photo-box">
  <div class="scan-line"></div>
  <img src="assets/profile.jpg" alt="Surya Varshith" style="width:100%;height:100%;object-fit:cover;border-radius:50%;">
</div>
```

**Option B: Use External URL:**
```html
<div class="photo-box">
  <div class="scan-line"></div>
  <img src="https://your-image-url.com/photo.jpg" alt="Surya Varshith">
</div>
```

### 10. Update Footer

**Edit `index.html` (Line ~960)**
```html
<div class="footer-copy">
  Designed & built by <span>Your Name</span> · 2026 · <span>v2.0</span>
</div>
```

---

## 🎨 Styling Customization

### Change Colors

**Edit `css/styles.css` (Line ~9)**

```css
:root {
  --g:        #00ff41;  /* Primary green */
  --g2:       #00cc33;  /* Secondary green */
  --c:        #00e5ff;  /* Primary cyan */
  --c2:       #00b8d4;  /* Secondary cyan */
  --r:        #ff0040;  /* Red accent */
  --bg:       #020509;  /* Main background */
  --bg2:      #040b0f;  /* Secondary background */
  --surface:  #071018;  /* Card background */
  --surface2: #0a1520;  /* Hover background */
  --text:     #c8f0c8;  /* Main text */
  --text-m:   #5a8a6a;  /* Medium text */
  --text-d:   #2a4a3a;  /* Dark text */
}
```

### Change Fonts

**Edit `css/styles.css` (Line ~25)**

```css
:root {
  --mono:  'Your Monospace Font', monospace;
  --head:  'Your Display Font', monospace;
  --body:  'Your Body Font', sans-serif;
}
```

### Adjust Animations

**Matrix Rain Speed (js/script.js, Line 41)**
```javascript
setInterval(drawMatrix, 50);  // Lower = faster, Higher = slower
```

**Typing Speed (js/script.js, Line 48)**
```javascript
setTimeout(typeLine, 45);  // Lower = faster typing
```

**Scroll Reveal Delay (css/styles.css)**
```css
.reveal-delay-1 { transition-delay: 0.1s; }
.reveal-delay-2 { transition-delay: 0.2s; }
.reveal-delay-3 { transition-delay: 0.3s; }
.reveal-delay-4 { transition-delay: 0.4s; }
```

---

## ✅ Final Checklist

Before deploying:
- [ ] All personal information updated
- [ ] All skills added
- [ ] All projects described
- [ ] Work experience updated
- [ ] Certifications added
- [ ] Contact information current
- [ ] Resume file added and linked
- [ ] Profile photo added (or placeholder removed)
- [ ] All links tested and working
- [ ] No typos or broken formatting
- [ ] Tested on mobile devices
- [ ] Tested all interactive features

---

## 🔍 Testing Before Deployment

### 1. Test Locally
```bash
python -m http.server 8000
# Visit all sections, click all links
```

### 2. Mobile Testing
- Resize browser to mobile width (375px)
- Check hamburger menu works
- Verify all text readable
- Test form on mobile

### 3. Link Verification
- Test all internal anchor links (#about, #skills, etc.)
- Test all external links (GitHub, LinkedIn, etc.)
- Verify download links work
- Test mailto and phone links

### 4. Browser Testing
- Test in Chrome/Edge
- Test in Firefox
- Test in Safari
- Check console for errors (F12)

### 5. Performance Check
- Open DevTools → Lighthouse
- Run audit
- Fix any critical issues
- Aim for 90+ scores

---

## 🚀 Ready to Deploy?

1. Choose a deployment platform (see DEPLOYMENT.md)
2. Upload all files
3. Update DNS if using custom domain
4. Set up contact form email service
5. Add Google Analytics
6. Monitor performance

---

**Need help? Check DEPLOYMENT.md for detailed deployment instructions!**
