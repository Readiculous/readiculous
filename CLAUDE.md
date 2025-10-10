# 내 책장을 채워줘 - AI 개발 규칙

## 📚 프로젝트 개요

**프로젝트명**: Fill My Bookshelf (내 책장을 채워줘)
**목표**: 친구들이 책을 추천해주고 특정일에 한 번에 공개되는 바이럴 웹 서비스

### 핵심 컨셉

사용자가 개인화된 책장을 만들어 링크를 공유하면, 친구들이 책 추천과 메시지를 남김. 사용자가 설정한 날짜(또는 미설정 시 언제든)에 모든 추천이 한 번에 공개됨.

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
    500: '#8B5CF6',  // Purple
    600: '#7C3AED',
  },

  // Secondary
  secondary: {
    500: '#EC4899',  // Pink
    600: '#DB2777',
  },

  // Accent
  accent: {
    500: '#F59E0B',  // Amber
  },

  // Neutral
  background: '#FAFAF9',
  text: {
    primary: '#1F2937',
    secondary: '#6B7280',
  },

  // Book Spine Colors (따뜻한 팔레트)
  bookColors: [
    '#8B4513', // Saddle Brown
    '#2C3E50', // Midnight Blue
    '#C0392B', // Pomegranate
    '#16A085', // Green Sea
    '#2980B9', // Belize Hole
    '#8E44AD', // Wisteria
    '#D35400', // Pumpkin
    '#27AE60', // Nephritis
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
        'hero': '3rem',      // 48px
        'title': '2rem',     // 32px
        'subtitle': '1.25rem', // 20px
        'body': '1rem',      // 16px
        'small': '0.875rem', // 14px
      },
    },
  },
};

```

### 간격 & 둥근 모서리

- 8px 그리드 시스템 사용
- 카드: `rounded-2xl` (16px)
- 버튼: `rounded-lg` (8px)
- 인풋: `rounded-md` (6px)

---

## 🎯 핵심 기능 명세

### 1. 책장 생성

- **라우트**: `/bookshelf/create`
- **기능**:
    - 책장 이름 입력 (필수)
    - 스타일 선택 (4가지: 미니멀, 빈티지, 모던, 코지)
    - 책 개수 설정 (5-20권, 기본 15권)
    - 공개일 설정 (선택, 토글로 활성화)
- **유효성 검사**:
    - 이름: 2-50자
    - 슬러그: 자동 생성 (nanoid 사용)
    - 공개일: 오늘 이후 날짜만 가능

### 2. 책 추천 추가

- **라우트**: `/bookshelf/[slug]/recommend`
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

### 3. 책장 보기 (핵심!)

- **라우트**: `/bookshelf/[slug]`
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

### 4. 공유 기능

- **공유 링크**: `https://fillmybookshelf.com/bookshelf/[slug]`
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

- `transform`과 `opacity`만 사용 (GPU 가속)
- `will-change` 속성 최소화
- 복잡한 애니메이션은 `useReducedMotion` 체크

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
- **함수/변수**: camelCase (`fetchBooks`, `isRevealed`)
- **상수**: UPPER_SNAKE_CASE (`MAX_BOOKS`, `API_URL`)
- **타입/인터페이스**: PascalCase + 접미사
    - Props: `BookSpineProps`
    - Input: `BookCreateInput`
    - Output: `BookshelfWithBooks`

### 파일 구조

```tsx
// 컴포넌트 파일 구조
// 1. Imports (외부 → 내부)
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

// 7. Styles (if needed)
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

### Day 1: 프로젝트 설정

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

### Day 2-3: 핵심 기능 (책장 CRUD)

- Prisma 스키마 완성
- tRPC 라우터 작성 (bookshelf, book)
- 책장 생성 페이지
- 책장 보기 페이지 (기본)

### Day 4: 책 인터랙션 (최우선!)

- BookSpine 컴포넌트 + 애니메이션
- BookModal 컴포넌트
- 3단계 애니메이션 완벽 구현
- 모바일 반응형

### Day 5: 책 추천 기능

- 추천 추가 폼
- Google Books API 연동
- Rate limiting
- 공유 링크

### Day 6: UI/UX 개선

- 랜딩 페이지
- 로딩 상태
- 에러 처리
- 토스트 알림

### Day 7: 배포 & 테스트

- Vercel 배포
- Supabase PostgreSQL 연결
- 수동 테스트
- 버그 수정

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

---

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

### 클라이언트 에러 처리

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

1. **any 타입 사용 금지** - unknown 또는 적절한 타입 사용
2. **console.log 프로덕션 코드에 남기기** - 디버깅 후 제거
3. **inline styles 사용** - Tailwind 클래스 사용
4. **하드코딩된 값** - constants.ts에 정의
5. **env 변수 직접 접근** - env.ts를 통해 검증된 값만 사용
6. **tRPC 없이 API 라우트 직접 호출** - 반드시 tRPC 사용
7. **Prisma 마이그레이션 없이 스키마 변경** - npx prisma db push

### ✅ 권장 사항

1. **타입 안정성 최우선** - 모든 함수에 타입 명시
2. **재사용 가능한 컴포넌트** - UI 컴포넌트는 ~/components/ui에
3. **의미 있는 변수명** - `data1`, `temp` 같은 이름 금지
4. **에러 처리 필수** - try-catch 또는 .catch() 사용
5. **접근성 고려** - 시맨틱 HTML, ARIA 레이블
6. **모바일 우선** - 항상 모바일부터 디자인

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

- [Tailwind UI](https://tailwindui.com/) - 컴포넌트 참고
- [Lucide Icons](https://lucide.dev/) - 아이콘
- [Coolors](https://coolors.co/) - 색상 팔레트
- [Google Books API](https://developers.google.com/books) - 책 검색

---

## 🎉 프로젝트 완료 체크리스트

### 기능

- [ ]  책장 생성 (인증, 스타일 선택, 공개일 옵션)
- [ ]  책 추천 추가 (검색, 수동 입력, 메시지)
- [ ]  책장 보기 (3단계 애니메이션, 모달)
- [ ]  공유 링크 생성
- [ ]  OG 이미지 동적 생성

### 품질

- [ ]  TypeScript 에러 0개
- [ ]  ESLint 에러 0개
- [ ]  모든 페이지 모바일 반응형
- [ ]  로딩 상태 표시
- [ ]  에러 처리 완료

### 배포

- [ ]  Vercel 배포 성공
- [ ]  환경 변수 설정
- [ ]  DB 마이그레이션
- [ ]  커스텀 도메인 연결 (optional)

### 문서

- [ ]  [README.md](http://readme.md/) 작성
- [ ]  환경 변수 가이드
- [ ]  로컬 개발 가이드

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