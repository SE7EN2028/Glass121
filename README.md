# Glass121 — B2B Glass Industry Platform

<p align="center">
  <strong>The Global AI-Powered B2B Platform for the Glass Industry</strong>
</p>

<p align="center">
  Discover, compare, and source glass products with intelligent recommendations and instant quotes.
</p>

---

## 🔍 Overview

Glass121 is a performance-optimized B2B platform for the global glass industry. It enables buyers to browse a curated catalog of 20+ glass products, get AI-powered recommendations, generate detailed price quotations, and compare verified vendors — all backed by a proper REST API.

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Framework** | Next.js 16 (App Router) |
| **Language** | TypeScript |
| **Styling** | Vanilla CSS (Hand-crafted Design System) |
| **Icons** | Inline SVG / Unicode |
| **AI** | OpenAI GPT-4o-mini (with rule-based fallback) |
| **Deployment** | Vercel |

---

## 📡 REST API

All endpoints return JSON and are available at `/api/*`.

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/products` | List all products with filters |
| `GET` | `/api/products/:id` | Get a single product by ID |
| `GET` | `/api/vendors` | List all verified vendors |
| `GET` | `/api/vendors/:id` | Get a single vendor by ID |
| `GET` | `/api/rates` | Get daily market rates |
| `POST` | `/api/quote` | Generate a price quote |
| `POST` | `/api/match` | AI-powered product matcher |
| `GET` | `/api/allied-products` | List allied products |
| `GET` | `/api/service-partners` | List service partners |

### Query Parameters

**GET `/api/products`**
- `type` — Glass type: `Float`, `Tempered`, `Laminated`, `Tinted`, `Low-E`, `Frosted`
- `thickness` — Thickness in mm: `3`, `4`, `5`, `6`, `8`, `10`, `12`
- `process` — `Standard`, `Tempered`, `Laminated`, `Tempered+Laminated`
- `application` — `Facade`, `Window`, `Shower Enclosure`, `Railing`, `Partition`, `Skylight`
- `availability` — `In Stock`, `Made to Order`, `Limited`
- `search` — Full-text search across name, description, type
- `sort` — `name` (default), `price-asc`, `price-desc`, `thickness`
- `page` — Page number (default: 1)
- `limit` — Results per page (default: 20)

**POST `/api/quote`** — Request Body:
```json
{
  "glassType": "Tempered",
  "thickness": 8,
  "process": "Tempered",
  "widthMm": 1200,
  "heightMm": 2400,
  "quantity": 5
}
```

**POST `/api/match`** — Request Body:
```json
{
  "query": "I need glass for a commercial building facade that can withstand high winds"
}
```

---

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── globals.css
│   ├── catalog/page.tsx
│   ├── matcher/page.tsx
│   ├── quote/page.tsx
│   └── api/
│       ├── products/route.ts          # GET — list & filter products
│       ├── products/[id]/route.ts     # GET — single product
│       ├── vendors/route.ts           # GET — all vendors
│       ├── vendors/[id]/route.ts      # GET — single vendor
│       ├── rates/route.ts             # GET — daily market rates
│       ├── quote/route.ts             # POST — generate quote
│       ├── match/route.ts             # POST — AI smart matcher
│       ├── allied-products/route.ts   # GET — allied products
│       └── service-partners/route.ts  # GET — service partners
├── components/
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── ProductCard.tsx
│   ├── ProductCatalog.tsx
│   ├── SmartMatcher.tsx
│   ├── QuoteGenerator.tsx
│   ├── VendorComparison.tsx
│   ├── DailyRatesTicker.tsx
│   ├── AlliedProducts.tsx
│   ├── ServicePartners.tsx
│   └── Footer.tsx
└── data/
    ├── products.ts
    ├── vendors.ts
    ├── dailyRates.ts
    ├── alliedProducts.ts
    └── servicePartners.ts
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+ (recommended: 22.x)
- **npm** 9+

### Installation

```bash
git clone https://github.com/your-username/glass121.git
cd glass121
npm install
```

### Environment Variables

Create a `.env.local` file:
```env
OPENAI_API_KEY=your_openai_api_key_here
```
> The AI Smart Matcher works without a key using a built-in rule-based fallback.

### Running Locally

```bash
npm run dev
```

---

## 🎨 Design System

Custom-built **vanilla CSS glassmorphism design system**:

- Zero external styling dependencies — no Tailwind, no CSS-in-JS
- Dark-mode only with a glass-blue color palette
- Pure CSS animations — lightweight and crash-free
- Fully responsive with fluid breakpoints

---

## 📄 License

MIT License

---

<p align="center">
  Serving the global glass industry 🌍
</p>
