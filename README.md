# SlideMetrics - Marketing Report Generator

Automated marketing report generation tool that connects to Meta Ads, Google Ads, and Shopify APIs to generate comprehensive Google Slides reports with AI-generated insights.

## Project Structure

```
SlideMetrics/
├── src/
│   ├── components/
│   │   ├── ui/              # shadcn/ui components
│   │   └── ...              # Custom components
│   ├── services/
│   │   ├── api/             # API service integrations
│   │   │   ├── metaAds.ts
│   │   │   ├── googleAds.ts
│   │   │   └── shopify.ts
│   │   ├── normalization/   # Data normalization
│   │   │   └── normalizer.ts
│   │   ├── slides/          # Google Slides generation
│   │   │   └── generator.ts
│   │   └── ai/              # AI insights generation
│   │       └── insights.ts
│   ├── pages/               # React pages/routes
│   ├── lib/                 # Utility functions
│   ├── types/               # TypeScript types
│   └── utils/               # Helper utilities
├── public/                  # Static assets
└── ...config files
```

## Installation

1. Install dependencies:
```bash
npm install
```

2. Install shadcn/ui components (as needed):
```bash
npx shadcn-ui@latest add [component-name]
```

## Development

```bash
npm run dev
```

## Build

```bash
npm run build
```

## Client Requirements

To successfully implement this project, the following information and access is required from the client:

### 1. Meta Ads API Access

**Required:**
- Meta App ID
- Meta App Secret
- Access Token (or OAuth setup for token generation)
- Ad Account ID(s) to pull data from
- Required permissions: `ads_read`, `ads_management`

**How to obtain:**
- Create a Meta App at https://developers.facebook.com/
- Request Marketing API access
- Generate access tokens through the Graph API Explorer or OAuth flow

**Documentation:** https://developers.facebook.com/docs/marketing-apis

---

### 2. Google Ads API Access

**Required:**
- Google Cloud Project with Google Ads API enabled
- OAuth 2.0 Client ID and Client Secret
- Refresh Token (for server-side authentication)
- Developer Token (requires Google Ads API approval)
- Customer ID (Google Ads account ID)

**How to obtain:**
- Create a Google Cloud Project
- Enable Google Ads API
- Create OAuth 2.0 credentials
- Apply for Developer Token at https://ads.google.com/aw/apicenter
- Generate refresh token using OAuth flow

**Documentation:** https://developers.google.com/google-ads/api/docs/start

**Note:** Developer Token approval can take 1-3 business days.

---

### 3. Shopify API Access

**Required:**
- Shopify Store Domain (e.g., `yourstore.myshopify.com`)
- Admin API Access Token
- API Version (recommended: latest stable)

**How to obtain:**
- Go to Shopify Admin → Settings → Apps and sales channels
- Develop apps → Create an app
- Configure Admin API scopes: `read_orders`, `read_analytics`
- Install app and generate access token

**Documentation:** https://shopify.dev/docs/api/admin

---

### 4. Google Slides API Access

**Required:**
- Google Cloud Project with Google Slides API enabled
- OAuth 2.0 Client ID and Client Secret
- Refresh Token
- Template Google Slides Presentation ID (A7 template)

**How to obtain:**
- Use the same Google Cloud Project as Google Ads (or create new one)
- Enable Google Slides API
- Use OAuth 2.0 credentials (can reuse Google Ads credentials if same project)
- Generate refresh token
- Share the template Google Slides file with the service account or provide template ID

**Documentation:** https://developers.google.com/slides/api

---

### 5. AI/LLM API Access

**Required:**
- OpenAI API Key OR Anthropic API Key
- Preferred model (e.g., `gpt-4`, `gpt-3.5-turbo`, `claude-3-opus`)

**How to obtain:**
- OpenAI: https://platform.openai.com/api-keys
- Anthropic: https://console.anthropic.com/

**Note:** Ensure sufficient API credits/quota for generating insights.

---

### 6. Google Slides Template

**Required:**
- A7 Google Slides template file
- Template should include placeholders for:
  - Cover slide
  - Performance overview section
  - Shopify summary section
  - Meta Ads section
  - Google Ads section
  - Placeholders for metrics, charts, and insights

**Format:** Google Slides presentation with identifiable placeholders (e.g., `{{META_IMPRESSIONS}}`, `{{GOOGLE_CLICKS}}`)

---

### 7. Environment Configuration

**Required Environment Variables:**

```env
# Meta Ads
META_APP_ID=your_app_id
META_APP_SECRET=your_app_secret
META_ACCESS_TOKEN=your_access_token
META_AD_ACCOUNT_ID=your_ad_account_id

# Google Ads
GOOGLE_ADS_CLIENT_ID=your_client_id
GOOGLE_ADS_CLIENT_SECRET=your_client_secret
GOOGLE_ADS_REFRESH_TOKEN=your_refresh_token
GOOGLE_ADS_CUSTOMER_ID=your_customer_id
GOOGLE_ADS_DEVELOPER_TOKEN=your_developer_token

# Shopify
SHOPIFY_SHOP_DOMAIN=yourstore.myshopify.com
SHOPIFY_ACCESS_TOKEN=your_access_token
SHOPIFY_API_VERSION=2024-01

# Google Slides
GOOGLE_SLIDES_TEMPLATE_ID=your_template_id
GOOGLE_SLIDES_CLIENT_ID=your_client_id
GOOGLE_SLIDES_CLIENT_SECRET=your_client_secret
GOOGLE_SLIDES_REFRESH_TOKEN=your_refresh_token

# AI/LLM
OPENAI_API_KEY=your_openai_key
# OR
ANTHROPIC_API_KEY=your_anthropic_key
AI_MODEL=gpt-4
```

---

### 8. Additional Requirements

**Date Range & Timezone:**
- Preferred date range for reports (default: last 30 days)
- Timezone preference for data alignment (default: UTC)

**Metrics to Track:**
- Confirm which specific metrics are needed from each platform
- Meta Ads: Impressions, Clicks, Spend, Conversions, Revenue
- Google Ads: Impressions, Clicks, Cost, Conversions, Revenue
- Shopify: Orders, Revenue, Average Order Value

**Report Frequency:**
- How often reports will be generated
- Whether reports should be automated on a schedule

---

## Milestone Overview

### Milestone 1: Ads + Shopify Data Access & Normalization (5 days)
- Connect to all three APIs
- Pull real data
- Normalize into unified schema
- Align date ranges and timezones

### Milestone 2: Google Slides Report Generation (5 days)
- Duplicate template
- Populate with real data
- Generate shareable link

### Milestone 3: AI Insights & Final MVP (5 days)
- Generate AI insights
- Insert into slides
- Final polish and documentation

---

## Next Steps

1. **Gather all required credentials and access from client**
2. **Set up environment variables** (create `.env.example` and `.env` files)
3. **Begin Milestone 1 implementation** - API integrations
4. **Test each API connection** individually before proceeding
5. **Implement data normalization** and validation
6. **Move to Milestone 2** - Google Slides automation
7. **Implement AI insights** in Milestone 3
8. **Final testing and documentation**

---

## Support & Documentation

- Meta Ads API: https://developers.facebook.com/docs/marketing-apis
- Google Ads API: https://developers.google.com/google-ads/api/docs/start
- Shopify API: https://shopify.dev/docs/api/admin
- Google Slides API: https://developers.google.com/slides/api
- shadcn/ui: https://ui.shadcn.com/

