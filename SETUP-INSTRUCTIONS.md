# ThermoGuard Solutions - Setup Instructions

## Initial Setup

### 1. Clone this repository
```bash
git clone <your-repo-url>
cd ThermoGuard
```

### 2. Install dependencies
```bash
npm install
```

### 3. Create your Cloudflare D1 Database
```bash
npx wrangler d1 create thermoguard-leads-db
```

Save the database ID from the output.

### 4. Initialize database schema
```bash
npx wrangler d1 execute thermoguard-leads-db --remote --command "CREATE TABLE IF NOT EXISTS leads (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT,
  phone TEXT NOT NULL,
  service_type TEXT,
  message TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
)"
```

### 5. Configure wrangler.jsonc

Copy the example configuration:
```bash
cp wrangler.jsonc.example wrangler.jsonc
```

Edit `wrangler.jsonc` and replace:
- `YOUR_CLOUDFLARE_ACCOUNT_ID` - Get from Cloudflare Dashboard (top right)
- `YOUR_D1_DATABASE_ID` - From step 3 output

**Example:**
```json
{
  "account_id": "abc123def456...",
  "d1_databases": [
    {
      "database_id": "xyz789-1234-5678-..."
    }
  ]
}
```

### 6. Deploy to Cloudflare
```bash
npx wrangler deploy
```

## Security Notes

⚠️ **IMPORTANT**: Never commit `wrangler.jsonc` to a public repository. It contains:
- Your Cloudflare account ID
- Your D1 database ID

These files are already in `.gitignore` to prevent accidental commits.

## Project Structure

```
thermoguard-solutions/
├── public/              # Static assets (HTML, CSS, JS, images)
├── src/                 # Cloudflare Worker code
├── wrangler.jsonc       # Your config (DO NOT COMMIT)
├── wrangler.jsonc.example  # Template (safe to commit)
└── package.json         # Dependencies
```

## Development

### Local development
```bash
npx wrangler dev
```

### View leads in database
```bash
# Windows
check-leads.bat

# Mac/Linux
./check-leads.sh
```

## Deployment

```bash
npx wrangler deploy
```

Your site will be available at:
`https://thermoguard-leads-worker.YOUR-SUBDOMAIN.workers.dev`

## Support

See the main README.md for full documentation and support resources.
