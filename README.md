# ThermoGuard Solutions - Cloudflare Deployment

Professional insulation services website built with Cloudflare Workers and D1 Database.

## Project Information

- **Pages Project**: thermoguard-solutions
- **Worker Name**: thermoguard-leads-worker
- **D1 Database**: thermoguard-leads-db

> **Note**: Account ID and Database ID are configured in `wrangler.jsonc` (not committed to repo for security)

## Project Structure

```
thermoguard-solutions/
├── public/
│   ├── index.html          # Main landing page with SEO optimization
│   ├── styles.css          # Responsive styling
│   ├── script.js           # Form handling and interactions
│   └── images/             # Project images (add your images here)
│       ├── residential-1.jpg
│       ├── residential-2.jpg
│       ├── residential-3.jpg
│       ├── shop-1.jpg
│       ├── shop-2.jpg
│       ├── tool-trailer.jpg
│       └── hunting-trailer.jpg
├── src/
│   └── index.js            # Cloudflare Worker API code
├── wrangler.jsonc          # Cloudflare configuration
├── package.json            # Node.js dependencies
└── README.md               # This file
```

## Setup Complete

### What's Been Done:

1. ✅ D1 Database created and schema initialized
2. ✅ Project structure set up
3. ✅ Worker code implemented with API endpoints
4. ✅ HTML landing page with full SEO optimization
5. ✅ Responsive CSS styling
6. ✅ JavaScript form handling
7. ✅ Configuration files created

## Next Steps

### 1. Add Images

Place your actual project images in the `public/images/` directory:
- residential-1.jpg
- residential-2.jpg
- residential-3.jpg
- shop-1.jpg
- shop-2.jpg
- tool-trailer.jpg
- hunting-trailer.jpg

**Important**: Optimize images before uploading (compress to <200KB each for better performance).

### 2. Local Development

```bash
# Install dependencies (if needed)
npm install

# Start local development server
npx wrangler dev
```

This will start the local server at http://localhost:8787

### 3. Test Locally

- Visit http://localhost:8787 in your browser
- Test the contact form submission
- Verify database integration
- Check mobile responsiveness

### 4. Deploy to Production

```bash
# Deploy to Cloudflare
npx wrangler deploy
```

Or deploy as a Pages project:

```bash
npx wrangler pages deploy public --project-name=thermoguard-solutions
```

### 5. Post-Deployment

- [ ] Test form submission on production
- [ ] Verify D1 database receives leads
- [ ] Test mobile responsiveness
- [ ] Run Google PageSpeed Insights
- [ ] Submit sitemap to Google Search Console
- [ ] Set up Google Business Profile
- [ ] Add custom domain (optional)
- [ ] Set up Cloudflare Web Analytics (optional)

## API Endpoints

### Submit Lead
- **POST** `/api/submit-lead`
- Body: `{ name, email, phone, service_type, message }`

### View Leads (Admin)
- **GET** `/api/leads`
- Returns last 100 leads

## SEO Features

- Local business schema markup (JSON-LD)
- Meta tags optimized for "spray foam insulation Oklahoma"
- Service area keywords targeting Valliant OK, Hugo OK, Idabel OK, Paris TX, De Queen AR
- Mobile-responsive design
- Page speed optimized
- Google Maps integration
- Click-to-call phone links
- Structured data for reviews

## Target Keywords

- spray foam insulation Valliant OK
- insulation contractor southeast Oklahoma
- spray foam Hugo OK
- roof coating Oklahoma
- closed cell insulation Texas
- attic insulation Arkansas
- insulation near me Valliant
- spray foam contractor McCurtain County

## Contact Information

- **Phone**: 580-931-2430
- **Service Areas**: Valliant OK, Hugo OK, Idabel OK, Paris TX, De Queen AR
- **Business Hours**: Monday - Friday, 8:00 AM - 5:00 PM

## Technical Details

- **Platform**: Cloudflare Workers + Pages
- **Database**: Cloudflare D1 (SQLite)
- **CDN**: Cloudflare global network
- **Performance**: Edge-optimized for fast loading

## Support

For issues or questions, contact the developer or refer to:
- [Cloudflare Workers Documentation](https://developers.cloudflare.com/workers/)
- [Cloudflare D1 Documentation](https://developers.cloudflare.com/d1/)
