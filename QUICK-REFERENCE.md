# ThermoGuard Solutions - Quick Reference

## Essential Information

**Database ID**: `ef7b5862-c166-4eef-aa04-021acf02edbe`
**Account ID**: `ff3c5e2beaea9f85fee3200bfe28da16`
**Project Name**: `thermoguard-solutions`
**Phone**: 580-931-2430

## Quick Commands

### Deploy to Production
```bash
npx wrangler deploy
```

### View Recent Leads
```bash
npx wrangler d1 execute thermoguard-leads-db --remote --command "SELECT * FROM leads ORDER BY created_at DESC LIMIT 10"
```

Or simply run:
```bash
# Windows
check-leads.bat

# Mac/Linux
./check-leads.sh
```

### Test Form Submission
```bash
curl -X POST https://your-url.workers.dev/api/submit-lead \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","phone":"580-555-1234","email":"test@example.com","service_type":"spray-foam","message":"Test message"}'
```

### Count Total Leads
```bash
npx wrangler d1 execute thermoguard-leads-db --remote --command "SELECT COUNT(*) FROM leads"
```

### Export All Leads (CSV-like)
```bash
npx wrangler d1 execute thermoguard-leads-db --remote --command "SELECT * FROM leads" > leads-export.txt
```

### Delete a Specific Lead (if needed)
```bash
npx wrangler d1 execute thermoguard-leads-db --remote --command "DELETE FROM leads WHERE id = <lead_id>"
```

## Project Structure

```
public/
├── index.html      - Main landing page (13.5 KB)
├── styles.css      - Styling (10 KB)
├── script.js       - Form handling (5.6 KB)
└── images/         - Add your 7 project images here

src/
└── index.js        - Cloudflare Worker API (2.3 KB)

wrangler.jsonc      - Configuration
```

## SEO Keywords Implemented

- spray foam insulation Valliant OK
- insulation contractor southeast Oklahoma
- spray foam Hugo OK
- roof coating Oklahoma
- closed cell insulation Texas
- attic insulation Arkansas
- insulation near me Valliant
- spray foam contractor McCurtain County

## Service Areas

- Valliant, OK (primary)
- Hugo, OK
- Idabel, OK
- Paris, TX
- De Queen, AR
- McCurtain County, OK

## Features Included

- ✅ Local business JSON-LD schema
- ✅ Mobile-responsive design
- ✅ Contact form with D1 database storage
- ✅ Click-to-call phone links
- ✅ Google Maps integration
- ✅ Customer reviews section
- ✅ Photo gallery (7 images)
- ✅ Service grid (4 services)
- ✅ Bible verses (Colossians 3:23, Proverbs 16:3)
- ✅ Smooth scrolling navigation
- ✅ Form validation
- ✅ CORS enabled for API
- ✅ Performance optimized

## Image Requirements

Add these 7 images to `public/images/`:

1. residential-1.jpg (Residential spray foam)
2. residential-2.jpg (Home attic insulation)
3. residential-3.jpg (New construction)
4. shop-1.jpg (Commercial shop)
5. shop-2.jpg (Metal building)
6. tool-trailer.jpg (Tool trailer)
7. hunting-trailer.jpg (Hunting trailer)

**Optimize**: Compress to <200KB each

## URLs After Deployment

**Workers URL**: `https://thermoguard-leads-worker.<your-subdomain>.workers.dev`
**Pages URL**: `https://thermoguard-solutions.pages.dev`

## API Endpoints

- `POST /api/submit-lead` - Submit contact form
- `GET /api/leads` - View all leads

## Troubleshooting

**Form not submitting?**
- Check browser console (F12)
- Verify database binding in wrangler.jsonc
- Test with curl command above

**Images not showing?**
- Verify files are in `public/images/`
- Check file names match exactly
- Ensure files are <5MB

**Database issues?**
- Run: `npx wrangler d1 info thermoguard-leads-db`

## Next Steps

1. ✅ Database created and configured
2. ✅ All code files created
3. ⏳ Add images to `public/images/`
4. ⏳ Run `npx wrangler deploy`
5. ⏳ Test live site
6. ⏳ Set up Google Business Profile
7. ⏳ Submit to Google Search Console

## Support

- Cloudflare Dashboard: https://dash.cloudflare.com
- Workers Docs: https://developers.cloudflare.com/workers/
- D1 Database Docs: https://developers.cloudflare.com/d1/

---

**Ready to deploy!** Just add images and run `npx wrangler deploy`
