# 내 책장을 채워줘 - AI 개발 규칙

## 📚 프로젝트 개요

**프로젝트명**: Fill My Bookshelf (내 책장을 채워줘)

**목표**: 친구들이 책을 추천해주고 특정일에 한 번에 공개되는 웹 서비스

### 핵심 컨셉

사용자가 개인화된 책장을 만들어 링크를 공유하면, 친구들이 책 추천과 메시지를 남김
사용자가 설정한 날짜(또는 미설정 시 언제든)에 모든 추천이 한 번에 공개됨

### 주요 성공 지표

- 책 인터랙션 애니메이션이 자연스럽고 부드러워야 함
- 공유 링크가 원활하게 작동해야 함 (추천하는 친구는 인증 불필요)
- 모바일 우선 반응형 디자인
- 빠른 페이지 로드 (<2초)

---

## 🛠️ 기술 스택 (T3 Stack)

### 핵심 기술

- **프레임워크**: Next.js 14+ (App Router)
- **언어**: TypeScript 5+
- **API 레이어**: tRPC v10
- **데이터베이스**: PostgreSQL with Prisma ORM
- **스타일링**: Tailwind CSS 3+
- **인증**: NextAuth.js v4 (Google/Kakao OAuth)
- **배포**: Vercel
- **UI**: Shadcn UI

### 추가 라이브러리

- **애니메이션**: Framer Motion
- **아이콘**: Lucide React
- **폼**: React Hook Form
- **폼 검증**: Zod
- **날짜 처리**: date-fns
- **이미지 업로드**: Uploadthing
- **이메일**: Resend
- **외부 API**: Google Books API

---

## 📁 프로젝트 구조

```
readiculous/
├── prisma/
│   ├── schema.prisma          # DB 스키마 정의
│   └── seed.ts                # 시드 데이터
├── public/
│   └── assets/                # 정적 이미지, 폰트
├── src/
│   ├── app/                   # Next.js App Router
│   │   ├── (auth)/            # 인증 관련 라우트
│   │   ├── (bookshelf)/       # 책장 관련 라우트
│   │   │   ├── [id]/          # 동적 책장 뷰
│   │   │   └── create/        # 책장 생성
│   │   ├── api/               # API 라우트
│   │   │   ├── auth/          # NextAuth
│   │   │   └── trpc/          # tRPC
│   │   ├── layout.tsx
│   │   └── page.tsx           # 랜딩 페이지
│   ├── components/
│   │   ├── ui/                # shadcn/ui 컴포넌트
│   │   ├── bookshelf/         # 책장 관련 컴포넌트
│   │   │   ├── BookShelf.tsx
│   │   │   ├── BookSpine.tsx
│   │   │   ├── BookModal.tsx
│   │   │   └── BookshelfHeader.tsx
│   │   ├── forms/             # 폼 컴포넌트
│   │   └── layout/            # 레이아웃 컴포넌트
│   ├── server/
│   │   ├── api/
│   │   │   ├── root.ts        # tRPC 루트 라우터
│   │   │   └── routers/
│   │   │       ├── bookshelf.ts
│   │   │       ├── book.ts
│   │   │       └── user.ts
│   │   ├── auth.ts            # NextAuth 설정
│   │   └── db.ts              # Prisma 클라이언트
│   ├── lib/
│   │   ├── utils.ts           # 유틸리티 함수
│   │   ├── validations.ts     # Zod 스키마
│   │   └── constants.ts       # 상수
│   ├── styles/
│   │   └── globals.css
│   └── types/
│       └── index.ts           # 타입 정의
├── .env.example
├── .eslintrc.json
├── .prettierrc
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
└── package.json

```

---

## 🗄️ 데이터베이스 스키마

### Prisma 스키마 구조

