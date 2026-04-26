import React, { useState, useCallback } from 'react';
import { fetchRecommendations } from './services/geminiService';
import { RecommendationResponse, Restaurant } from './types';
import RestaurantCard from './components/RestaurantCard';
import LoadingState from './components/LoadingState';
import RouletteModal from './components/RouletteModal';
import { SUGGESTED_CATEGORIES, Icons } from './constants';

const App: React.FC = () => {
  const [query, setQuery] = useState('');
  const [data, setData] = useState<RecommendationResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Roulette State
  const [isRouletteOpen, setIsRouletteOpen] = useState(false);
  const [rouletteRestaurant, setRouletteRestaurant] = useState<Restaurant | null>(null);

  const handleSearch = useCallback(async (category: string) => {
    if (!category.trim()) return;
    
    setLoading(true);
    setError(null);
    setData(null); // Clear previous results to focus on loading
    
    try {
      const result = await fetchRecommendations(category);
      setData(result);
    } catch (err) {
      console.error(err);
      setError('맛집 정보를 불러오는 도중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.');
    } finally {
      setLoading(false);
    }
  }, []);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSearch(query);
  };

  const handleRoulette = () => {
    if (!data?.restaurants || data.restaurants.length === 0) return;
    
    // Pick a random restaurant
    const randomIndex = Math.floor(Math.random() * data.restaurants.length);
    setRouletteRestaurant(data.restaurants[randomIndex]);
    setIsRouletteOpen(true);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header / Hero Section */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-orange-500 text-white p-1.5 rounded-lg">
              <Icons.Chef />
            </div>
            <h1 className="text-lg font-bold text-gray-900 tracking-tight">합정Eats AI</h1>
          </div>
        </div>
      </header>

      <main className="flex-grow px-4 sm:px-6 lg:px-8 py-8 max-w-5xl mx-auto w-full">
        
        {/* Search Area */}
        <section className="mb-10 text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-3">어떤 음식을 찾으시나요?</h2>
          <p className="text-gray-500 mb-8">합정역 도보 15분 이내 맛집만 AI가 추천해드립니다.</p>

          <form onSubmit={onSubmit} className="relative max-w-md mx-auto mb-6">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="예: 라멘, 파스타, 조용한 카페..."
              className="w-full pl-12 pr-4 py-3.5 rounded-full border border-gray-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none shadow-sm text-gray-700 dark:bg-[#333333] dark:text-[#eeeeee] dark:border-gray-600 dark:placeholder-gray-400 transition-all"
            />
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
              <Icons.Search />
            </div>
            <button 
              type="submit" 
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-orange-600 hover:bg-orange-700 text-white px-4 py-1.5 rounded-full text-sm font-medium transition-colors"
              disabled={loading}
            >
              검색
            </button>
          </form>

          {/* Quick Categories */}
          <div className="flex flex-wrap justify-center gap-2">
            {SUGGESTED_CATEGORIES.map((cat) => (
              <button
                key={cat.value}
                onClick={() => {
                  setQuery(cat.label);
                  handleSearch(cat.value);
                }}
                className="px-3 py-1.5 bg-white border border-gray-200 text-gray-600 rounded-full text-sm hover:bg-orange-50 hover:border-orange-200 hover:text-orange-700 transition-colors shadow-sm"
              >
                {cat.label}
              </button>
            ))}
          </div>
        </section>

        {/* Content Area */}
        <section>
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 p-4 rounded-lg text-center max-w-xl mx-auto">
              {error}
            </div>
          )}

          {loading && <LoadingState />}

          {!loading && data && (
            <div className="animate-fade-in-up">
              <div className="flex items-center justify-between mb-6 border-b border-gray-200 pb-4 flex-wrap gap-4">
                <div>
                  <h3 className="text-xl font-bold text-gray-900">
                    <span className="text-orange-600">'{data.search_criteria.menu_category}'</span> 추천 결과
                  </h3>
                  <p className="text-sm text-gray-500 mt-1">
                    {data.search_criteria.station} 기준 · {data.search_criteria.max_walk_time}
                  </p>
                </div>
                
                <div className="flex items-center gap-3">
                  {data.restaurants.length > 0 && (
                    <button 
                      onClick={handleRoulette}
                      className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-full text-sm font-bold shadow-sm hover:shadow-md transition-all active:scale-95"
                    >
                      <span className="text-lg leading-none">🎲</span> 룰렛 돌리기
                    </button>
                  )}
                  <span className="text-sm font-medium text-gray-500 bg-gray-100 px-3 py-2 rounded-full">
                    {data.restaurants.length}곳 발견
                  </span>
                </div>
              </div>

              {data.restaurants.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {data.restaurants.map((restaurant, index) => (
                    <RestaurantCard key={index} data={restaurant} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 bg-white rounded-xl border border-gray-100">
                  <p className="text-gray-500">해당 조건에 맞는 식당을 찾을 수 없습니다.</p>
                </div>
              )}
            </div>
          )}
        </section>
      </main>
      
      <footer className="bg-white border-t border-gray-200 py-8 mt-auto">
        <div className="max-w-5xl mx-auto px-4 text-center text-gray-400 text-sm">
          &copy; 2024 Hapjeong Eats AI. Powered by Gemini.
        </div>
      </footer>

      {/* Roulette Modal */}
      <RouletteModal 
        isOpen={isRouletteOpen} 
        restaurant={rouletteRestaurant} 
        onClose={() => setIsRouletteOpen(false)}
        onSpinAgain={handleRoulette}
      />
    </div>
  );
};

export default App;