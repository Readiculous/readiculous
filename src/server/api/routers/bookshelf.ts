import { TRPCError } from '@trpc/server';
import { nanoid } from 'nanoid';
import { z } from 'zod';

import {
  createBookshelfSchema,
  idSchema,
  slugSchema,
  updateBookshelfSchema,
} from '@/lib/validations';
import { createTRPCRouter, protectedProcedure, publicProcedure } from '@/server/api/trpc';

export const bookshelfRouter = createTRPCRouter({
  /**
   * 책장 생성 (인증 필요)
   * 고유한 slug를 자동 생성하여 책장을 만듭니다
   */
  create: protectedProcedure
    .input(createBookshelfSchema)
    .mutation(async ({ ctx, input }) => {
      try {
        const bookshelf = await ctx.db.bookshelf.create({
          data: {
            name: input.name,
            style: input.style,
            capacity: input.capacity,
            revealDate: input.revealDate,
            slug: nanoid(10), // 10자리 고유 ID 생성
            userId: ctx.session.user.id,
          },
        });

        return bookshelf;
      } catch (error) {
        throw new TRPCError({
          code: 'INTERNAL_SERVER_ERROR',
          message: '책장 생성에 실패했습니다.',
          cause: error,
        });
      }
    }),

  /**
   * slug로 책장 조회 (공개)
   * 책장과 함께 책 목록과 추천인 정보를 가져옵니다
   */
  getBySlug: publicProcedure.input(slugSchema).query(async ({ ctx, input }) => {
    const bookshelf = await ctx.db.bookshelf.findUnique({
      where: { slug: input.slug },
      include: {
        books: {
          include: {
            recommender: {
              select: {
                id: true,
                name: true,
                image: true,
              },
            },
          },
          orderBy: { position: 'asc' },
        },
        user: {
          select: {
            id: true,
            name: true,
            image: true,
          },
        },
      },
    });

    if (!bookshelf) {
      throw new TRPCError({
        code: 'NOT_FOUND',
        message: '책장을 찾을 수 없습니다.',
      });
    }

    return bookshelf;
  }),

  /**
   * ID로 책장 조회 (인증 필요, 소유자만)
   */
  getById: protectedProcedure.input(idSchema).query(async ({ ctx, input }) => {
    const bookshelf = await ctx.db.bookshelf.findUnique({
      where: { id: input.id },
      include: {
        books: {
          include: {
            recommender: {
              select: {
                id: true,
                name: true,
                image: true,
              },
            },
          },
          orderBy: { position: 'asc' },
        },
      },
    });

    if (!bookshelf) {
      throw new TRPCError({
        code: 'NOT_FOUND',
        message: '책장을 찾을 수 없습니다.',
      });
    }

    // 소유자 확인
    if (bookshelf.userId !== ctx.session.user.id) {
      throw new TRPCError({
        code: 'FORBIDDEN',
        message: '접근 권한이 없습니다.',
      });
    }

    return bookshelf;
  }),

  /**
   * 현재 사용자의 모든 책장 조회 (인증 필요)
   */
  getMy: protectedProcedure.query(async ({ ctx }) => {
    const bookshelves = await ctx.db.bookshelf.findMany({
      where: { userId: ctx.session.user.id },
      include: {
        books: {
          select: {
            id: true,
          },
        },
        _count: {
          select: {
            books: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    return bookshelves;
  }),

  /**
   * 책장 업데이트 (인증 필요, 소유자만)
   */
  update: protectedProcedure
    .input(updateBookshelfSchema)
    .mutation(async ({ ctx, input }) => {
      // 소유자 확인
      const existing = await ctx.db.bookshelf.findUnique({
        where: { id: input.id },
        select: { userId: true },
      });

      if (!existing) {
        throw new TRPCError({
          code: 'NOT_FOUND',
          message: '책장을 찾을 수 없습니다.',
        });
      }

      if (existing.userId !== ctx.session.user.id) {
        throw new TRPCError({
          code: 'FORBIDDEN',
          message: '접근 권한이 없습니다.',
        });
      }

      try {
        const { id, ...updateData } = input;

        const bookshelf = await ctx.db.bookshelf.update({
          where: { id },
          data: updateData,
        });

        return bookshelf;
      } catch (error) {
        throw new TRPCError({
          code: 'INTERNAL_SERVER_ERROR',
          message: '책장 수정에 실패했습니다.',
          cause: error,
        });
      }
    }),

  /**
   * 책장 삭제 (인증 필요, 소유자만)
   */
  delete: protectedProcedure.input(idSchema).mutation(async ({ ctx, input }) => {
    // 소유자 확인
    const existing = await ctx.db.bookshelf.findUnique({
      where: { id: input.id },
      select: { userId: true },
    });

    if (!existing) {
      throw new TRPCError({
        code: 'NOT_FOUND',
        message: '책장을 찾을 수 없습니다.',
      });
    }

    if (existing.userId !== ctx.session.user.id) {
      throw new TRPCError({
        code: 'FORBIDDEN',
        message: '접근 권한이 없습니다.',
      });
    }

    try {
      await ctx.db.bookshelf.delete({
        where: { id: input.id },
      });

      return { success: true };
    } catch (error) {
      throw new TRPCError({
        code: 'INTERNAL_SERVER_ERROR',
        message: '책장 삭제에 실패했습니다.',
        cause: error,
      });
    }
  }),

  /**
   * 책장 공개 상태 토글 (인증 필요, 소유자만)
   */
  toggleReveal: protectedProcedure.input(idSchema).mutation(async ({ ctx, input }) => {
    // 소유자 확인
    const existing = await ctx.db.bookshelf.findUnique({
      where: { id: input.id },
      select: { userId: true, isRevealed: true },
    });

    if (!existing) {
      throw new TRPCError({
        code: 'NOT_FOUND',
        message: '책장을 찾을 수 없습니다.',
      });
    }

    if (existing.userId !== ctx.session.user.id) {
      throw new TRPCError({
        code: 'FORBIDDEN',
        message: '접근 권한이 없습니다.',
      });
    }

    try {
      const bookshelf = await ctx.db.bookshelf.update({
        where: { id: input.id },
        data: { isRevealed: !existing.isRevealed },
      });

      return bookshelf;
    } catch (error) {
      throw new TRPCError({
        code: 'INTERNAL_SERVER_ERROR',
        message: '공개 상태 변경에 실패했습니다.',
        cause: error,
      });
    }
  }),

  /**
   * 책장 통계 조회 (공개)
   */
  getStats: publicProcedure.input(slugSchema).query(async ({ ctx, input }) => {
    const bookshelf = await ctx.db.bookshelf.findUnique({
      where: { slug: input.slug },
      select: {
        capacity: true,
        _count: {
          select: {
            books: true,
          },
        },
      },
    });

    if (!bookshelf) {
      throw new TRPCError({
        code: 'NOT_FOUND',
        message: '책장을 찾을 수 없습니다.',
      });
    }

    return {
      totalBooks: bookshelf._count.books,
      capacity: bookshelf.capacity,
      availableSlots: bookshelf.capacity - bookshelf._count.books,
      isFull: bookshelf._count.books >= bookshelf.capacity,
    };
  }),
});
