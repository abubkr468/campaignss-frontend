import { Campaign } from '../api/campaigns';

export interface AggregatedMetrics {
  spend: number;
  impressions: number;
  cpm: number;
  clicks: number;
  cpc: number;
  ctr: number;
  purchases: number;
  cpa: number;
  cvr: number;
  revenue: number;
  roas: number;
  aov: number;
  source: string;
}

export function aggregateCampaigns(campaigns: Campaign[]): AggregatedMetrics | null {
  if (!campaigns || campaigns.length === 0) {
    return null;
  }

  const totals = campaigns.reduce(
    (acc, campaign) => {
      acc.spend += campaign.spend || 0;
      acc.impressions += campaign.impressions || 0;
      acc.clicks += campaign.clicks || 0;
      acc.purchases += campaign.purchases || 0;
      acc.revenue += campaign.revenue || 0;
      acc.conversions += campaign.conversions || 0;
      return acc;
    },
    {
      spend: 0,
      impressions: 0,
      clicks: 0,
      purchases: 0,
      revenue: 0,
      conversions: 0,
    }
  );

  const source = campaigns[0]?.source || 'unknown';

  const cpm = totals.impressions > 0 ? (totals.spend / totals.impressions) * 1000 : 0;
  const cpc = totals.clicks > 0 ? totals.spend / totals.clicks : 0;
  const ctr = totals.impressions > 0 ? (totals.clicks / totals.impressions) * 100 : 0;
  const cpa = totals.purchases > 0 ? totals.spend / totals.purchases : 0;
  const cvr = totals.clicks > 0 ? (totals.purchases / totals.clicks) * 100 : 0;
  const roas = totals.spend > 0 ? totals.revenue / totals.spend : 0;
  const aov = totals.purchases > 0 ? totals.revenue / totals.purchases : 0;

  return {
    spend: Number(totals.spend.toFixed(2)),
    impressions: totals.impressions,
    cpm: Number(cpm.toFixed(2)),
    clicks: totals.clicks,
    cpc: Number(cpc.toFixed(2)),
    ctr: Number(ctr.toFixed(2)),
    purchases: Number(totals.purchases.toFixed(2)),
    cpa: Number(cpa.toFixed(2)),
    cvr: Number(cvr.toFixed(2)),
    revenue: Number(totals.revenue.toFixed(2)),
    roas: Number(roas.toFixed(2)),
    aov: Number(aov.toFixed(2)),
    source,
  };
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(value);
}

export function formatPercentage(value: number, decimals: number = 2): string {
  return `${value.toFixed(decimals)}%`;
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat('en-US').format(value);
}

