import React from 'react';
import { Restaurant } from '../types';
import { Icons } from '../constants';

interface RestaurantCardProps {
  data: Restaurant;
}

const RestaurantCard: React.FC<RestaurantCardProps> = ({ data }) => {
  // Construct Naver Map Search URL.
  // If the restaurant name already contains "합정", we don't need to prepend it.
  // This helps avoid redundant queries like "합정 합정옥" which might look weird or confuse some search algos.
  const query = data.name.includes('합정') ? data.name : `합정 ${data.name}`;
  const mapSearchUrl = `https://map.naver.com/p/search/${encodeURIComponent(query)}`;

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 border border-gray-100">
      <div className="p-6">
        {/* Header: Name and Rating */}
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-xl font-bold text-gray-900 leading-tight group">
            <a 
              href={mapSearchUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="hover:text-orange-600 transition-colors flex items-center gap-1"
              title="네이버 지도에서 검색하기"
            >
              {data.name}
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 text-orange-500 opacity-0 group-hover:opacity-100 transition-opacity">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
              </svg>
            </a>
          </h3>
          <div className="flex items-center bg-yellow-50 px-2 py-1 rounded-md">
            <Icons.Star />
            <span className="ml-1 text-sm font-bold text-yellow-700">{data.rating.toFixed(1)}</span>
          </div>
        </div>

        {/* Location Info with Address */}
        <div className="mb-4 text-sm text-gray-500 space-y-1">
          <div className="flex items-start">
             <div className="mt-0.5 min-w-[16px]"><Icons.MapPin /></div>
             <span className="ml-1 leading-snug text-gray-700">{data.address}</span>
          </div>
          <div className="flex items-center">
             <div className="min-w-[16px]"><Icons.Clock /></div>
             <span className="ml-1">{data.walk_time}</span>
          </div>
        </div>

        {/* Menu Tags */}
        <div className="mb-4">
          <div className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">대표 메뉴</div>
          <div className="flex flex-wrap gap-2">
            {data.main_menu.map((menu, idx) => (
              <span 
                key={idx} 
                className="px-2.5 py-1 rounded-full text-xs font-medium bg-orange-50 text-orange-700 border border-orange-100"
              >
                {menu}
              </span>
            ))}
          </div>
        </div>

        {/* Review Summary */}
        <div className="bg-gray-50 rounded-lg p-3">
          <div className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">리뷰 요약</div>
          <ul className="space-y-1">
            {data.review_summary.map((review, idx) => (
              <li key={idx} className="flex items-start text-sm text-gray-600">
                <span className="mr-2 mt-1.5 w-1 h-1 bg-gray-400 rounded-full flex-shrink-0"></span>
                <span>{review}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default RestaurantCard;