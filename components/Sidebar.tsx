'use client';

import { useState } from 'react';
import {
  Home, BarChart2, Users, Calendar, Lightbulb,
  FileText, Search, ChevronDown, ChevronRight, Settings
} from 'lucide-react';

const navItems = [
  { icon: Home, label: 'Home', href: '#' },
  {
    icon: BarChart2, label: 'Campaigns', href: '#', children: [
      { label: 'Create Campaign', href: '#' },
      { label: 'My Campaigns', href: '#', active: true },
    ]
  },
  { icon: FileText, label: 'Reports', href: '#' },
  { icon: Users, label: 'My Influencers', href: '#' },
  { icon: Calendar, label: 'Events', href: '#' },
];

const toolItems = [
  { icon: Lightbulb, label: 'Ideas & Scripts', href: '#' },
  { icon: FileText, label: 'Create Estimate', href: '#' },
  { icon: Search, label: 'Search & Analytics', href: '#' },
];

export default function Sidebar() {
  const [campaignsOpen, setCampaignsOpen] = useState(true);

  return (
    <aside className="fixed left-0 top-0 h-screen w-[220px] bg-white border-r border-gray-100 flex flex-col z-10 shadow-sm">
      <div className="flex items-center gap-2 px-5 py-4 border-b border-gray-100">
        <div className="flex items-center gap-1">
          <span className="text-red-500 font-bold text-xl">I</span>
          <span className="font-bold text-gray-800 text-lg">nfluenzer</span>
        </div>
        <span className="ml-auto text-xs bg-yellow-400 text-yellow-900 px-1.5 py-0.5 rounded font-semibold">PRO</span>
      </div>

      <div className="px-4 py-3">
        <div className="flex items-center gap-2 bg-gray-100 rounded-lg px-3 py-2">
          <Search size={14} className="text-gray-400" />
          <input
            type="text"
            placeholder="Search"
            className="bg-transparent text-sm text-gray-500 outline-none w-full placeholder-gray-400"
          />
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto px-3">
        {navItems.map((item) => (
          <div key={item.label}>
            <button
              onClick={() => item.label === 'Campaigns' && setCampaignsOpen(!campaignsOpen)}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-gray-600 hover:bg-gray-50 transition-colors"
            >
              <item.icon size={16} className="text-gray-500 flex-shrink-0" />
              <span className="flex-1 text-left">{item.label}</span>
              {item.children && (
                campaignsOpen
                  ? <ChevronDown size={14} className="text-gray-400" />
                  : <ChevronRight size={14} className="text-gray-400" />
              )}
            </button>
            {item.children && campaignsOpen && (
              <div className="ml-4 border-l-2 border-yellow-400 pl-3 mb-1">
                {item.children.map((child) => (
                  <a
                    key={child.label}
                    href={child.href}
                    className={`block px-3 py-2 rounded-lg text-xs transition-colors ${
                      child.active
                        ? 'bg-gray-100 text-gray-800 font-medium'
                        : 'text-gray-500 hover:bg-gray-50'
                    }`}
                  >
                    {child.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        ))}

        <div className="mt-2">
          <p className="px-3 py-1.5 text-xs font-bold text-gray-700 uppercase tracking-wide">Tools</p>
          {toolItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-gray-600 hover:bg-gray-50 transition-colors"
            >
              <item.icon size={16} className="text-gray-500 flex-shrink-0" />
              {item.label}
            </a>
          ))}
        </div>
      </nav>

      <div className="p-4 border-t border-gray-100">
        <div className="flex items-center gap-3 bg-gray-50 rounded-xl p-3">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-pink-400 to-orange-400 flex-shrink-0" />
          <div className="flex-1 min-w-0">
            <p className="text-xs font-medium text-gray-800 truncate">Personalize Manager</p>
            <p className="text-xs text-gray-400">Expiring in 12 days</p>
          </div>
          <Settings size={14} className="text-gray-400 flex-shrink-0" />
        </div>
      </div>
    </aside>
  );
}
