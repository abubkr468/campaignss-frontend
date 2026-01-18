import { useGoogleCampaignsAggregated, useMetaCampaignsAggregated, useShopifyCampaignsAggregated } from '@/hooks/queries';
import { formatCurrency, formatPercentage, formatNumber } from '@/lib/utils/aggregate';

interface CampaignMetricsTableProps {
  startDate: string;
  endDate: string;
}

export function CampaignMetricsTable({ startDate, endDate }: CampaignMetricsTableProps) {
  const { data: googleData, isLoading: googleLoading, error: googleError } = useGoogleCampaignsAggregated({
    startDate,
    endDate,
  });

  const { data: metaData, isLoading: metaLoading, error: metaError } = useMetaCampaignsAggregated({
    startDate,
    endDate,
  });

  const { data: shopifyData, isLoading: shopifyLoading, error: shopifyError } = useShopifyCampaignsAggregated({
    startDate,
    endDate,
    type: 'products',
  });

  if (googleLoading || metaLoading || shopifyLoading) {
    return <div className="p-4">Loading campaign metrics...</div>;
  }

  if (googleError || metaError || shopifyError) {
    return (
      <div className="p-4 text-red-500">
        Error loading metrics: {googleError?.message || metaError?.message || shopifyError?.message}
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full border-collapse border border-gray-300">
        <thead>
          <tr className="bg-blue-600 text-white">
            <th className="border border-gray-300 px-4 py-2 text-left font-bold">Platform</th>
            <th className="border border-gray-300 px-4 py-2 text-right font-bold">Spend</th>
            <th className="border border-gray-300 px-4 py-2 text-right font-bold">Impressions</th>
            <th className="border border-gray-300 px-4 py-2 text-right font-bold">CPM</th>
            <th className="border border-gray-300 px-4 py-2 text-right font-bold">Clicks</th>
            <th className="border border-gray-300 px-4 py-2 text-right font-bold">CPC</th>
            <th className="border border-gray-300 px-4 py-2 text-right font-bold">CTR</th>
            <th className="border border-gray-300 px-4 py-2 text-right font-bold">Purchases</th>
            <th className="border border-gray-300 px-4 py-2 text-right font-bold">CPA</th>
            <th className="border border-gray-300 px-4 py-2 text-right font-bold">CVR</th>
            <th className="border border-gray-300 px-4 py-2 text-right font-bold">Revenue</th>
            <th className="border border-gray-300 px-4 py-2 text-right font-bold">ROAS</th>
            <th className="border border-gray-300 px-4 py-2 text-right font-bold">AOV</th>
          </tr>
        </thead>
        <tbody>
          {metaData && (
            <tr>
              <td className="border border-gray-300 px-4 py-2 font-semibold">Meta</td>
              <td className="border border-gray-300 px-4 py-2 text-right">{formatCurrency(metaData.spend)}</td>
              <td className="border border-gray-300 px-4 py-2 text-right">{formatNumber(metaData.impressions)}</td>
              <td className="border border-gray-300 px-4 py-2 text-right">{formatCurrency(metaData.cpm)}</td>
              <td className="border border-gray-300 px-4 py-2 text-right">{formatNumber(metaData.clicks)}</td>
              <td className="border border-gray-300 px-4 py-2 text-right">{formatCurrency(metaData.cpc)}</td>
              <td className="border border-gray-300 px-4 py-2 text-right">{formatPercentage(metaData.ctr)}</td>
              <td className="border border-gray-300 px-4 py-2 text-right">{formatNumber(metaData.purchases)}</td>
              <td className="border border-gray-300 px-4 py-2 text-right">{formatCurrency(metaData.cpa)}</td>
              <td className="border border-gray-300 px-4 py-2 text-right">{formatPercentage(metaData.cvr)}</td>
              <td className="border border-gray-300 px-4 py-2 text-right">{formatCurrency(metaData.revenue)}</td>
              <td className="border border-gray-300 px-4 py-2 text-right">{metaData.roas.toFixed(2)}</td>
              <td className="border border-gray-300 px-4 py-2 text-right">{formatCurrency(metaData.aov)}</td>
            </tr>
          )}
          {googleData && (
            <tr>
              <td className="border border-gray-300 px-4 py-2 font-semibold">Google</td>
              <td className="border border-gray-300 px-4 py-2 text-right">{formatCurrency(googleData.spend)}</td>
              <td className="border border-gray-300 px-4 py-2 text-right">{formatNumber(googleData.impressions)}</td>
              <td className="border border-gray-300 px-4 py-2 text-right">{formatCurrency(googleData.cpm)}</td>
              <td className="border border-gray-300 px-4 py-2 text-right">{formatNumber(googleData.clicks)}</td>
              <td className="border border-gray-300 px-4 py-2 text-right">{formatCurrency(googleData.cpc)}</td>
              <td className="border border-gray-300 px-4 py-2 text-right">{formatPercentage(googleData.ctr)}</td>
              <td className="border border-gray-300 px-4 py-2 text-right">{formatNumber(googleData.purchases)}</td>
              <td className="border border-gray-300 px-4 py-2 text-right">{formatCurrency(googleData.cpa)}</td>
              <td className="border border-gray-300 px-4 py-2 text-right">{formatPercentage(googleData.cvr)}</td>
              <td className="border border-gray-300 px-4 py-2 text-right">{formatCurrency(googleData.revenue)}</td>
              <td className="border border-gray-300 px-4 py-2 text-right">{googleData.roas.toFixed(2)}</td>
              <td className="border border-gray-300 px-4 py-2 text-right">{formatCurrency(googleData.aov)}</td>
            </tr>
          )}
          {shopifyData && (
            <tr>
              <td className="border border-gray-300 px-4 py-2 font-semibold">Shopify</td>
              <td className="border border-gray-300 px-4 py-2 text-right">{formatCurrency(shopifyData.spend)}</td>
              <td className="border border-gray-300 px-4 py-2 text-right">{formatNumber(shopifyData.impressions)}</td>
              <td className="border border-gray-300 px-4 py-2 text-right">{formatCurrency(shopifyData.cpm)}</td>
              <td className="border border-gray-300 px-4 py-2 text-right">{formatNumber(shopifyData.clicks)}</td>
              <td className="border border-gray-300 px-4 py-2 text-right">{formatCurrency(shopifyData.cpc)}</td>
              <td className="border border-gray-300 px-4 py-2 text-right">{formatPercentage(shopifyData.ctr)}</td>
              <td className="border border-gray-300 px-4 py-2 text-right">{formatNumber(shopifyData.purchases)}</td>
              <td className="border border-gray-300 px-4 py-2 text-right">{formatCurrency(shopifyData.cpa)}</td>
              <td className="border border-gray-300 px-4 py-2 text-right">{formatPercentage(shopifyData.cvr)}</td>
              <td className="border border-gray-300 px-4 py-2 text-right">{formatCurrency(shopifyData.revenue)}</td>
              <td className="border border-gray-300 px-4 py-2 text-right">{shopifyData.roas.toFixed(2)}</td>
              <td className="border border-gray-300 px-4 py-2 text-right">{formatCurrency(shopifyData.aov)}</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

