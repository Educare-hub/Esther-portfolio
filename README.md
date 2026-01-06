# Esther Maloba Mikhali - Customer Service Portfolio

A premium, professional portfolio website showcasing customer service expertise with a stunning glass morphism design.

## 🚀 Quick Start

### Installation

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run Locally**
   ```bash
   npm start
   ```
   The portfolio will open at `http://localhost:3000`

3. **Build for Production**
   ```bash
   npm run build
   ```
   Creates optimized production files in the `build/` folder

## 📧 Contact Form Setup (IMPORTANT)

The portfolio includes a functional contact form using Formspree. Follow these steps to activate it:

### Step 1: Create Formspree Account
1. Go to [https://formspree.io](https://formspree.io)
2. Sign up for a free account
3. Click "New Form" button
4. Name your form (e.g., "Portfolio Contact")
5. Copy your form ID (looks like: `xpznkjbl`)

### Step 2: Update Form ID
1. Open `src/App.jsx`
2. Find line 26: `const response = await fetch('https://formspree.io/f/FORMSPREE_ID', {`
3. Replace `FORMSPREE_ID` with your actual form ID
4. Example: `'https://formspree.io/f/xpznkjbl'`
5. Save the file

### Step 3: Test the Form
1. Run `npm start` if not already running
2. Navigate to the contact section
3. Fill out and submit the test form
4. Check your email for the submission
5. Verify the form in your Formspree dashboard

**Note:** The first submission requires email verification. After that, all submissions work automatically.

## 🌐 Deploy to Vercel (5 Minutes)

### Method 1: Vercel CLI (Recommended)

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   ```
   Follow the prompts to authenticate

3. **Deploy**
   ```bash
   vercel
   ```
   - Press Enter to accept default settings
   - Your portfolio will be deployed instantly
   - You'll receive a live URL (e.g., `https://your-portfolio.vercel.app`)

4. **Deploy to Production**
   ```bash
   vercel --prod
   ```

### Method 2: Vercel Dashboard (No CLI Required)

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio commit"
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```

2. **Import to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Click "Deploy"
   - Done! Your site is live in seconds

### Method 3: Manual Upload

1. **Build the Project**
   ```bash
   npm run build
   ```

2. **Deploy Build Folder**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Select "Upload"
   - Drag and drop your `build` folder
   - Click "Deploy"

## 📝 Customization Guide

### Update Personal Information

All personal information is in `src/App.jsx`. Search for these to update:

**Contact Details:**
- Line 12: WhatsApp link (`https://wa.me/254758232499`)
- Line 52: WhatsApp button link
- Line 227: WhatsApp contact card
- Line 234: Email address (`malobae484@gmail.com`)
- Line 241: Phone number (`+254 758 232 499`)

**Professional Info:**
- Line 46: Name in hero section
- Line 49: Professional headline
- Line 52: Description text
- Line 96: About section content

### Update Styling/Colors

All styles are in `src/App.css`. Key color variables are at the top:

```css
:root {
  --primary-bg-start: #0f2027;    /* Background gradient start */
  --primary-bg-mid: #203a43;      /* Background gradient middle */
  --primary-bg-end: #2c5364;      /* Background gradient end */
  --accent-primary: #4facfe;       /* Primary accent color */
  --accent-secondary: #00f2fe;     /* Secondary accent color */
}
```

### Update SEO Information

Edit `public/index.html` (lines 9-30):
- Update page title
- Update meta description
- Update keywords
- Update Open Graph image URLs
- Update canonical URL

## 📁 File Structure

```
portfolio/
├── public/
│   └── index.html          # HTML template with SEO meta tags
├── src/
│   ├── App.jsx            # Main React component (all content)
│   ├── App.css            # All styles (glass morphism theme)
│   └── index.js           # React entry point
├── .gitignore             # Git ignore file
├── package.json           # Project dependencies
└── README.md             # This file
```

## ✨ Features

- **Glass Morphism Design**: Premium blue gradient background with glassmorphic cards
- **Fully Responsive**: Perfect display on mobile, tablet, and desktop
- **Working Contact Form**: Formspree integration for real email delivery
- **Direct WhatsApp**: One-click WhatsApp contact button
- **SEO Optimized**: Proper meta tags for search engines and social sharing
- **Fast Loading**: Optimized React build with minimal dependencies
- **Smooth Animations**: Professional hover effects and transitions
- **Professional Content**: Real information extracted from CV

## 🎨 Design Theme

**Professional Blue Glass Morphism**
- Dark gradient background (navy to teal)
- Semi-transparent cards with backdrop blur
- Corporate professional with modern touch
- Subtle animated accents
- Perfect for customer service professionals

## 🔧 Troubleshooting

### "npm install" fails
- Delete `node_modules` and `package-lock.json`
- Run `npm install` again
- Make sure you have Node.js 14+ installed

### Contact form not working
- Verify you replaced `FORMSPREE_ID` with your actual ID
- Check browser console for errors
- Ensure you verified your email in Formspree

### Build errors
- Clear cache: `npm cache clean --force`
- Delete `node_modules` and reinstall
- Check Node.js version: `node --version` (need 14+)

### Deployment issues
- Make sure `npm run build` works locally first
- Check Vercel build logs for specific errors
- Verify all files are committed to Git

## 📞 Support

If you need help:
1. Check this README carefully
2. Review Formspree documentation: [formspree.io/docs](https://formspree.io/docs)
3. Review Vercel documentation: [vercel.com/docs](https://vercel.com/docs)

## 📄 License

This portfolio is created for Esther Maloba Mikhali. All rights reserved.

---

**Built with React • Styled with Glass Morphism • Powered by Formspree • Deployed on Vercel**
