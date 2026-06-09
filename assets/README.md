# Assets Folder Guide

## 📁 What Goes Here

This folder is for storing media files and downloadable documents for your portfolio.

## 📄 Recommended Files to Add

### Resume (Required)
- **File**: `Varshith_Resume.pdf` (or your name)
- **Format**: PDF recommended
- **Size**: Keep under 5MB
- **What to include**:
  - Contact information
  - Professional summary
  - Experience section
  - Education
  - Skills
  - Certifications
  - Projects
  - Links (GitHub, LinkedIn, portfolio)

**How to update the download link in index.html**:
```html
<a href="assets/YOUR_RESUME_NAME.pdf" download class="btn btn-solid">
  <svg width="14" height="14" ...></svg>
  DOWNLOAD
</a>
```

### Profile Photo (Recommended)
- **File**: `profile.jpg` or `profile.png`
- **Size**: 500x500px minimum (1000x1000px recommended)
- **Format**: JPG or PNG (JPG is smaller)
- **Subject**: Professional headshot or portrait

**How to add to hero section in index.html**:
```html
<div class="photo-box">
  <div class="scan-line"></div>
  <img src="assets/profile.jpg" alt="Your Name" style="width:100%;height:100%;object-fit:cover;border-radius:50%;">
</div>
```

### Social Media Images (Optional)
- **File**: `og-image.jpg` - Open Graph image for social sharing
- **Size**: 1200x630px
- **What to include**: Your portfolio name/photo + URL
- **Purpose**: Shows when portfolio is shared on Twitter, LinkedIn, etc.

**How to add to HTML head**:
```html
<meta property="og:image" content="assets/og-image.jpg">
<meta name="twitter:image" content="assets/og-image.jpg">
```

### Favicon (Optional)
- **File**: `favicon.ico` or `favicon.png`
- **Size**: 32x32px minimum
- **What**: Your logo or initial

**How to add to HTML head**:
```html
<link rel="icon" type="image/png" href="assets/favicon.png">
<link rel="apple-touch-icon" href="assets/apple-touch-icon.png">
```

### Project Files (Optional)
- Source code repositories
- Project documentation
- Demo files
- Screenshots

---

## 🎨 File Recommendations

### Profile Photo Best Practices
✅ **Good**:
- Smiling, friendly expression
- Professional clothing
- Plain or blurred background
- Good lighting
- Clear face visible
- Square or near-square crop

❌ **Avoid**:
- Group photos
- Casual selfies
- Sunglasses or hats
- Very dark/blurry images
- Overly edited or filtered
- Distracting backgrounds

### Resume Best Practices
✅ **Good**:
- Clean, simple design
- 1 page (max 2 for extensive experience)
- Clear hierarchy with sections
- Consistent formatting
- No photos/graphics
- PDF format (preserves layout)
- 11-12pt font, readable sans-serif

❌ **Avoid**:
- Too much color/design
- Long paragraphs
- Spelling/grammar errors
- Out-of-date information
- Multiple file formats
- Very small text
- Personal information (SSN, photo unless required)

---

## 📊 File Size Guidelines

### Recommended Maximum Sizes
- **Profile Photo**: 500KB (compress with TinyPNG)
- **Resume PDF**: 2MB (most PDF generators are smaller)
- **Open Graph Image**: 300KB
- **Favicon**: 50KB

### How to Compress Images
1. **Online Tools** (easiest):
   - TinyPNG.com
   - Squoosh.app
   - ImageOptim.com

2. **Command Line**:
   ```bash
   # Using ImageMagick
   convert input.jpg -resize 1000x1000 -quality 85 output.jpg
   
   # Using FFmpeg
   ffmpeg -i input.jpg -vf scale=1000:1000 output.jpg
   ```

3. **Online Converters**:
   - Cloudconvert.com
   - OnlineConvert.com
   - Zamzar.com

---

## 🔄 File Organization Tips

