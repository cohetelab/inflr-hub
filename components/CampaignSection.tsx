'use client';

import { TrendingUp, Package } from 'lucide-react';

const campaigns = [
  {
    id: 1,
    name: 'Park Avenue - May-June - Paid',
    status: 'Active',
    statusColor: 'green',
    applied: 297,
    approved: 123,
    shipment: { under: 174, pending: 13, delivered: 141 },
    goLive: { under: 13, awaiting: 2, live: 11 },
    progress: 68,
  },
  {
    id: 2,
    name: 'Nike Summer Campaign - Q2',
    status: 'Draft',
    statusColor: 'yellow',
    applied: 145,
    approved: 67,
    shipment: { under: 89, pending: 8, delivered: 67 },
    goLive: { under: 8, awaiting: 3, live: 5 },
    progress: 42,
  },
  {
    id: 3,
    name: 'Zara Fall Collection 2024',
    status: 'Completed',
    statusColor: 'blue',
    applied: 412,
    approved: 198,
    shipment: { under: 0, pending: 0, delivered: 196 },
    goLive: { under: 0, awaiting: 0, live: 198 },
    progress: 100,
  },
];

const statusColors: Record<string, string> = {
  green: 'bg-green-100 text-green-700',
  yellow: 'bg-yellow-100 text-yellow-700',
  blue: 'bg-blue-100 text-blue-700',
};

export default function CampaignSection() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-bold text-gray-800">Recent Campaigns</h3>
        <button className="text-xs text-gray-400 hover:text-gray-600">View All →</button>
      </div>

      <div className="space-y-3">
        {campaigns.map((campaign) => (
          <div key={campaign.id} className="bg-white rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow border border-gray-100">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h4 className="font-semibold text-sm text-gray-800">{campaign.name}</h4>
                <div className="flex items-center gap-3 mt-1">
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusColors[campaign.statusColor]}`}>
                    {campaign.status}
                  </span>
                  <span className="text-xs text-gray-400">{campaign.applied} Applied · {campaign.approved} Approved</span>
                </div>
              </div>
              <button className="text-xs px-3 py-1.5 rounded-lg bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors flex-shrink-0">
                Details
              </button>
            </div>

            <div className="mb-4">
              <div className="flex justify-between text-xs text-gray-400 mb-1">
                <span>Progress</span>
                <span>{campaign.progress}%</span>
              </div>
              <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-yellow-400 rounded-full transition-all"
                  style={{ width: `${campaign.progress}%` }}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-gray-50 rounded-xl p-3">
                <div className="flex items-center gap-1.5 mb-2">
                  <Package size={13} className="text-purple-500" />
                  <span className="text-xs font-semibold text-gray-700">Shipment</span>
                </div>
                <div className="grid grid-cols-3 gap-1 text-center">
                  <StatItem label="Under" value={campaign.shipment.under} color="purple" />
                  <StatItem label="Pending" value={campaign.shipment.pending} color="orange" />
                  <StatItem label="Delivered" value={campaign.shipment.delivered} color="green" />
                </div>
              </div>

              <div className="bg-gray-50 rounded-xl p-3">
                <div className="flex items-center gap-1.5 mb-2">
                  <TrendingUp size={13} className="text-blue-500" />
                  <span className="text-xs font-semibold text-gray-700">Go Live</span>
                </div>
                <div className="grid grid-cols-3 gap-1 text-center">
                  <StatItem label="Under" value={campaign.goLive.under} color="blue" />
                  <StatItem label="Awaiting" value={campaign.goLive.awaiting} color="orange" />
                  <StatItem label="Live" value={campaign.goLive.live} color="green" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function StatItem({ label, value, color }: { label: string; value: number; color: string }) {
  const colorMap: Record<string, string> = {
    purple: 'text-purple-600',
    orange: 'text-orange-500',
    green: 'text-green-600',
    blue: 'text-blue-600',
  };
  return (
    <div>
      <p className={`text-sm font-bold ${colorMap[color]}`}>{value}</p>
      <p className="text-xs text-gray-400 leading-tight">{label}</p>
    </div>
  );
}
