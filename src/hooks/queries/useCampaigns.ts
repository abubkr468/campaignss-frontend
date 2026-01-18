
import { useQuery, UseQueryOptions } from '@tanstack/react-query';
import {
  fetchGoogleCampaigns,
  fetchMetaCampaigns,
  fetchShopifyCampaigns,
  Campaign,
  CampaignQueryParams,
} from '../../lib/api/campaigns';
import { aggregateCampaigns, AggregatedMetrics } from '../../lib/utils/aggregate';


export const campaignKeys = {
  all: ['campaigns'] as const,
  google: (params: CampaignQueryParams) => [...campaignKeys.all, 'google', params] as const,
  meta: (params: CampaignQueryParams) => [...campaignKeys.all, 'meta', params] as const,
  shopify: (params: CampaignQueryParams) => [...campaignKeys.all, 'shopify', params] as const,
};


export function useGoogleCampaigns(
  params: CampaignQueryParams,
  options?: Omit<UseQueryOptions<Campaign[], Error>, 'queryKey' | 'queryFn'>
) {
  return useQuery<Campaign[], Error>({
    queryKey: campaignKeys.google(params),
    queryFn: () => fetchGoogleCampaigns(params),
    enabled: !!params.startDate && !!params.endDate,
    staleTime: 5 * 60 * 1000, // 5 minutes
    ...options,
  });
}


export function useMetaCampaigns(
  params: CampaignQueryParams,
  options?: Omit<UseQueryOptions<Campaign[], Error>, 'queryKey' | 'queryFn'>
) {
  return useQuery<Campaign[], Error>({
    queryKey: campaignKeys.meta(params),
    queryFn: () => fetchMetaCampaigns(params),
    enabled: !!params.startDate && !!params.endDate,
    staleTime: 5 * 60 * 1000, // 5 minutes
    ...options,
  });
}


export function useShopifyCampaigns(
  params: CampaignQueryParams,
  options?: Omit<UseQueryOptions<Campaign[], Error>, 'queryKey' | 'queryFn'>
) {
  return useQuery<Campaign[], Error>({
    queryKey: campaignKeys.shopify(params),
    queryFn: () => fetchShopifyCampaigns(params),
    enabled: !!params.startDate && !!params.endDate,
    staleTime: 5 * 60 * 1000, // 5 minutes
    ...options,
  });
}


export function useAllCampaigns(
  params: CampaignQueryParams,
  options?: Omit<UseQueryOptions<Campaign[], Error>, 'queryKey' | 'queryFn'>
) {
  return useQuery<Campaign[], Error>({
    queryKey: [...campaignKeys.all, 'all', params],
    queryFn: async () => {
      const [google, meta, shopify] = await Promise.all([
        fetchGoogleCampaigns(params),
        fetchMetaCampaigns(params),
        fetchShopifyCampaigns(params),
      ]);
      return [...google, ...meta, ...shopify];
    },
    enabled: !!params.startDate && !!params.endDate,
    staleTime: 5 * 60 * 1000, // 5 minutes
    ...options,
  });
}

export function useGoogleCampaignsAggregated(
  params: CampaignQueryParams,
  options?: Omit<UseQueryOptions<AggregatedMetrics | null, Error>, 'queryKey' | 'queryFn'>
) {
  return useQuery<AggregatedMetrics | null, Error>({
    queryKey: [...campaignKeys.google(params), 'aggregated'],
    queryFn: async () => {
      const campaigns = await fetchGoogleCampaigns(params);
      return aggregateCampaigns(campaigns);
    },
    enabled: !!params.startDate && !!params.endDate,
    staleTime: 5 * 60 * 1000,
    ...options,
  });
}

export function useMetaCampaignsAggregated(
  params: CampaignQueryParams,
  options?: Omit<UseQueryOptions<AggregatedMetrics | null, Error>, 'queryKey' | 'queryFn'>
) {
  return useQuery<AggregatedMetrics | null, Error>({
    queryKey: [...campaignKeys.meta(params), 'aggregated'],
    queryFn: async () => {
      const campaigns = await fetchMetaCampaigns(params);
      return aggregateCampaigns(campaigns);
    },
    enabled: !!params.startDate && !!params.endDate,
    staleTime: 5 * 60 * 1000,
    ...options,
  });
}

export function useShopifyCampaignsAggregated(
  params: CampaignQueryParams,
  options?: Omit<UseQueryOptions<AggregatedMetrics | null, Error>, 'queryKey' | 'queryFn'>
) {
  return useQuery<AggregatedMetrics | null, Error>({
    queryKey: [...campaignKeys.shopify(params), 'aggregated'],
    queryFn: async () => {
      const campaigns = await fetchShopifyCampaigns(params);
      return aggregateCampaigns(campaigns);
    },
    enabled: !!params.startDate && !!params.endDate,
    staleTime: 5 * 60 * 1000,
    ...options,
  });
}

export function useAllCampaignsAggregated(
  params: CampaignQueryParams,
  options?: Omit<UseQueryOptions<{ google: AggregatedMetrics | null; meta: AggregatedMetrics | null; shopify: AggregatedMetrics | null }, Error>, 'queryKey' | 'queryFn'>
) {
  return useQuery<{ google: AggregatedMetrics | null; meta: AggregatedMetrics | null; shopify: AggregatedMetrics | null }, Error>({
    queryKey: [...campaignKeys.all, 'all', 'aggregated', params],
    queryFn: async () => {
      const [google, meta, shopify] = await Promise.all([
        fetchGoogleCampaigns(params),
        fetchMetaCampaigns(params),
        fetchShopifyCampaigns(params),
      ]);
      return {
        google: aggregateCampaigns(google),
        meta: aggregateCampaigns(meta),
        shopify: aggregateCampaigns(shopify),
      };
    },
    enabled: !!params.startDate && !!params.endDate,
    staleTime: 5 * 60 * 1000,
    ...options,
  });
}

