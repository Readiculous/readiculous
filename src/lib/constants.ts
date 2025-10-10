// 내 책장을 채워줘 - 색상 팔레트 및 상수 정의

export const COLORS = {
  // 주요 색상
  primary: {
    500: '#A47148', // Warm Brown
    600: '#8B5E34', // Coffee Brown
  },

  // 보조 색상
  secondary: {
    500: '#A3B18A', // Sage Green
    600: '#798777', // Olive Gray
  },

  // 강조 색상
  accent: {
    500: '#D4A373', // Clay / Toasted Orange
  },

  // 중립 색상
  background: '#F8F5F0', // Paper White
  text: {
    primary: '#2C2C2C', // Deep Charcoal
    secondary: '#6D6D6D', // Grayish Brown
  },

  bookColors: [
    '#B5651D', // Rust Brown
    '#5B4636', // Walnut
    '#7D7461', // Dusty Taupe
    '#A97155', // Leather
    '#8C7851', // Vintage Coffee
    '#C49E85', // Sand Beige
    '#556B2F', // Dark Olive
    '#734F28', // Old Book Cover
  ],
} as const;

// 책장 용량 제한
export const BOOKSHELF_CONFIG = {
  MIN_CAPACITY: 5,
  MAX_CAPACITY: 20,
  DEFAULT_CAPACITY: 15,
} as const;

// 책 추천 제한
export const BOOK_CONFIG = {
  MESSAGE_MIN_LENGTH: 10,
  MESSAGE_MAX_LENGTH: 200,
  TITLE_MAX_LENGTH: 100,
  AUTHOR_MAX_LENGTH: 100,
} as const;

// 요청 제한 (Rate limiting)
export const RATE_LIMIT = {
  MAX_RECOMMENDATIONS_PER_HOUR: 5,
} as const;

// 책장 이름 제한
export const BOOKSHELF_NAME = {
  MIN_LENGTH: 2,
  MAX_LENGTH: 50,
} as const;
