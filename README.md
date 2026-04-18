# Glass121 — B2B Glass Industry Platform

<p align="center">
  <strong>India's AI-Powered B2B Platform for the Glass Industry</strong>
</p>

<p align="center">
  Discover, compare, and source glass products with intelligent recommendations and instant quotes.
</p>

---

## 🔍 Overview

Glass121 is a performance-optimized B2B platform designed specifically for the Indian glass industry. It enables buyers to browse a curated catalog of 20+ glass products, get AI-powered recommendations, and generate detailed price quotations — all with zero dependencies for styling and icons for maximum stability.

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Framework** | Next.js 16 (App Router) |
| **Language** | TypeScript |
| **Styling** | Vanilla CSS (Hand-crafted Design System) |
| **Icons** | Inline SVG / Unicode Emoji |
| **AI** | OpenAI GPT-4o-mini (with rule-based fallback) |
| **Deployment** | Vercel |

---

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout (fonts, navbar, footer)
│   ├── page.tsx            # Landing page
│   ├── globals.css         # Custom Design system & styles
│   ├── catalog/page.tsx    # Product catalog page
│   ├── matcher/page.tsx    # AI Smart Matcher page
│   ├── quote/page.tsx      # Quote Generator page
│   └── api/match/route.ts  # Smart Matcher API endpoint
├── components/
│   ├── Navbar.tsx           # Navigation bar
│   ├── Hero.tsx             # Landing hero section
│   ├── ProductCard.tsx      # Glass product card
│   ├── ProductCatalog.tsx   # Catalog with filters
│   ├── SmartMatcher.tsx     # AI matcher interface
│   ├── QuoteGenerator.tsx   # Quote form + calculator
│   ├── VendorComparison.tsx # Vendor comparison grid
│   ├── DailyRatesTicker.tsx # Scrolling rates ticker
│   ├── AlliedProducts.tsx   # Allied products section
│   ├── ServicePartners.tsx  # Service partners listing
│   └── Footer.tsx           # Site footer
└── data/
    ├── products.ts          # 20 glass products
    ├── vendors.ts           # 3 mock vendors
    ├── dailyRates.ts        # 18 daily rate entries
    ├── alliedProducts.ts    # 6 allied products
    └── servicePartners.ts   # 4 service partners
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+ (recommended: 22.x)
- **npm** 9+

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/glass121.git
cd glass121

# Install dependencies
npm install

# Set up environment variables
# Edit .env.local and add your OpenAI API key (optional)
# OPENAI_API_KEY=your_openai_api_key_here
```

### Running Locally

```bash
# Development mode
npm run dev
```

---

## 📊 Product Data

The platform includes **20 mock glass products** across 6 types:

| Glass Type | Products |
|-----------|----------|
| Float | 3 products |
| Tempered | 4 products |
| Laminated | 3 products |
| Tinted | 3 products |
| Low-E | 3 products |
| Frosted | 4 products |

### Quote Pricing Logic

```
area_sqft = (width_mm × height_mm) / 92903.04
unit_price = base_price × thickness_factor × process_multiplier
total = unit_price × area_sqft × quantity + 18% GST
```

---

## 🎨 Design System

The app uses a custom-built **vanilla CSS design system** with:

- **Glassmorphism Aesthetics** — Backdrop-blur + translucent backgrounds
- **Performance Optimized** — Zero dependencies for styling and icons for a crash-free experience
- **Pure CSS Animations** — Lightweight transitions for high engagement
- **Responsive Layout** — Mobile-first design for the Indian industry

---

## 📄 License

MIT License

---

<p align="center">
  Built for the Indian Glass Industry 🇮🇳
</p>
