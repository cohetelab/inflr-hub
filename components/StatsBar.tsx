import { MousePointerClick, Briefcase, Users, TrendingUp } from 'lucide-react';

const stats = [
  {
    icon: MousePointerClick,
    label: 'Total Clicks',
    value: '3,455',
    change: '+15.03%',
    up: true,
    bg: 'bg-[#D6F0FF]',
    iconBg: 'bg-blue-200',
    iconColor: 'text-blue-600',
  },
  {
    icon: Briefcase,
    label: 'Total Brands',
    value: '12',
    change: '-0.03%',
    up: false,
    bg: 'bg-[#FFF0BC]',
    iconBg: 'bg-yellow-200',
    iconColor: 'text-yellow-700',
  },
  {
    icon: Users,
    label: 'New Users',
    value: '1,156',
    change: '+8.12%',
    up: true,
    bg: 'bg-[#E8F5E9]',
    iconBg: 'bg-green-200',
    iconColor: 'text-green-600',
  },
  {
    icon: TrendingUp,
    label: 'Total Reach',
    value: '48.2M',
    change: '+5.4%',
    up: true,
    bg: 'bg-[#F3E8FF]',
    iconBg: 'bg-purple-200',
    iconColor: 'text-purple-600',
  },
];

export default function StatsBar() {
  return (
    <div className="grid grid-cols-4 gap-4 mb-6">
      {stats.map((stat) => (
        <div key={stat.label} className={`${stat.bg} rounded-2xl p-5 border border-black/5`}>
          <div className="flex items-start justify-between mb-4">
            <div className={`w-10 h-10 rounded-xl ${stat.iconBg} flex items-center justify-center`}>
              <stat.icon size={18} className={stat.iconColor} />
            </div>
            <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${
              stat.up
                ? 'bg-green-100 text-green-700'
                : 'bg-red-100 text-red-500'
            }`}>
              {stat.up ? '↑' : '↓'} {stat.change}
            </span>
          </div>
          <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
          <p className="text-xs text-gray-500 mt-0.5">{stat.label}</p>
        </div>
      ))}
    </div>
  );
}
