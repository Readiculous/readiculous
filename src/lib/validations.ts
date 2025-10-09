import { z } from 'zod';
import { BOOKSHELF_CONFIG, BOOKSHELF_NAME, BOOK_CONFIG } from './constants';

// Bookshelf validations
export const createBookshelfSchema = z.object({
  name: z
    .string()
    .min(
      BOOKSHELF_NAME.MIN_LENGTH,
      `책장 이름은 최소 ${BOOKSHELF_NAME.MIN_LENGTH}자 이상이어야 합니다.`,
    )
    .max(
      BOOKSHELF_NAME.MAX_LENGTH,
      `책장 이름은 최대 ${BOOKSHELF_NAME.MAX_LENGTH}자까지 가능합니다.`,
    ),
  style: z.enum(['MINIMAL', 'VINTAGE', 'MODERN', 'COZY'], {
    required_error: '책장 스타일을 선택해주세요.',
  }),
  capacity: z
    .number()
    .int()
    .min(
      BOOKSHELF_CONFIG.MIN_CAPACITY,
      `최소 ${BOOKSHELF_CONFIG.MIN_CAPACITY}권 이상이어야 합니다.`,
    )
    .max(
      BOOKSHELF_CONFIG.MAX_CAPACITY,
      `최대 ${BOOKSHELF_CONFIG.MAX_CAPACITY}권까지 가능합니다.`,
    )
    .default(BOOKSHELF_CONFIG.DEFAULT_CAPACITY),
  revealDate: z.date().optional().nullable(),
});

export type CreateBookshelfInput = z.infer<typeof createBookshelfSchema>;

export const updateBookshelfSchema = z.object({
  id: z.string().cuid(),
  name: z
    .string()
    .min(BOOKSHELF_NAME.MIN_LENGTH)
    .max(BOOKSHELF_NAME.MAX_LENGTH)
    .optional(),
  style: z.enum(['MINIMAL', 'VINTAGE', 'MODERN', 'COZY']).optional(),
  revealDate: z.date().optional().nullable(),
  isRevealed: z.boolean().optional(),
});

export type UpdateBookshelfInput = z.infer<typeof updateBookshelfSchema>;

// Book validations
export const createBookSchema = z.object({
  bookshelfId: z.string().cuid(),
  title: z
    .string()
    .min(1, '책 제목을 입력해주세요.')
    .max(
      BOOK_CONFIG.TITLE_MAX_LENGTH,
      `책 제목은 최대 ${BOOK_CONFIG.TITLE_MAX_LENGTH}자까지 가능합니다.`,
    ),
  author: z
    .string()
    .min(1, '저자를 입력해주세요.')
    .max(
      BOOK_CONFIG.AUTHOR_MAX_LENGTH,
      `저자는 최대 ${BOOK_CONFIG.AUTHOR_MAX_LENGTH}자까지 가능합니다.`,
    ),
  coverColor: z.string().regex(/^#[0-9A-Fa-f]{6}$/, '올바른 색상 코드를 입력해주세요.'),
  coverImage: z.string().url().optional().nullable(),
  message: z
    .string()
    .min(
      BOOK_CONFIG.MESSAGE_MIN_LENGTH,
      `추천 메시지는 최소 ${BOOK_CONFIG.MESSAGE_MIN_LENGTH}자 이상이어야 합니다.`,
    )
    .max(
      BOOK_CONFIG.MESSAGE_MAX_LENGTH,
      `추천 메시지는 최대 ${BOOK_CONFIG.MESSAGE_MAX_LENGTH}자까지 가능합니다.`,
    ),
  position: z.number().int().min(0),
});

export type CreateBookInput = z.infer<typeof createBookSchema>;

export const updateBookSchema = z.object({
  id: z.string().cuid(),
  title: z.string().min(1).max(BOOK_CONFIG.TITLE_MAX_LENGTH).optional(),
  author: z.string().min(1).max(BOOK_CONFIG.AUTHOR_MAX_LENGTH).optional(),
  coverColor: z.string().regex(/^#[0-9A-Fa-f]{6}$/).optional(),
  coverImage: z.string().url().optional().nullable(),
  message: z
    .string()
    .min(BOOK_CONFIG.MESSAGE_MIN_LENGTH)
    .max(BOOK_CONFIG.MESSAGE_MAX_LENGTH)
    .optional(),
  position: z.number().int().min(0).optional(),
});

export type UpdateBookInput = z.infer<typeof updateBookSchema>;

// Slug validation
export const slugSchema = z.object({
  slug: z.string().min(1),
});

export type SlugInput = z.infer<typeof slugSchema>;

// ID validation
export const idSchema = z.object({
  id: z.string().cuid(),
});

export type IdInput = z.infer<typeof idSchema>;
