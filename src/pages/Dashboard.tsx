import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { CampaignMetricsTable } from '@/components/CampaignMetricsTable'

function Dashboard() {
  const [startDate, setStartDate] = useState(() => {
    const date = new Date();
    date.setDate(1);
    return date.toISOString().split('T')[0];
  });

  const [endDate, setEndDate] = useState(() => {
    const date = new Date();
    return date.toISOString().split('T')[0];
  });

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Slide Metrics</h1>
          <p className="text-muted-foreground">
            Marketing Report Generator - Connect your data sources and generate automated reports
          </p>
        </div>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Date Range</CardTitle>
            <CardDescription>Select the date range for campaign metrics</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-row justify-center gap-4 mx-auto">
              <div>
                <label className="block text-sm font-medium mb-1">Start Date</label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="border rounded px-3 py-2"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">End Date</label>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="border rounded px-3 py-2"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Campaign Metrics</CardTitle>
            <CardDescription>Aggregated metrics from Meta and Google Ads</CardDescription>
          </CardHeader>
          <CardContent>
            <CampaignMetricsTable startDate={startDate} endDate={endDate} />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default Dashboard

