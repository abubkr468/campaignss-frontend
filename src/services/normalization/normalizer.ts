/**
 * Data Normalization Service
 * Normalizes data from different sources into a unified schema
 */

import { MetaAdsMetrics } from '../api/metaAds'
import { GoogleAdsMetrics } from '../api/googleAds'
import { ShopifyMetrics } from '../api/shopify'

export interface NormalizedMetrics {
  date: string
  impressions: number
  clicks: number
  spend: number
  revenue: number
  conversions: number
  source: 'meta' | 'google' | 'shopify'
}

export class DataNormalizer {
  normalizeMetaAds(data: MetaAdsMetrics[]): NormalizedMetrics[] {
    return data.map(item => ({
      date: item.date,
      impressions: item.impressions,
      clicks: item.clicks,
      spend: item.spend,
      revenue: item.revenue,
      conversions: item.conversions,
      source: 'meta' as const,
    }))
  }

  normalizeGoogleAds(data: GoogleAdsMetrics[]): NormalizedMetrics[] {
    return data.map(item => ({
      date: item.date,
      impressions: item.impressions,
      clicks: item.clicks,
      spend: item.cost,
      revenue: item.revenue,
      conversions: item.conversions,
      source: 'google' as const,
    }))
  }

  normalizeShopify(data: ShopifyMetrics[]): NormalizedMetrics[] {
    return data.map(item => ({
      date: item.date,
      impressions: 0,
      clicks: 0,
      spend: 0,
      revenue: item.revenue,
      conversions: item.orders,
      source: 'shopify' as const,
    }))
  }

  combineMetrics(
    meta: NormalizedMetrics[],
    google: NormalizedMetrics[],
    shopify: NormalizedMetrics[]
  ): NormalizedMetrics[] {
    // TODO: Implement date range alignment and timezone normalization
    return [...meta, ...google, ...shopify]
  }
}

