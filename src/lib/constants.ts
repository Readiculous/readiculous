// 내 책장을 채워줘 - 색상 팔레트 및 상수 정의

export const COLORS = {
  // 주요 색상
  primary: {
    500: '#8B5CF6', // 보라색
    600: '#7C3AED',
  },

  // 보조 색상
  secondary: {
    500: '#EC4899', // 핑크
    600: '#DB2777',
  },

  // 강조 색상
  accent: {
    500: '#F59E0B', // 앰버
  },

  // 중립 색상
  background: '#FAFAF9',
  text: {
    primary: '#1F2937',
    secondary: '#6B7280',
  },

  // 책등 색상 (따뜻한 팔레트)
  bookColors: [
    '#8B4513', // 새들 브라운
    '#2C3E50', // 미드나잇 블루
    '#C0392B', // 석류색
    '#16A085', // 그린 시
    '#2980B9', // 벨리즈 홀
    '#8E44AD', // 위스테리아
    '#D35400', // 펌킨
    '#27AE60', // 네프라이트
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
