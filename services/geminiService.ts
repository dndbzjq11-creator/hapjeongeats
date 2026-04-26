import { GoogleGenAI, Type, Schema } from "@google/genai";
import { RecommendationResponse } from '../types';
import { PLACES_DATA } from './placesData';

const apiKey = process.env.API_KEY;

if (!apiKey) {
  console.error("API_KEY is missing in the environment variables.");
}

const ai = new GoogleGenAI({ apiKey: apiKey || '' });

// Define the exact JSON structure required by the prompt
const responseSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    search_criteria: {
      type: Type.OBJECT,
      properties: {
        station: { type: Type.STRING },
        max_walk_time: { type: Type.STRING },
        menu_category: { type: Type.STRING },
      },
      required: ["station", "max_walk_time", "menu_category"]
    },
    restaurants: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING, description: "The clean official name of the restaurant. Remove unnecessary English or descriptions from the source data." },
          address: { type: Type.STRING, description: "The full road name address (도로명 주소) of the restaurant." },
          walk_time: { type: Type.STRING, description: "Walking time from Hapjeong Station (e.g., '도보 5분')" },
          rating: { type: Type.NUMBER, description: "Rating out of 5.0" },
          main_menu: { 
            type: Type.ARRAY, 
            items: { type: Type.STRING },
            description: "List of 2-3 representative menu items"
          },
          review_summary: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "List of 3 short key review points"
          }
        },
        required: ["name", "address", "walk_time", "rating", "main_menu", "review_summary"]
      }
    }
  },
  required: ["search_criteria", "restaurants"]
};

export const fetchRecommendations = async (category: string): Promise<RecommendationResponse> => {
  try {
    // Using gemini-2.5-flash for speed and reasoning capability.
    const model = "gemini-2.5-flash";
    
    // [Optimization 1] Minify Data: Remove geometry and low ratings locally to reduce input tokens.
    // This significantly speeds up the prompt processing time.
    const optimizedData = PLACES_DATA.results
      .filter(place => (place.rating || 0) >= 3.4) // Pre-filter low ratings
      .map(place => ({
        n: place.name,       // shorten key
        v: place.vicinity,   // shorten key
        r: place.rating      // shorten key
      }));

    // Inject the optimized data into the system instruction
    const systemInstruction = `
      당신은 합정역 맛집 추천 AI입니다.
      
      [데이터 소스]
      아래 제공된 JSON 데이터를 기반으로 답변해야 합니다.
      데이터 포맷: { n: 이름, v: 주소, r: 평점 }
      
      데이터: ${JSON.stringify(optimizedData)}

      [필수 규칙]
      1. **데이터 소스 준수:** 반드시 위 [데이터 소스]에 포함된 식당 중에서만 추천하십시오.
      2. **검색어 의미 확장 (Fuzzy Matching):** 
         - 사용자가 입력한 검색어("${category}")를 단순 문자열 매칭이 아니라, **음식 카테고리와 메뉴를 확장**하여 해석하십시오.
         - 예: '일식' -> 라멘, 돈카츠, 스시, 이자카야 등 포함. '국물' -> 찌개, 탕, 라멘 등 포함.
         - 상호명(n)과 주소(v)를 단서로 카테고리를 추론하십시오.
      3. **속도 최적화 (중요):**
         - **결과가 너무 많을 경우, 가장 관련성 높고 인기 있는 상위 12개 식당만 반환하십시오.** (전체를 다 반환하지 마십시오)
         - 검색어와 관련 없는 식당은 과감히 제외하십시오.
      4. **정보 보강:** 
         - 'name': 불필요한 영문/설명을 제거하고 공식 상호명만 작성.
         - 'main_menu': 식당 이름을 보고 대표 메뉴 2~3개 추론.
         - 'review_summary': 식당 분위기나 맛에 대한 키워드 3개 추론.
         - 'walk_time': 합정역 기준 도보 시간 추론.
         - 'address': 데이터의 주소(v) 사용.
         - 'rating': 데이터의 평점(r) 사용.

      [응답 형식]
      JSON 포맷을 정확히 지키십시오.
    `;

    const userPrompt = `[사용자 요청] "${category}" 맛집 추천해줘. (최대 12개)`;

    const response = await ai.models.generateContent({
      model: model,
      contents: userPrompt,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 0.1, // Low temperature for consistency
      }
    });

    const responseText = response.text;
    if (!responseText) {
      throw new Error("No content received from AI");
    }

    const data = JSON.parse(responseText) as RecommendationResponse;
    return data;

  } catch (error) {
    console.error("Error fetching recommendations:", error);
    throw error;
  }
};