```
// User (사용자)
model User {
  id            String      @id @default(cuid())
  email         String      @unique
  name          String?
  image         String?
  createdAt     DateTime    @default(now())
  updatedAt     DateTime    @updatedAt
  bookshelves   Bookshelf[]
  recommendations Book[]
  accounts      Account[]
  sessions      Session[]
}

// Bookshelf (책장)
model Bookshelf {
  id          String    @id @default(cuid())
  name        String                          // 책장 이름
  slug        String    @unique               // URL 슬러그
  style       BookshelfStyle @default(MINIMAL) // 스타일
  capacity    Int       @default(15)          // 최대 책 개수
  revealDate  DateTime?                       // 공개일 (optional)
  isRevealed  Boolean   @default(false)       // 공개 여부
  userId      String
  user        User      @relation(fields: [userId], references: [id], onDelete: Cascade)
  books       Book[]
  createdAt   DateTime  @default(now())
  updatedAt   DateTime  @updatedAt

  @@index([userId])
  @@index([slug])
}

enum BookshelfStyle {
  MINIMAL   // 미니멀
  VINTAGE   // 빈티지
  MODERN    // 모던
  COZY      // 코지
}

// Book (책 추천)
model Book {
  id            String    @id @default(cuid())
  title         String                        // 책 제목
  author        String                        // 저자
  coverColor    String    @default("#8B4513") // 책등 색상
  coverImage    String?                       // 책 표지 이미지 URL (optional)
  message       String                        // 추천 메시지 (10-200자)
  position      Int                           // 책장에서의 위치 (0-14)

  bookshelfId   String
  bookshelf     Bookshelf @relation(fields: [bookshelfId], references: [id], onDelete: Cascade)

  recommenderId String
  recommender   User      @relation(fields: [recommenderId], references: [id])

  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt

  @@unique([bookshelfId, position]) // 같은 책장에 같은 위치 불가
  @@index([bookshelfId])
  @@index([recommenderId])
}

```

---

## 🎨 디자인 시스템

### 컬러 팔레트

```tsx
// src/lib/constants.ts

export const COLORS = {
  // Primary
  primary: {
    500: '#A47148', // Warm Brown
    600: '#8B5E34', // Coffee Brown
  },

  // Secondary
  secondary: {
    500: '#A3B18A', // Sage Green
    600: '#798777', // Olive Gray
  },

  // Accent
  accent: {
    500: '#D4A373', // Clay / Toasted Orange
  },

  // Neutral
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
```

### 타이포그래피

```tsx
// tailwind.config.ts

export default {
  theme: {
    extend: {
      fontFamily: {
        sans: ['Pretendard', 'Inter', 'sans-serif'],
        handwriting: ['Nanum Pen Script', 'cursive'],
      },
      fontSize: {
        hero: '3rem', // 48px
        title: '2rem', // 32px
        subtitle: '1.25rem', // 20px
        body: '1rem', // 16px
        small: '0.875rem', // 14px
      },
    },
  },
};
```

### 간격 & 둥근 모서리

- 8px 그리드 시스템 사용
- 카드: `rounded-2xl` (16px)
- 버튼: `rounded-lg` (8px)
- 인풋: `rounded-md` (6px)

---

## 🎯 핵심 기능 명세

### 1. 로그인 (카카오 로그인)

- **라우트**: `/login` (모달 또는 전용 페이지)
- **인증 방식**: NextAuth.js v4, 카카오 OAuth
- **흐름**:
  1. 책장 생성 시 로그인 유도
  2. 카카오 OAuth 팝업 → 성공 시 `/bookshelf/create`로 리다이렉트
  3. JWT 기반 세션 유지, 자동 만료 처리
