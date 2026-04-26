export interface Restaurant {
  name: string;
  address: string;
  walk_time: string;
  rating: number;
  main_menu: string[];
  review_summary: string[];
}

export interface SearchCriteria {
  station: string;
  max_walk_time: string;
  menu_category: string;
}

export interface RecommendationResponse {
  search_criteria: SearchCriteria;
  restaurants: Restaurant[];
}

export enum CuisineCategory {
  KOREAN = '한식',
  JAPANESE = '일식',
  CHINESE = '중식',
  WESTERN = '양식',
  CAFE = '카페/디저트',
  PUB = '술집/이자카야'
}