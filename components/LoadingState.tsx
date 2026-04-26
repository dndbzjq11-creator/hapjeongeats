import React from 'react';

const SkeletonCard = () => (
  <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
    <div className="h-6 bg-gray-200 rounded w-2/3 mb-4 animate-pulse"></div>
    <div className="flex gap-4 mb-4">
      <div className="h-4 bg-gray-200 rounded w-1/4 animate-pulse"></div>
      <div className="h-4 bg-gray-200 rounded w-1/4 animate-pulse"></div>
    </div>
    <div className="flex gap-2 mb-6">
      <div className="h-6 bg-gray-200 rounded-full w-16 animate-pulse"></div>
      <div className="h-6 bg-gray-200 rounded-full w-20 animate-pulse"></div>
    </div>
    <div className="space-y-2">
      <div className="h-3 bg-gray-200 rounded w-full animate-pulse"></div>
      <div className="h-3 bg-gray-200 rounded w-5/6 animate-pulse"></div>
      <div className="h-3 bg-gray-200 rounded w-4/5 animate-pulse"></div>
    </div>
  </div>
);

const LoadingState: React.FC = () => {
  return (
    <div className="w-full">
      <div className="text-center mb-8">
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-orange-500 border-t-transparent mb-4"></div>
        <h2 className="text-xl font-medium text-gray-700">합정역 맛집을 분석중입니다...</h2>
        <p className="text-gray-500 text-sm mt-1">리뷰 데이터와 위치 정보를 확인하고 있습니다.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    </div>
  );
};

export default LoadingState;