- **UI/UX**:
  - “카카오로 시작하기” 버튼 (#FEE500)
  - 로딩 스피너 애니메이션
  - 실패 시 토스트 알림
  - 세션 만료 시 재로그인 유도
- **보안**:
  - 환경 변수: KAKAO_CLIENT_ID, KAKAO_CLIENT_SECRET, NEXTAUTH_SECRET
  - 비로그인 사용자의 주요 페이지 접근 차단 (tRPC + 클라이언트 가드)

### 2. 책장 생성

- **라우트**: `/bookshelf/create`
- **기능**:
  - 책장 이름 입력 (필수)
  - 스타일 선택 (4가지: 미니멀, 빈티지, 모던, 코지)
  - 책 개수 설정 (5-20권, 기본 15권)
  - 공개일 설정 (선택, 토글로 활성화)
- **유효성 검사**:
  - 이름: 2-50자
  - 슬러그: 자동 생성 (nanoid 사용)
  - 공개일: 오늘 이후 날짜만 가능

### 3. 책 추천 추가

- **라우트**: `/bookshelf/[slug]/recommend`
- **인증**: 불필요 (누구나 추천 가능)
- **기능**:
  - 책 검색 (Google Books API)
  - 수동 입력 옵션
  - 추천 메시지 작성 (10-200자)
  - 책등 색상 선택 (8가지 프리셋 + 커스텀)
- **제약**:
  - 같은 IP에서 1시간에 최대 5개 추천
  - 책장이 가득 차면 추가 불가
  - 중복 책 제목 체크 (경고만, 차단 안 함)

### 4. 책장 보기 (핵심!)

- **라우트**: `/bookshelf/[slug]`
- **상태**:
  - `공개 전`: 자물쇠 아이콘, 클릭 시 "D-day" 표시
  - `공개 후`: 정상 작동
- **책 인터랙션**:

  ```tsx
  // 3단계 애니메이션 순서

  const bookAnimation = {
    step1: {
      transform: 'translateZ(100px)',
      duration: 0.3,
      ease: 'easeOut',
    },
    step2: {
      transform: 'rotateY(0deg)',
      duration: 0.4,
      ease: 'easeInOut',
    },
    step3: {
      scale: 2.5,
      duration: 0.5,
      ease: 'spring',
    },
  };
  ```

- **모달 내용**:
  - 왼쪽: 책 표지 (단색 + 제목/저자)
  - 오른쪽: 추천인 + 메시지 + 날짜
  - 닫기 버튼: X 아이콘

### 5. 공유 기능

- **공유 링크**: `https://fillmybookshelf.com/bookshelf/[slug]`
- **OG 이미지**: 동적 생성 (책장 미리보기)
- **복사 버튼**: 클릭 시 토스트 메시지
- **SNS 공유**: 카카오톡, 트위터, 페이스북

---

## 🎬 애니메이션 가이드라인

### Framer Motion 설정

```tsx
// src/lib/animations.ts

export const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
};

export const scaleIn = {
  initial: { scale: 0.9, opacity: 0 },
  animate: { scale: 1, opacity: 1 },
  transition: { duration: 0.3 },
};

export const bookPullOut = {
  initial: { z: 0, rotateY: 90 },
  animate: {
    z: 100,
    rotateY: 0,
    transition: {
      z: { duration: 0.3, ease: 'easeOut' },
      rotateY: { duration: 0.4, delay: 0.2, ease: 'easeInOut' },
    },
  },
};

export const bookExpand = {
  initial: { scale: 1 },
  animate: {
    scale: 2.5,
    transition: { duration: 0.5, delay: 0.5, ease: 'spring' },
  },
};
```

### 성능 최적화

- `transform`과 `opacity`만 사용 (GPU 가속)
- `will-change` 속성 최소화
- 복잡한 애니메이션은 `useReducedMotion` 체크

---

## 🔐 인증 규칙

### NextAuth 설정

```tsx
// src/server/auth.ts

export const authOptions: NextAuthOptions = {
  providers: [
    GoogleProvider({
      clientId: env.GOOGLE_CLIENT_ID,
      clientSecret: env.GOOGLE_CLIENT_SECRET,
    }),
    KakaoProvider({
      clientId: env.KAKAO_CLIENT_ID,
      clientSecret: env.KAKAO_CLIENT_SECRET,
    }),
  ],
  callbacks: {
    session: ({ session, user }) => ({
      ...session,
      user: {
        ...session.user,
        id: user.id,
      },
    }),
  },
};
```

### 보호된 라우트

- `/bookshelf/create`: 로그인 필수
- `/bookshelf/[slug]`: 소유자만 수정 가능
- `/bookshelf/[slug]/recommend`: 인증 불필요

---

## 📝 코딩 컨벤션

### TypeScript

```tsx
// ✅ 좋은 예
interface BookshelfCreateInput {
  name: string;
  style: BookshelfStyle;
  capacity: number;
  revealDate?: Date;
}

// ❌ 나쁜 예
type bookshelfInput = {
  name: any;
  style: string;
};
```

### 컴포넌트 작성

```
// ✅ 좋은 예: 함수형 컴포넌트 + Named Export
export function BookSpine({ book, onClick }: BookSpineProps) {
  return (
    <motion.div
      className="book-spine"
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
    >
      {book.title}
    </motion.div>
  );
}

// ❌ 나쁜 예: default export
export default function BookSpine(props: any) {
  // ...
}

```

### 네이밍 규칙

- **컴포넌트**: PascalCase (`BookShelf.tsx`)
- **함수/변수**: camelCase (`fetchBooks`, `isRevealed`)
- **상수**: UPPER_SNAKE_CASE (`MAX_BOOKS`, `API_URL`)
- **타입/인터페이스**: PascalCase + 접미사
  - Props: `BookSpineProps`
  - Input: `BookCreateInput`
  - Output: `BookshelfWithBooks`

### 파일 구조

```tsx
// 컴포넌트 파일 구조

//  1. Imports (외부 → 내부)
import { motion } from 'framer-motion';
import { Book } from '@prisma/client';

import { cn } from '~/lib/utils';
import { Button } from '~/components/ui/button';

// 2. Types
type BookSpineProps = {
  book: Book;
  onClick: () => void;
}

// 3. Component
export function BookSpine({ book, onClick }: BookSpineProps) {

  // 4. Hooks
  const [isHovered, setIsHovered] = useState(false);

  // 5. Handlers
  const handleClick = () => {
      onClick();
  };

  // 6. Render
  return (
    // JSX
  );
}

// 7. Styles(if needed)
const styles = {
  // ...
};

```

---

## 🧪 테스팅 전략

### 우선순위 (7일 프로젝트)

1. **필수**: 타입 안정성 (TypeScript)
2. **필수**: tRPC 프로시저 테스트 (수동)
3. **선택**: E2E 테스트 (Playwright) - 시간 있으면
4. **스킵**: 단위 테스트 - 시간 부족 시 생략

### 수동 테스트 체크리스트

```markdown
## 책장 생성

- [ ] 로그인 없이 접근 시 리다이렉트
- [ ] 모든 필드 유효성 검사 작동
- [ ] 공개일 토글 on/off 작동
- [ ] 책장 생성 후 슬러그로 리다이렉트

## 책 추천 추가

- [ ] 로그인 없이 접근 가능
- [ ] 책 검색 작동 (Google Books API)
- [ ] 수동 입력 모드 전환
- [ ] 메시지 글자 수 제한 (200자)
- [ ] 책장 가득 찬 경우 에러 표시

## 책장 보기

- [ ] 책 클릭 시 3단계 애니메이션 부드럽게 작동
- [ ] 모달 닫기 역애니메이션 작동
- [ ] 공개일 전에는 자물쇠 표시
- [ ] 공유 링크 복사 작동
- [ ] 모바일에서 반응형 정상 작동
```

---

## 🚀 개발 워크플로우

### 1. 프로젝트 설정

```bash
# T3 앱 생성
npx create-t3-app@latest readiculous
# 선택: Next.js, TypeScript, Tailwind, tRPC, Prisma, NextAuth

# 추가 패키지 설치
npm install framer-motion lucide-react date-fns nanoid
npm install -D @types/node

# 환경 변수 설정
cp .env.example .env

# DATABASE_URL, NEXTAUTH_SECRET, GOOGLE_CLIENT_ID 등 설정

# Prisma 설정
npx prisma db push
npx prisma generate

```

### 2. 핵심 기능 (책장 CRUD)

- Prisma 스키마 완성
- tRPC 라우터 작성 (bookshelf, book)
- 책장 생성 페이지
- 책장 보기 페이지 (기본)

### 3. 메인 페이지 (랜딩 페이지)

- **메인 기능 요약 섹션**
  - Step UI (1️⃣ 책장 생성 → 2️⃣ 추천 받기 → 3️⃣ 공개)
  - 각 단계별 간단한 일러스트 or 아이콘
- **CTA**
  - “내 책장 만들기” 버튼 → 만들고 공유 시 로그인 유도
  - 비회원일 경우 예시 책장 체험 기능 제공
- **하단 섹션**
  - “친구와 함께 책장을 채워보세요” 문구
  - SNS 공유 버튼(URL, 카카오톡)
  - 제작자 정보 / GitHub 링크

### 4. 로그인 (카카오 로그인)

- **인증 방식**
  - **NextAuth.js v4** 기반 OAuth 연동
  - 카카오 로그인만 지원
  - accessToken 및 refreshToken 관리 (NextAuth 내부 세션 기반)
- **로그인 흐름**
  1. 사용자가 책장 생성하기 후 공유 시 로그인 유도
  2. 카카오 OAuth 팝업 → 로그인 완료 후 `/bookshelf/create`로 리다이렉트
  3. 로그인 세션 유지 (JWT 기반, 자동 만료 처리)
- **UI 구성**
  - shadcn/ui 기반 로그인 모달 or 전용 페이지(`/login`)
  - “카카오로 시작하기” 버튼
    - 배경: 카카오 옐로 (#FEE500)
    - 텍스트: “카카오로 로그인”
    - 로딩 시 스피너 애니메이션
- **로그아웃**
  - 사용자 프로필 영역(오른쪽 사이드바)에 “로그아웃” 버튼
  - NextAuth signOut() 호출 후 홈(`/`)으로 리다이렉트
- **에러/예외 처리**
  - 로그인 실패 시 토스트 알림 (“로그인에 실패했습니다. 다시 시도해주세요.”)
  - 세션 만료 시 자동 로그아웃 + 재로그인 유도 메시지 표시
- **보안**
  - `.env`에 `KAKAO_CLIENT_ID`, `KAKAO_CLIENT_SECRET`, `NEXTAUTH_SECRET` 설정
  - `useSession()` 훅으로 인증 상태 전역 관리
  - 비로그인 사용자의 주요 페이지 접근 차단 (tRPC 미들웨어 + 클라이언트 가드)

### 5. 책 인터랙션 (최우선!)

- **BookSpine 컴포넌트 구현**
  - 책장에 꽂힌 책의 형태로 표시되는 Spine UI
  - 색상 랜덤 배정 (COLORS.bookColors 기반)
  - hover 시 미묘한 입체감 및 움직임 (Framer Motion)
- **BookModal 컴포넌트**
  - 클릭 시 책 상세 내용 모달 표시
  - 추천 메시지, 추천자 이름, 책 정보(표지, 저자, 요약) 표시
  - 닫기/공유 버튼 애니메이션
- **3단계 애니메이션 구현**

  1. 책장 오픈 →
  2. 책 Spine이 정렬되며 등장 →
  3. Spine 클릭 시 책이 “열리며” 모달 등장

     (모션 완성도 중요 / 모바일 성능 고려)

### 5. 책 추천 기능

- **추천 추가 폼**
  - 책 검색 or 수동 입력 선택 가능
  - 추천 메시지(최대 200자), 닉네임 입력
  - 제출 시 애니메이션 & 토스트 알림
- **Google Books API 연동**
  - 제목/저자 검색 자동완성
  - 썸네일, 저자, 설명 데이터 파싱
  - 커스텀 이미지 업로드 시 Uploadthing 연동
- **Rate Limiting**
  - IP 기반 or 세션 기반 추천 제한 (ex. 하루 5회)
  - 서버 단에서 tRPC 미들웨어 적용
- **공유 링크 생성**
  - 책장별 고유 UUID 기반 URL 발급
  - OG 이미지 자동 생성 (책장 이름, 책 수, 공개일 표시)
  - SNS / 카카오톡 공유 시 썸네일 반영
  - 복사 버튼: 클릭 시 토스트 메시지

### 6. UI/UX 개선

- **랜딩 페이지**
  - Fill My Bookshelf의 핵심 개념 소개 (한 문장 요약 + 예시)
  - “책장 생성하기” CTA 버튼
  - 예시 책장 미리보기 (애니메이션)
  - Footer: 제작자 정보, GitHub 링크
- **로딩 상태**
  - Skeleton UI or Shimmer 효과 적용
  - tRPC 로딩 상태별 placeholder 제공
- **에러 처리**
  - 공통 ErrorBoundary 구성
  - API 에러 시 Toast / Fallback 화면 분기
- **토스트 알림**
  - shadcn/ui 기반 Custom Toast (성공/실패/정보형)
  - 예: “추천이 추가되었습니다”, “이미 추천을 완료했어요!”

### **7. 배포 & 테스트**

- **Vercel 배포**
  - 환경 변수 (DATABASE_URL, NEXTAUTH_SECRET 등) 설정
  - Build 시 에러 모니터링
- **Supabase PostgreSQL 연결**
  - Prisma 스키마 마이그레이션
  - Supabase 콘솔로 데이터 확인
- **수동 테스트**
  - 모바일, 데스크탑 반응형 점검
  - 추천 흐름(생성→추가→공개) end-to-end 확인
- **버그 수정**
  - 콘솔 에러 및 UI alignment 이슈 정리
  - tRPC 에러 핸들링 및 fallback 강화

## **🎯 핵심 기능 명세**

### **1. 책장 생성**

- **라우트**: `/bookshelf/create`
- **인증**: 카카오 로그인 필요
- **기능**:
  - 책장 이름 입력 (2-50자, 필수)
  - 스타일 선택 (4가지: 미니멀, 빈티지, 모던, 코지)
  - 책 개수 설정 (5-20권, 기본 15권)
  - 공개일 설정 (선택, 토글로 활성화, 오늘 이후만 가능)
  - 슬러그 자동 생
- **UI/UX**:
  - 스타일별 미리보기
  - 공개일 선택 시 달력 UI
  - 생성 완료 후 책장 URL 발급 및 공유 안내

---

### **2. 로그인 (카카오 로그인)**

- **라우트**: `/login` (모달 또는 전용 페이지)
- **인증 방식**: NextAuth.js v4, 카카오 OAuth
- **흐름**:
  1. 책장 생성 시 로그인 유도
  2. 카카오 OAuth 팝업 → 성공 시 `/bookshelf/create`로 리다이렉트
  3. JWT 기반 세션 유지, 자동 만료 처리
- **UI/UX**:
  - “카카오로 시작하기” 버튼 (#FEE500)
  - 로딩 스피너 애니메이션
  - 실패 시 토스트 알림
  - 세션 만료 시 재로그인 유도
- **보안**:
  - 환경 변수: KAKAO_CLIENT_ID, KAKAO_CLIENT_SECRET, NEXTAUTH_SECRET
  - 비로그인 사용자의 주요 페이지 접근 차단 (tRPC + 클라이언트 가드)

---

### **3. 책 추천 추가**

- **라우트**: `/bookshelf/[slug]/recommend`
- **인증**: 불필요 (누구나 추천 가능)
- **기능**:
  - 책 검색 (Google Books API) + 수동 입력 옵션
  - 추천 메시지 작성 (10-200자), 추천자 닉네임 입력
  - 책등 색상 선택 (8가지 프리셋 + 커스텀)
  - 제출 시 애니메이션 + 토스트 알림
- **제약**:
  - IP 기반 또는 세션 기준 1시간 최대 5개 추천
  - 책장이 가득 차면 추가 불가
  - 중복 책 제목 체크 (경고만, 차단하지 않음)
- **추가 기능**:
  - Uploadthing 이미지 업로드 가능
  - 추천 후 공유 링크 안내 (SNS / URL)

---

### **4. 책장 보기 (핵심 인터랙션)**

- **라우트**: `/bookshelf/[slug]`
- **상태**:
  - 공개 전: 자물쇠 아이콘, D-day 표시
  - 공개 후: 책장 정상 작동
- **책 인터랙션**:
  - BookSpine 컴포넌트
    - 색상 랜덤 배정 (COLORS.bookColors 기반)
    - hover 시 입체감 + 애니메이션 (Framer Motion)
  - BookModal 컴포넌트
    - Spine 클릭 시 모달 오픈
    - 왼쪽: 책 표지 (단색 + 제목/저자)
    - 오른쪽: 추천자, 메시지, 추천 날짜
    - 닫기/공유 버튼 애니메이션
- **3단계 애니메이션**
  1. 책장 오픈
  2. Spine 정렬 및 등장
  3. Spine 클릭 → 책 열리며 모달 등장
- **반응형**:
  - 모바일: 캐러셀 형태, 터치 인터랙션 지원
  - 데스크탑: 다단 배열, hover 인터랙션 유지

---

### **5. 공유 기능**

- **링크**: `https://fillmybookshelf.com/bookshelf/[slug]`
- **OG 이미지**: 동적 생성 (책장 미리보기, 책 수, 공개일 포함)
- **SNS 공유**: 카카오톡, 트위터, 페이스북
- **복사 버튼**: 클릭 시 토스트 메시지 표시
- **UI/UX**:
  - 공유 전 안내 모달 / 버튼 강조
  - 공유 시 애니메이션 처리

---

## 🔧 환경 변수

### .env.example

```bash
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/readiculous"

# NextAuth
NEXTAUTH_SECRET="your-secret-here"
NEXTAUTH_URL="<http://localhost:3000>"

# OAuth Providers
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"
KAKAO_CLIENT_ID="your-kakao-client-id"
KAKAO_CLIENT_SECRET="your-kakao-client-secret"

# Google Books API
GOOGLE_BOOKS_API_KEY="your-api-key"

# Uploadthing (optional)
UPLOADTHING_SECRET="your-secret"
UPLOADTHING_APP_ID="your-app-id"

# Resend (optional)
RESEND_API_KEY="your-api-key"

```

## 🐛 에러 처리

### tRPC 에러 처리

```tsx
// src/server/api/routers/bookshelf.ts

export const bookshelfRouter = createTRPCRouter({
  create: protectedProcedure
    .input(createBookshelfSchema)
    .mutation(async ({ ctx, input }) => {
      try {
        const bookshelf = await ctx.db.bookshelf.create({
          data: {
            ...input,
            userId: ctx.session.user.id,
            slug: nanoid(10),
          },
        });
        return bookshelf;
      } catch (error) {
        throw new TRPCError({
          code: 'INTERNAL_SERVER_ERROR',
          message: '책장 생성에 실패했습니다.',
        });
      }
    }),
});
```

### **클라이언트 에러 처리**

```tsx
// 컴포넌트에서

const createBookshelf = api.bookshelf.create.useMutation({
  onSuccess: (data) => {
    toast.success('책장이 생성되었습니다!');
    router.push(`/bookshelf/${data.slug}`);
  },
  onError: (error) => {
    toast.error(error.message);
  },
});
```

---

## 📊 성능 최적화

### Next.js 최적화

```tsx
// next.config.js

const config = {
  images: {
    domains: ['books.google.com', 'utfs.io'],
    formats: ['image/avif', 'image/webp'],
  },
  experimental: {
    optimizePackageImports: ['lucide-react'],
  },
};
```

### Prisma 쿼리 최적화

```tsx
// ✅ 좋은 예: 필요한 필드만 select

const bookshelf = await db.bookshelf.findUnique({
  where: { slug },
  select: {
    id: true,
    name: true,
    style: true,
    books: {
      select: {
        id: true,
        title: true,
        author: true,
        coverColor: true,
        position: true,
      },
      orderBy: { position: 'asc' },
    },
  },
});

// ❌ 나쁜 예: 모든 필드 가져오기

const bookshelf = await db.bookshelf.findUnique({
  where: { slug },
  include: { books: true },
});
```

---

## 🎨 AI 작업 시 주의사항

### 코드 생성 요청 시

```
"BookSpine 컴포넌트를 만들어줘:
- 책 제목을 세로로 표시
- 책등 색상은 props로 받기
- 호버 시 1.05배 확대
- 클릭 시 onClick 콜백 실행
- Framer Motion 사용
- TypeScript strict mode"

```

### 디버깅 요청 시

```
"이 컴포넌트에서 책 애니메이션이 끊기는 문제가 있어:
[코드 붙여넣기]

문제:
1. 모달이 너무 빨리 나타남
2. 역애니메이션이 작동 안 함
3. 모바일에서 레이아웃 깨짐

Framer Motion 설정을 검토하고 수정해줘"

```

### 리팩토링 요청 시

```
"이 tRPC 라우터를 다음 기준으로 리팩토링해줘:
1. 에러 처리 추가
2. 입력 검증 강화 (Zod)
3. 권한 체크 (소유자만 수정)
4. 주석 추가"

```

---

## 🚨 절대 하지 말아야 할 것

### ❌ 금지 사항

1. **any 타입 사용 금지** - unknown 또는 적절한 타입 사용
2. **console.log 프로덕션 코드에 남기기** - 디버깅 후 제거
3. **inline styles 사용** - Tailwind 클래스 사용
4. **하드코딩된 값** - constants.ts에 정의
5. **env 변수 직접 접근** - env.ts를 통해 검증된 값만 사용
6. **tRPC 없이 API 라우트 직접 호출** - 반드시 tRPC 사용
7. **Prisma 마이그레이션 없이 스키마 변경** - npx prisma db push

### ✅ 권장 사항

1. **타입 안정성 최우선** - 모든 함수에 타입 명시
2. **재사용 가능한 컴포넌트** - UI 컴포넌트는 ~/components/ui에
3. **의미 있는 변수명** - `data1`, `temp` 같은 이름 금지
4. **에러 처리 필수** - try-catch 또는 .catch() 사용
5. **접근성 고려** - 시맨틱 HTML, ARIA 레이블
6. **모바일 우선** - 항상 모바일부터 디자인

---

## 🎯 우선순위

### P0 (필수)

- 책장 생성/보기/추천 기능
- 책 3단계 애니메이션
- 공유 링크
- 모바일 반응형

### P1 (중요)

- OAuth 인증
- 공개일 설정
- Google Books API 연동
- OG 이미지

### P2 (있으면 좋음)

- 이메일 알림
- 다크모드
- 책장 통계
- PDF 내보내기

### P3 (나중에)

- 댓글 기능
- 좋아요/리액션
- 책 태그
- 검색 기능

---

## 📞 도움 요청 방법

### AI에게 질문할 때 포함할 정보

1. **현재 작업**: "지금 BookSpine 컴포넌트 만들고 있음"
2. **문제 상황**: "클릭 시 애니메이션이 끊김"
3. **에러 메시지**: 있다면 전체 스택트레이스
4. **시도한 것**: "duration을 0.5s로 변경했지만 여전히 문제"
5. **기대하는 결과**: "부드러운 3단계 애니메이션 원함"

### 코드 리뷰 요청

```
"이 컴포넌트 코드 리뷰해줘:
[코드]

체크 포인트:
- 타입 안정성
- 성능 이슈
- 접근성
- 코드 가독성
- 베스트 프랙티스 준수"

```

---

## 🎓 참고 자료

### 공식 문서

- [T3 Stack](https://create.t3.gg/)
- [Next.js 14](https://nextjs.org/docs)
- [tRPC](https://trpc.io/docs)
- [Prisma](https://www.prisma.io/docs)
- [Framer Motion](https://www.framer.com/motion/)
- [Tailwind CSS](https://tailwindcss.com/docs)

### 유용한 도구

- [Tailwind UI](https://tailwindui.com/) - 컴포넌트 참고
- [Lucide Icons](https://lucide.dev/) - 아이콘
- [Coolors](https://coolors.co/) - 색상 팔레트
- [Google Books API](https://developers.google.com/books) - 책 검색

---

## 🎉 프로젝트 완료 체크리스트

### 기능

- [ ] 책장 생성 (인증, 스타일 선택, 공개일 옵션)
- [ ] 책 추천 추가 (검색, 수동 입력, 메시지)
- [ ] 책장 보기 (3단계 애니메이션, 모달)
- [ ] 공유 링크 생성
- [ ] OG 이미지 동적 생성

### 품질

- [ ] TypeScript 에러 0개
- [ ] ESLint 에러 0개
- [ ] 모든 페이지 모바일 반응형
- [ ] 로딩 상태 표시
- [ ] 에러 처리 완료

### 배포

- [ ] Vercel 배포 성공
- [ ] 환경 변수 설정
- [ ] DB 마이그레이션
- [ ] 커스텀 도메인 연결 (optional)

### 문서

- [ ] [ ] [README.md](http://readme.md/) 작성
- [ ] 환경 변수 가이드
- [ ] 로컬 개발 가이드

---

## 💬 마무리

이 규칙을 따라 개발하면 7일 안에 고품질의 "내 책장을 채워줘" 프로젝트를 완성할 수 있습니다.

**핵심 원칙:**

1. 타입 안정성 > 빠른 개발
2. 사용자 경험 > 화려한 기능
3. 동작하는 코드 > 완벽한 코드
4. 모바일 우선 > 데스크톱 우선

**AI 활용 팁:**

- 명확하고 구체적으로 요청
- 에러 메시지는 전체를 복사
- 코드는 컨텍스트와 함께 제공
- 한 번에 하나씩 해결
