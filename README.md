# Dholi Eshaan Website - Setup Instructions

## 📋 Overview

This professional website for Eshaan Gautam includes:
- ✅ Modern, responsive design
- ✅ All 7 Facebook testimonials with links
- ✅ Professional sections (About, Services, Gallery, Contact)
- ✅ Mobile-friendly navigation
- ✅ Social media integration
- ✅ Contact form functionality

## 📁 Files Included

1. **index.html** - Main website structure
2. **styles.css** - All styling and responsive design
3. **script.js** - Interactive features and functionality
4. **README.md** - This instruction file

---

## 🚀 How to Upload to Google Sites

### Method 1: Embed as Custom HTML (Recommended for Full Features)

Unfortunately, Google Sites has limitations with custom HTML/CSS/JS. For the best result, you have two options:

#### Option A: Use a Different Hosting Platform (Recommended)

For the full professional website with all features, consider these **FREE** alternatives:

1. **GitHub Pages** (Free, Professional)
   - Create a GitHub account at https://github.com
   - Create a new repository named `dholieshaan`
   - Upload all files (index.html, styles.css, script.js)
   - Go to Settings → Pages → Enable GitHub Pages
   - Your site will be live at `username.github.io/dholieshaan`

2. **Netlify** (Free, Easy Drag & Drop)
   - Go to https://www.netlify.com
   - Sign up for free
   - Drag and drop the entire `dholi-eshaan-website` folder
   - Get instant custom domain: `yoursite.netlify.app`
   - Can connect to custom domain (dholieshaan.com)

3. **Vercel** (Free, Fast)
   - Go to https://vercel.com
   - Sign up for free
   - Import from GitHub or upload files
   - Instant deployment with custom domain support

#### Option B: Simplified Version for Google Sites

If you must use Google Sites:

1. Go to https://sites.google.com
2. Open your existing site or create a new one
3. For each section, you'll need to manually recreate using Google Sites' built-in tools:
   - Use "Text Box" for content
   - Use "Image" blocks for photos
   - Use "Embed" for social media links
   - Use "Button" for call-to-action buttons

**Note:** Google Sites doesn't support custom HTML/CSS/JS directly, so you'll lose many professional features like animations, interactive elements, and custom styling.

---

## 🎨 Customization Guide

### 1. Adding Your Photos

**IMPORTANT: Images are now constrained to prevent overflow!** The CSS includes:
- `max-width: 100%` - Images will never exceed container width
- `object-fit: cover` - Images maintain aspect ratio without distortion
- Automatic responsive sizing

Replace the image placeholders in `index.html`:

**For the About Section (Line ~130):**
```html
<!-- Replace this -->
<div class="image-placeholder">
    <i class="fas fa-image"></i>
    <p>Add your photo here</p>
</div>

<!-- With this -->
<img src="your-photo.jpg" alt="Eshaan Gautam with Dhol">
```

**For the Gallery Section (Lines ~260-330):**
```html
<!-- Replace each placeholder like this -->
<div class="gallery-item">
    <img src="event-photo-1.jpg" alt="Dholi Eshaan at event" loading="lazy">
</div>
```

**Image Size Guidelines:**
- **Gallery images:** 1200x1200px (square format works best)
- **About section photo:** 800x1000px (portrait orientation)
- **Hero background (optional):** 1920x1080px (landscape)
- **Maximum file size:** 200KB per image (use compression)

**Where to get photos:**
- Download from Instagram (@dholi.eshaan)
- Use photos from recent events
- Professional photos work best for About section

### 2. Updating Content

**Change Colors:**
In `styles.css` (Lines 11-14), modify:
```css
--primary-color: #ff6b35;  /* Main orange color */
--secondary-color: #f7931e; /* Secondary orange */
--accent-color: #c41e3a;   /* Red accent */
--gold: #ffd700;           /* Gold for stars/highlights */
```

**Update Contact Information:**
In `index.html`, find and update:
- Phone: Line ~465 (331-442-1775)
- Email: Line ~475 (gautameshaan2@gmail.com)
- Location: Line ~485 (Frisco, Texas)

