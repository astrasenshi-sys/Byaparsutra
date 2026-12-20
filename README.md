
<div align="center">
  <img
    width="1200"
    height="475"
    alt="BYAPARSUTRA Banner"
    src="https://byaparsutra.cv/assets/images/og-share-card.jpg"
  />

  # BYAPARSUTRA (व्यापारसूत्र)

  **व्यापार व्यवस्थापन प्रणाली**

  Smart Business Management & POS ERP for Nepal

  [Official Website](https://byaparsutra.cv) ·
  [Pricing](https://byaparsutra.cv/pricing) ·
  [Support](https://byaparsutra.cv/support)
</div>

---

# BYAPARSUTRA ERP

BYAPARSUTRA is a modern, self-hosted business management and ERP platform designed for electronics shops, retailers, wholesalers, distributors, and other businesses in Nepal.

It provides integrated billing, inventory, sales, purchases, customer management, accounting workflows, reporting, and AI-assisted business operations.

## Core Features

### Sales & POS
- Fast Point of Sale (POS).
- Barcode scanning and product lookup.
- Product search by name, SKU, or barcode.
- Cash, bank, QR, and credit payments.
- Invoice generation and PDF receipts.
- WhatsApp invoice sharing.
- Sales returns and refund management.

### Inventory Management
- Product and category management.
- Multiple warehouses and stock locations.
- Stock transfers and adjustments.
- FIFO and Weighted Average Costing (WAC).
- Stock movement history.
- Low-stock monitoring.
- Product import and export.

### Smart Product Intake
- Upload product photos from device storage.
- Capture photos using a camera.
- Multiple product images.
- Image editing, rotation, and cropping.
- Barcode recognition.
- AI-assisted product information extraction.
- Duplicate product detection.
- Stock entry with purchase and selling prices.

### Customer & Supplier Management
- Customer profiles and purchase history.
- Customer credit and outstanding balances.
- Supplier management.
- Purchase records.
- Customer and supplier ledger.

### Warranty & Serial Tracking
- Product warranty management.
- Warranty starting from the sale date.
- IMEI and serial number tracking.
- Warranty status and history.
- Option to record products without warranty.

### Returns & Accounting
- Sales returns.
- Credit and debit notes.
- Partial and full refunds.
- Refund payment history.
- Cash flow reporting.
- Returns and adjustments analytics.

### Reports & Analytics
- Sales reports.
- Purchase reports.
- Inventory reports.
- Profit and loss analysis.
- Returns and adjustments reports.
- CSV export and print support.

### AI Workspace
- AI-assisted business analysis.
- Product information assistance.
- AI provider and model configuration.
- Permission-controlled AI tools.
- Usage and cost monitoring.

### Security & Administration
- Role-based access control (RBAC).
- Super Admin, Shop Owner, and Staff roles.
- Shop-specific data isolation.
- Secure authentication and sessions.
- Audit logging.
- Backup and recovery support.

## Technology Stack

| Component | Technology |
|---|---|
| Frontend | React 19 |
| Language | TypeScript |
| Build Tool | Vite |
| Styling | Tailwind CSS v4 |
| Backend | Node.js + Express |
| Database | SQLite (`node:sqlite`) |
| Authentication | Secure session-based authentication |
| Testing | Project test suite |
| AI Integration | Configurable AI providers and models |

## Run Locally

### Prerequisites

- Node.js (compatible with the project's package configuration).
- npm.
- Git (optional).

### 1. Clone the Repository

```bash
git clone YOUR_REPOSITORY_URL
cd BYAPARSUTRA
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create or update the `.env` file in the project root.

Configure the environment variables required by your installation.

Example:

```env
NODE_ENV=development
PORT=3000

# Configure a strong, persistent secret.
# Never use this example value in production.
AI_ENCRYPTION_SECRET=replace_with_secure_secret

# Configure AI provider credentials only
# when using the corresponding AI provider.
```

**Important:**
- Never commit `.env` or `.env.local` files containing secrets.
- Do not expose API keys in frontend code.
- Keep encryption secrets secure and backed up.
- Use the actual environment variable names required by the project.

### 4. Start Development Server

```bash
npm run dev
```

Open the local development URL displayed in the terminal.

### 5. Run Tests

```bash
npm test
```

### 6. Build the Application

```bash
npm run build
```

## Desktop Usage

BYAPARSUTRA is designed to support local self-hosted business operations.

For Windows installations, use the project's provided startup script when available:

```text
start.bat
```

Use the corresponding stop and status scripts supplied with the installation.

## Database & Data Storage

BYAPARSUTRA uses SQLite for local business data storage.

- Shop-specific business records.
- Products and inventory.
- Sales and invoices.
- Customers and suppliers.
- Refunds and accounting records.
- Warranty and serial information.
- Audit history.

**Database Safety:**

- Back up the database regularly.
- Keep backup encryption credentials secure.
- Test database restoration before relying on a backup.
- Never replace a production database with a development database.

## Localization

Designed for Nepal-focused business operations:

- Nepali Rupees (NPR / रु).
- Nepal phone number support.
- PAN and VAT configuration.
- Nepali and English interface.
- Nepal province and district support.
- Bikram Sambat date support.

Tax configuration must reflect the actual registration and applicable legal requirements of each business.

## Deployment Model

BYAPARSUTRA is designed primarily for self-hosted installations.

A business can run its ERP on its own desktop PC or mini-PC and access it through supported devices on the local network.

Internet connectivity may be used for optional services such as AI providers, updates, licensing, and remote support.

Production deployment requires a verified release, secure configuration, tested backups, and appropriate legal and operational readiness.

## Official Links

- Website: https://byaparsutra.cv
- Pricing: https://byaparsutra.cv/pricing
- Support: https://byaparsutra.cv/support
- ERP Application: https://app.byaparsutra.cv

## Security

If you discover a security issue, report it privately through the official support channel.

Do not publish credentials, API keys, customer records, database files, or private business information.

## License

Commercial software. Usage, redistribution, installation, and licensing are subject to the applicable BYAPARSUTRA commercial license and terms.

---

<div align="center">

**BYAPARSUTRA — व्यापारलाई बनाउनुहोस् स्मार्ट।**

Built for smarter business management.

https://byaparsutra.cv

</div>

