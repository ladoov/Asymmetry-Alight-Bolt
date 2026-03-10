# Asymmetry & Alight - Static Website

This is the static HTML/CSS/JavaScript version of the Asymmetry & Alight interior design website.

## File Structure

```
public/
├── index.html                    # Home page
├── contact.html                  # Contact page with form
├── privacy.html                  # Privacy Policy
├── terms.html                    # Terms of Service
├── refunds.html                  # Refund Policy
├── cookies.html                  # Cookie Policy
├── google-ads-compliance.html    # Google Ads Compliance
├── styles.css                    # Main stylesheet
├── script.js                     # Main JavaScript for interactions
└── contact-form.js               # Contact form with Supabase integration
```

## Features

- **Fully Responsive Design** - Works on all devices
- **SEO Optimized** - Complete meta tags and structured data
- **Google Ads Ready** - All compliance policies included
- **Working Contact Form** - Integrates with Supabase database
- **Modern Design** - Using custom color palette (#FFCC1D, #0B4619, #116530, #E8E8CC)

## Setup Instructions

1. All files are in the `public` folder
2. Open `index.html` in a web browser to view the site
3. For the contact form to work, you need to include the Supabase JavaScript library

## Contact Form Setup

Add this script tag before the `contact-form.js` script in `contact.html`:

```html
<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
```

## Deployment

To deploy this website:

1. Upload all files from the `public` folder to your web hosting
2. Ensure the Supabase credentials are correct
3. The site will be ready to use

## Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Google Ads Compliance

The website includes all necessary pages for Google Ads promotion:
- Privacy Policy
- Terms of Service
- Refund Policy
- Cookie Policy
- Google Ads Compliance page

All policies are comprehensive and meet advertising platform requirements.
