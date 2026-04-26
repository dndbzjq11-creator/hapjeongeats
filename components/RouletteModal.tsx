import React from 'react';
import { Restaurant } from '../types';
import RestaurantCard from './RestaurantCard';

interface RouletteModalProps {
  restaurant: Restaurant | null;
  isOpen: boolean;
  onClose: () => void;
  onSpinAgain: () => void;
}

const RouletteModal: React.FC<RouletteModalProps> = ({ restaurant, isOpen, onClose, onSpinAgain }) => {
  if (!isOpen || !restaurant) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm transition-opacity duration-300">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden transform transition-all scale-100 relative">
        {/* Header */}
        <div className="bg-purple-600 p-5 text-center relative">
             <div className="absolute top-0 left-0 w-full h-full opacity-20 bg-gradient-to-r from-purple-500 to-indigo-600"></div>
             <h2 className="text-2xl font-bold text-white relative z-10 flex items-center justify-center gap-2">
                🎲 오늘의 맛집 Pick!
             </h2>
             <button 
                onClick={onClose} 
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white transition-colors z-20 p-1"
                aria-label="닫기"
             >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
             </button>
        </div>

        {/* Content */}
        <div className="p-6 bg-gray-50">
           <div className="mb-6 transform hover:scale-[1.02] transition-transform duration-300">
             <RestaurantCard data={restaurant} />
           </div>
           
           <div className="flex gap-3">
              <button 
                onClick={onSpinAgain}
                className="flex-1 bg-white border-2 border-purple-100 hover:border-purple-300 hover:bg-purple-50 text-purple-700 font-bold py-3.5 rounded-xl transition-all flex items-center justify-center gap-2 shadow-sm"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />
                </svg>
                다시 돌리기
              </button>
              <button 
                onClick={onClose}
                className="flex-1 bg-purple-600 hover:bg-purple-700 text-white font-bold py-3.5 rounded-xl transition-all shadow-lg shadow-purple-200"
              >
                결정 완료!
              </button>
           </div>
        </div>
      </div>
    </div>
  );
};

export default RouletteModal;