/**
 * Shared types and interfaces
 */

export interface DateRange {
  start: string // ISO date string
  end: string // ISO date string
}

export interface ApiConfig {
  metaAds?: {
    accessToken: string
    adAccountId: string
  }
  googleAds?: {
    clientId: string
    clientSecret: string
    refreshToken: string
    customerId: string
    developerToken: string
  }
  shopify?: {
    shopDomain: string
    accessToken: string
  }
  googleSlides?: {
    templateId: string
    clientId: string
    clientSecret: string
    refreshToken: string
  }
  ai?: {
    apiKey: string
    provider?: 'openai' | 'anthropic'
  }
}

export interface ReportGenerationOptions {
  dateRange: DateRange
  includeInsights: boolean
  timezone?: string
}