```
assets/
├── resume/
│   ├── Varshith_Resume_v1.pdf      # Versioned resumes
│   ├── Varshith_Resume_v2.pdf
│   └── Varshith_Resume_LATEST.pdf  # Current version
├── photos/
│   ├── profile.jpg                 # Main profile photo
│   ├── og-image.jpg                # Social media preview
│   └── hero-bg.jpg                 # Large background (if used)
├── icons/
│   ├── favicon.png
│   ├── apple-touch-icon.png
│   └── logo.svg
├── docs/
│   ├── certificates/
│   ├── projects/
│   └── recommendations/
└── README.md                       # This file
```

---

## 🔐 Security Considerations

### DO NOT store in assets folder:
- Personal identification numbers
- Passport or ID card images
- Credit card information
- Sensitive personal data
- Private keys or tokens
- Passwords

### DO anonymize:
- Full addresses (city/state OK, street address not OK)
- Phone numbers (use masked format)
- Personal email if using company email
- Sensitive project details

---

## 📝 Adding Files to Your Portfolio

### Update Resume Link
In `index.html` (around line 850):
```html
<a href="assets/YOUR_FILE_NAME.pdf" download class="btn btn-solid">
  <svg width="14" height="14" ...></svg>
  DOWNLOAD
</a>
```

### Add Profile Photo
In `index.html` (around line 210):
```html
<div class="photo-box">
  <div class="scan-line"></div>
  <img src="assets/profile.jpg" alt="Your Name">
</div>
```

### Add Open Graph Image
In `index.html` head section (line ~10):
```html
<meta property="og:image" content="assets/og-image.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
```

### Add Favicon
In `index.html` head section:
```html
<link rel="icon" type="image/png" href="assets/favicon.png">
<link rel="apple-touch-icon" href="assets/apple-touch-icon.png">
```

---

## 🚀 Deployment with Assets

### GitHub Pages
- Upload all files to repository
- Assets load from `/assets/` path
- Make sure file extensions match (case-sensitive on Linux)

### Netlify
- Drag all files into Netlify
- Assets automatically served from root
- No special configuration needed

### Traditional Web Hosting
- Upload assets folder as-is
- Update paths if in subdirectory
- Check file permissions (644 for files, 755 for directories)

---

## 🆘 Troubleshooting

### Assets Not Loading?

**Check 1: File Path**
- Open DevTools (F12) → Network tab
- Look for 404 errors
- Verify correct path in HTML

**Check 2: File Permissions**
- Files should be readable (644)
- Directories should be executable (755)

**Check 3: Case Sensitivity**
- On Linux/Mac: filenames are case-sensitive
- Use lowercase filenames (profile.jpg not Profile.JPG)

**Check 4: Deployment**
- Check if files were actually uploaded
- Verify with FTP/SFTP
- Check hosting provider's file manager

### File Size Too Large?

Use an image optimizer:
- TinyPNG (free, excellent compression)
- ImageOptim (Mac)
- OptiPNG (Linux/Windows)
- Squoosh.app (web-based)

### Resume Not Downloading?

Check that:
- File path is correct
- File exists in assets folder
- File is readable by server
- File format is supported (.pdf, .docx)

---

## 📊 Quick Checklist

- [ ] Created assets folder
- [ ] Added resume PDF
- [ ] Added profile photo (optional)
- [ ] Updated resume link in HTML
- [ ] Updated photo path in HTML
- [ ] Created OG image for social sharing (optional)
- [ ] Added favicon (optional)
- [ ] Tested all links work
- [ ] Verified file sizes are reasonable
- [ ] Compressed images if needed

---

## 💡 Pro Tips

1. **Version your resume**: Keep multiple versions (generic, specific role, etc.)
2. **Keep backups**: Store original files before compressing
3. **Use PDFs for resume**: Better for recruiters' ATS systems
4. **Optimize images**: Faster load times = better user experience
5. **Use consistent naming**: Makes files easier to find and manage
6. **Add alt text**: For accessibility and SEO

---

**Happy adding! 🎉**
