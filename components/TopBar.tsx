'use client';

import { Bell, ChevronDown } from 'lucide-react';

const quickAccess = ['Create Campaign', 'Search Influencers', 'View Campaign Report'];

export default function TopBar() {
  return (
    <header className="bg-white border-b border-gray-100 px-6 py-3 flex items-center gap-4">
      <div>
        <p className="text-xs text-gray-400 mb-1">Quick Access</p>
        <div className="flex items-center gap-2">
          {quickAccess.map((label) => (
            <button
              key={label}
              className="text-xs px-3 py-1.5 rounded-full border border-gray-200 text-gray-600 hover:border-gray-400 hover:bg-gray-50 transition-colors"
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <div className="ml-auto flex items-center gap-3">
        <button className="relative p-2 hover:bg-gray-50 rounded-lg">
          <Bell size={18} className="text-gray-500" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
        </button>
        <div className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 rounded-lg px-2 py-1.5">
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-pink-400 to-orange-400" />
          <span className="text-sm font-medium text-gray-700">Admin</span>
          <ChevronDown size={14} className="text-gray-400" />
        </div>
      </div>
    </header>
  );
}
