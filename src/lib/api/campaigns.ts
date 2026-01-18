
import { apiClient } from './client';

export interface Campaign {
  id: string;
  name: string;
  status: string;
  source: string;
  date: string;
  spend: number;
  clicks: number;
  impressions: number;
  conversions: number;
  conversionValue: number;
  purchases: number;
  revenue: number;
  cpc: number;
  ctr: number;
  cpa: number;
  cvr: number;
  roas: number;
  cpm: number;
  aov: number;
  mer?: number;
  // Shopify-specific
  quantity?: number;
  orders?: number;
  unitsPerOrder?: number;
  netPoolSales?: number;
  poolPurchases?: number;
  poolMer?: number;
  costPerPoolPurchase?: number;
}

export interface CampaignQueryParams {
  startDate: string;
  endDate: string;
  type?: 'products' | 'orders'; // For Shopify
}


export async function fetchGoogleCampaigns(
  params: CampaignQueryParams
): Promise<Campaign[]> {
  const { startDate, endDate } = params;
  return apiClient.get<Campaign[]>(
    `/campaigns/google?startDate=${encodeURIComponent(startDate)}&endDate=${encodeURIComponent(endDate)}`
  );
}

export async function fetchMetaCampaigns(
  params: CampaignQueryParams
): Promise<Campaign[]> {
  const { startDate, endDate } = params;
  return apiClient.get<Campaign[]>(
    `/campaigns/meta?startDate=${encodeURIComponent(startDate)}&endDate=${encodeURIComponent(endDate)}`
  );
}


export async function fetchShopifyCampaigns(
  params: CampaignQueryParams
): Promise<Campaign[]> {
  const { startDate, endDate, type = 'products' } = params;
  return apiClient.get<Campaign[]>(
    `/campaigns/shopify?startDate=${encodeURIComponent(startDate)}&endDate=${encodeURIComponent(endDate)}&type=${type}`
  );
}