**Modify Availability:**
Line ~495 - Update hours if needed

### 3. Adding More Testimonials

To add more testimonials, copy this template in `index.html` (around line ~380):

```html
<div class="testimonial-card">
    <div class="testimonial-header">
        <div class="testimonial-avatar">
            <i class="fas fa-user-circle"></i>
        </div>
        <div class="testimonial-info">
            <h4>Client Name</h4>
            <div class="stars">
                <i class="fas fa-star"></i>
                <i class="fas fa-star"></i>
                <i class="fas fa-star"></i>
                <i class="fas fa-star"></i>
                <i class="fas fa-star"></i>
            </div>
        </div>
    </div>
    <p class="testimonial-text">"Your testimonial text here"</p>
    <a href="https://www.facebook.com/profile.php?id=100087112346288" target="_blank" class="fb-link">
        <i class="fab fa-facebook"></i> View on Facebook
    </a>
</div>
```

---

## 🔗 Connecting to Custom Domain (dholieshaan.com)

### If using GitHub Pages:
1. In your repository, go to Settings → Pages
2. Under "Custom domain", enter: `www.dholieshaan.com`
3. In your domain registrar (GoDaddy, Namecheap, etc.):
   - Add CNAME record: `www` pointing to `yourusername.github.io`
   - Add A records pointing to GitHub's IPs:
     - 185.199.108.153
     - 185.199.109.153
     - 185.199.110.153
     - 185.199.111.153

### If using Netlify:
1. In Netlify dashboard, go to Site Settings → Domain Management
2. Click "Add custom domain"
3. Enter `dholieshaan.com`
4. Follow DNS configuration instructions
5. Netlify provides automatic HTTPS!

### If using Vercel:
1. Go to project Settings → Domains
2. Add `dholieshaan.com`
3. Configure DNS as instructed
4. Automatic HTTPS included

---

## 📱 Testing Your Website

### Before Publishing:

1. **Check Responsiveness:**
   - Open in Chrome DevTools (F12)
   - Toggle device toolbar
   - Test on different screen sizes

2. **Test All Links:**
   - Navigation menu
   - Social media links (Instagram, Facebook)
   - "Book Now" buttons
   - Testimonial Facebook links

3. **Test Contact Form:**
   - Fill out form
   - Submit and verify email opens
   - Check all fields are working

4. **Browser Testing:**
   - Chrome ✓
   - Firefox ✓
   - Safari ✓
   - Edge ✓

---

## 🎯 SEO & Performance Tips

### Add to `index.html` `<head>` section:

```html
<!-- Open Graph for Social Media -->
<meta property="og:title" content="Dholi Eshaan - Professional Dhol Player in Frisco, TX">
<meta property="og:description" content="Book Dholi Eshaan for your wedding, Mendhi, birthday, or cultural event. 100% recommended by 18+ clients.">
<meta property="og:image" content="your-image-url.jpg">
<meta property="og:url" content="https://www.dholieshaan.com">

<!-- Twitter Card -->
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Dholi Eshaan - Professional Dhol Player">
<meta name="twitter:description" content="Bringing authentic beats and energy to your events">

<!-- Google Analytics (Optional) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=YOUR-GA-ID"></script>
```

---

## 📸 Image Optimization & Sizing

### CSS Image Constraints (Already Applied!)

All images are automatically constrained with CSS:
```css
img {
    max-width: 100%;      /* Never overflow container */
    height: auto;         /* Maintain aspect ratio */
    display: block;       /* Remove inline spacing */
}
```

Gallery and About images also use:
```css
object-fit: cover;        /* Fill container without distortion */
border-radius: 15px;      /* Rounded corners */
```

### Before Adding Images:

1. **Resize images to recommended sizes:**
   - **Gallery:** 1200x1200px (1:1 aspect ratio - square)
   - **About photo:** 800x1000px or 1000x1200px (portrait)
   - **Hero background:** 1920x1080px (optional)

2. **Compress images for web:**
   - Use https://tinypng.com (easiest)
   - Or https://squoosh.app (more control)
   - Target: Under 200KB per image
   - Format: JPEG (photos) or PNG (logos)

