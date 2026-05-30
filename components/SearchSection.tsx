'use client';

import { useState } from 'react';
import { Search, ChevronDown, HelpCircle, BadgeCheck } from 'lucide-react';

const platforms = ['Instagram', 'YouTube', 'TikTok', 'Twitter', 'Facebook'];

const suggestedTags = [
  'Beauty', 'Automobile', 'Fitness Coach', 'Fashion', 'Food & Lifestyle',
  'Travel', 'Technology', 'Home & Decor',
];

const popularTags = [
  'Fashion Influencer', 'Automobile', '#Beauty', 'Fitness Coach', 'Tech Review',
];

const influencers = [
  { id: 1, name: 'buzzfeedtasty', handle: '@buzzfeedtasty', verified: true, avatar: 'https://i.pravatar.cc/150?img=1', followers: '2.4M', posts: '2.3k', engRate: '5.3%', avgViews: '284k', category: 'Food & Lifestyle' },
  { id: 2, name: 'fashionista_k', handle: '@fashionista_k', verified: true, avatar: 'https://i.pravatar.cc/150?img=2', followers: '1.8M', posts: '4.1k', engRate: '4.7%', avgViews: '195k', category: 'Fashion' },
  { id: 3, name: 'fitlife_coach', handle: '@fitlife_coach', verified: false, avatar: 'https://i.pravatar.cc/150?img=3', followers: '890k', posts: '1.2k', engRate: '7.2%', avgViews: '112k', category: 'Fitness' },
  { id: 4, name: 'auto_reviews', handle: '@auto_reviews', verified: true, avatar: 'https://i.pravatar.cc/150?img=4', followers: '3.1M', posts: '5.6k', engRate: '3.9%', avgViews: '410k', category: 'Automobile' },
  { id: 5, name: 'beauty_by_sara', handle: '@beauty_by_sara', verified: true, avatar: 'https://i.pravatar.cc/150?img=5', followers: '2.1M', posts: '3.4k', engRate: '6.1%', avgViews: '267k', category: 'Beauty' },
  { id: 6, name: 'travel_vibes', handle: '@travel_vibes', verified: false, avatar: 'https://i.pravatar.cc/150?img=6', followers: '560k', posts: '890', engRate: '8.4%', avgViews: '78k', category: 'Travel' },
  { id: 7, name: 'tech_insider', handle: '@tech_insider', verified: true, avatar: 'https://i.pravatar.cc/150?img=7', followers: '4.2M', posts: '2.1k', engRate: '2.8%', avgViews: '520k', category: 'Technology' },
  { id: 8, name: 'home_decor_pro', handle: '@home_decor_pro', verified: false, avatar: 'https://i.pravatar.cc/150?img=8', followers: '720k', posts: '1.8k', engRate: '5.9%', avgViews: '98k', category: 'Home & Decor' },
];

export default function SearchSection() {
  const [selectedPlatform, setSelectedPlatform] = useState('Instagram');
  const [query, setQuery] = useState('');
  const [showPlatforms, setShowPlatforms] = useState(false);

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl p-8 shadow-sm">
        <h2 className="text-2xl font-bold text-gray-800 mb-1">
          Search from the World&apos;s{' '}
          <span className="text-red-500">Largest Database</span> of Influencers
        </h2>
        <p className="text-sm text-gray-400 mb-5 flex items-center gap-1">
          See How it Works <HelpCircle size={14} />
        </p>

        <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden bg-white shadow-sm">
          <div className="relative">
            <button
              onClick={() => setShowPlatforms(!showPlatforms)}
              className="flex items-center gap-2 px-4 py-3.5 border-r border-gray-200 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors whitespace-nowrap"
            >
              <span>{selectedPlatform === 'Instagram' ? '📷' : selectedPlatform === 'YouTube' ? '▶️' : '📱'}</span>
              {selectedPlatform}
              <ChevronDown size={14} className="text-gray-400" />
            </button>
            {showPlatforms && (
              <div className="absolute top-full left-0 mt-1 bg-white border border-gray-200 rounded-xl shadow-lg z-20 min-w-[140px]">
                {platforms.map((p) => (
                  <button
                    key={p}
                    onClick={() => { setSelectedPlatform(p); setShowPlatforms(false); }}
                    className="w-full text-left px-4 py-2.5 text-sm text-gray-600 hover:bg-gray-50 first:rounded-t-xl last:rounded-b-xl"
                  >
                    {p}
                  </button>
                ))}
              </div>
            )}
          </div>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search anything here..."
            className="flex-1 px-4 py-3.5 text-sm text-gray-600 outline-none placeholder-gray-300"
          />
          <button className="px-5 py-3.5 bg-gray-900 text-white text-sm font-medium hover:bg-gray-800 transition-colors flex items-center gap-2">
            <Search size={14} /> Search
          </button>
        </div>

        <p className="text-xs text-gray-400 mt-2 ml-1">📞 Book a call from an expert</p>

        <div className="flex flex-wrap gap-2 mt-4">
          {suggestedTags.map((tag) => (
            <button
              key={tag}
              className="text-xs px-3 py-1.5 rounded-full border border-gray-200 text-gray-500 hover:border-gray-400 hover:bg-gray-50 transition-colors"
            >
              {tag}
            </button>
          ))}
        </div>

        <div className="mt-5">
          <p className="text-xs font-semibold text-gray-500 mb-2">🔥 Popular Searches</p>
          <div className="flex flex-wrap gap-2">
            {popularTags.map((tag) => (
              <button
                key={tag}
                className="text-xs px-3 py-1.5 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-bold text-gray-800">Top Influencers</h3>
          <button className="text-xs text-gray-400 hover:text-gray-600">View All →</button>
        </div>
        <div className="overflow-x-auto pb-2">
          <div className="flex gap-4" style={{ minWidth: 'max-content' }}>
            {influencers.map((inf) => (
              <InfluencerCard key={inf.id} {...inf} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function InfluencerCard({
  name, handle, verified, avatar, followers, posts, engRate, avgViews, category,
}: {
  name: string; handle: string; verified: boolean; avatar: string;
  followers: string; posts: string; engRate: string; avgViews: string; category: string;
}) {
  return (
    <div className="bg-white rounded-2xl p-4 w-[200px] flex-shrink-0 hover:shadow-md transition-shadow cursor-pointer border border-gray-100">
      <div className="flex flex-col items-center text-center mb-3">
        <div className="relative mb-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={avatar} alt={name} className="w-14 h-14 rounded-full object-cover" />
          {verified && (
            <span className="absolute -bottom-0.5 -right-0.5 w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center text-white text-xs">
              <BadgeCheck size={12} />
            </span>
          )}
        </div>
        <p className="text-sm font-semibold text-gray-800 truncate w-full">{name}</p>
        <p className="text-xs text-gray-400">{handle}</p>
        <span className="mt-1 text-xs px-2 py-0.5 bg-gray-100 text-gray-500 rounded-full">{category}</span>
      </div>
      <div className="grid grid-cols-2 gap-2 text-center">
        <StatCell label="Followers" value={followers} />
        <StatCell label="Posts" value={posts} />
        <StatCell label="Eng Rate" value={engRate} highlight />
        <StatCell label="Avg Views" value={avgViews} />
      </div>
      <button className="mt-3 w-full text-xs py-2 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors">
        Add to Campaign
      </button>
    </div>
  );
}

function StatCell({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div>
      <p className={`text-sm font-bold ${highlight ? 'text-green-600' : 'text-gray-800'}`}>{value}</p>
      <p className="text-xs text-gray-400">{label}</p>
    </div>
  );
}