3. **Name files properly:**
   - Use descriptive names: `eshaan-dhol-wedding-2024.jpg`
   - Avoid: `IMG_1234.jpg` or `DSC_0001.jpg`
   - Use hyphens, not spaces: `garba-night-performance.jpg`

### Quick Image Resize Guide:

**Using Online Tools (Free):**
- https://www.iloveimg.com/resize-image
- https://www.birme.net (bulk resize)
- https://imageresizer.com

**Using Photo Apps:**
- **Mac:** Preview → Tools → Adjust Size
- **Windows:** Paint → Resize
- **Phone:** Use built-in photo editor

### Example Image Structure:

Place images in same folder as HTML:
```
dholi-eshaan-website/
├── index.html
├── styles.css
├── script.js
├── README.md
├── eshaan-profile.jpg          ← About section
├── gallery-1.jpg                ← Gallery
├── gallery-2.jpg
├── gallery-3.jpg
└── ... (more gallery images)
```

Then reference in HTML:
```html
<img src="eshaan-profile.jpg" alt="Eshaan Gautam">
<img src="gallery-1.jpg" alt="Wedding performance">
```

---

## 🛠️ Troubleshooting

### Contact Form Not Working?
- The form uses `mailto:` which requires an email client
- For better functionality, integrate with:
  - Google Forms
  - Formspree.io (free)
  - Netlify Forms (if using Netlify)

### Images Not Showing?
- Check file paths are correct
- Ensure images are in same folder as HTML
- Use forward slashes `/` not backslashes `\`

### Mobile Menu Not Working?
- Ensure `script.js` is loaded
- Check browser console for errors (F12)
- Clear browser cache and reload

### Styling Looks Wrong?
- Verify `styles.css` is in same folder
- Check for typos in file names
- Ensure link tag in HTML is correct

---

## 📞 Support & Resources

### Useful Links:
- Font Awesome Icons: https://fontawesome.com/icons
- Google Fonts: https://fonts.google.com
- Color Picker: https://coolors.co
- Image Compression: https://tinypng.com
- Responsive Testing: https://responsivedesignchecker.com

### Learn More:
- HTML Tutorial: https://www.w3schools.com/html/
- CSS Tutorial: https://www.w3schools.com/css/
- JavaScript Tutorial: https://www.w3schools.com/js/

---

## ✅ Launch Checklist

Before going live:

- [ ] All images replaced (no placeholders)
- [ ] Contact information updated
- [ ] All links tested
- [ ] Social media links verified
- [ ] Contact form tested
- [ ] Mobile responsiveness checked
- [ ] All testimonials displaying correctly
- [ ] Loading speed optimized
- [ ] Browser compatibility tested
- [ ] Custom domain connected (if applicable)
- [ ] HTTPS enabled
- [ ] Analytics installed (optional)

---

## 🎉 Next Steps

1. Choose hosting platform (GitHub Pages, Netlify, or Vercel recommended)
2. Upload all files
3. Add your photos from Instagram
4. Test everything thoroughly
5. Connect custom domain
6. Share with clients!

---

## 💡 Pro Tips

1. **Update regularly:** Add new photos and testimonials monthly
2. **Monitor analytics:** See which pages visitors view most
3. **Collect emails:** Consider adding newsletter signup
4. **Share on social:** Link to website in Instagram bio
5. **SEO:** Add location keywords in content for local search

---

**Created for Eshaan Gautam - Dholi Eshaan**
Version 1.0 - January 2025

For questions or issues, refer to the troubleshooting section or contact web developer.

---

## 🌟 Website Features Summary

✨ **Included Features:**
- Responsive design (works on all devices)
- Smooth scrolling navigation
- Mobile hamburger menu
- Animated scroll reveals
- Interactive hover effects
- Contact form with email integration
- Social media integration
- 7 featured testimonials with Facebook links
- Gallery section ready for photos
- Professional color scheme
- Modern typography
- Scroll-to-top button
- Form validation
- Performance optimized

**Ready to make your events unforgettable! 🥁**
# dholieshaan
# dholieshaan
# dholieshaan
