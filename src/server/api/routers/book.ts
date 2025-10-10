import { TRPCError } from '@trpc/server';
import { z } from 'zod';

import { createBookSchema, idSchema, updateBookSchema } from '@/lib/validations';
import { createTRPCRouter, protectedProcedure, publicProcedure } from '@/server/api/trpc';

export const bookRouter = createTRPCRouter({
  /**
   * 책 추천 추가 (인증 필요)
   * 책장에 새로운 책을 추천합니다
   */
  create: protectedProcedure.input(createBookSchema).mutation(async ({ ctx, input }) => {
    // 책장 존재 여부 및 용량 확인
    const bookshelf = await ctx.db.bookshelf.findUnique({
      where: { id: input.bookshelfId },
      include: {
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

    // 책장이 가득 찼는지 확인
    if (bookshelf._count.books >= bookshelf.capacity) {
      throw new TRPCError({
        code: 'BAD_REQUEST',
        message: '책장이 가득 찼습니다.',
      });
    }

    // 해당 위치에 이미 책이 있는지 확인
    const existingBook = await ctx.db.book.findUnique({
      where: {
        bookshelfId_position: {
          bookshelfId: input.bookshelfId,
          position: input.position,
        },
      },
    });

    if (existingBook) {
      throw new TRPCError({
        code: 'CONFLICT',
        message: '해당 위치에 이미 책이 있습니다.',
      });
    }

    try {
      const book = await ctx.db.book.create({
        data: {
          title: input.title,
          author: input.author,
          coverColor: input.coverColor,
          coverImage: input.coverImage,
          message: input.message,
          position: input.position,
          bookshelfId: input.bookshelfId,
          recommenderId: ctx.session.user.id,
        },
        include: {
          recommender: {
            select: {
              id: true,
              name: true,
              image: true,
            },
          },
        },
      });

      return book;
    } catch (error) {
      throw new TRPCError({
        code: 'INTERNAL_SERVER_ERROR',
        message: '책 추천에 실패했습니다.',
        cause: error,
      });
    }
  }),

  /**
   * 책 조회 by ID (공개)
   */
  getById: publicProcedure.input(idSchema).query(async ({ ctx, input }) => {
    const book = await ctx.db.book.findUnique({
      where: { id: input.id },
      include: {
        recommender: {
          select: {
            id: true,
            name: true,
            image: true,
          },
        },
        bookshelf: {
          select: {
            id: true,
            name: true,
            slug: true,
            isRevealed: true,
            revealDate: true,
          },
        },
      },
    });

    if (!book) {
      throw new TRPCError({
        code: 'NOT_FOUND',
        message: '책을 찾을 수 없습니다.',
      });
    }

    return book;
  }),

  /**
   * 책장의 모든 책 조회 (공개)
   */
  getByBookshelf: publicProcedure
    .input(z.object({ bookshelfId: z.string() }))
    .query(async ({ ctx, input }) => {
      const books = await ctx.db.book.findMany({
        where: { bookshelfId: input.bookshelfId },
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
      });

      return books;
    }),

  /**
   * 현재 사용자가 추천한 모든 책 조회 (인증 필요)
   */
  getMyRecommendations: protectedProcedure.query(async ({ ctx }) => {
    const books = await ctx.db.book.findMany({
      where: { recommenderId: ctx.session.user.id },
      include: {
        bookshelf: {
          select: {
            id: true,
            name: true,
            slug: true,
            user: {
              select: {
                id: true,
                name: true,
              },
            },
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    return books;
  }),

  /**
   * 책 정보 수정 (인증 필요, 추천인만)
   */
  update: protectedProcedure.input(updateBookSchema).mutation(async ({ ctx, input }) => {
    // 추천인 확인
    const existing = await ctx.db.book.findUnique({
      where: { id: input.id },
      select: { recommenderId: true },
    });

    if (!existing) {
      throw new TRPCError({
        code: 'NOT_FOUND',
        message: '책을 찾을 수 없습니다.',
      });
    }

    if (existing.recommenderId !== ctx.session.user.id) {
      throw new TRPCError({
        code: 'FORBIDDEN',
        message: '접근 권한이 없습니다.',
      });
    }

    try {
      const { id, ...updateData } = input;

      const book = await ctx.db.book.update({
        where: { id },
        data: updateData,
        include: {
          recommender: {
            select: {
              id: true,
              name: true,
              image: true,
            },
          },
        },
      });

      return book;
    } catch (error) {
      throw new TRPCError({
        code: 'INTERNAL_SERVER_ERROR',
        message: '책 수정에 실패했습니다.',
        cause: error,
      });
    }
  }),

  /**
   * 책 삭제 (인증 필요, 추천인 또는 책장 소유자만)
   */
  delete: protectedProcedure.input(idSchema).mutation(async ({ ctx, input }) => {
    // 책과 책장 정보 가져오기
    const book = await ctx.db.book.findUnique({
      where: { id: input.id },
      include: {
        bookshelf: {
          select: {
            userId: true,
          },
        },
      },
    });

    if (!book) {
      throw new TRPCError({
        code: 'NOT_FOUND',
        message: '책을 찾을 수 없습니다.',
      });
    }

    // 추천인 또는 책장 소유자 확인
    const isRecommender = book.recommenderId === ctx.session.user.id;
    const isBookshelfOwner = book.bookshelf.userId === ctx.session.user.id;

    if (!isRecommender && !isBookshelfOwner) {
      throw new TRPCError({
        code: 'FORBIDDEN',
        message: '접근 권한이 없습니다.',
      });
    }

    try {
      await ctx.db.book.delete({
        where: { id: input.id },
      });

      return { success: true };
    } catch (error) {
      throw new TRPCError({
        code: 'INTERNAL_SERVER_ERROR',
        message: '책 삭제에 실패했습니다.',
        cause: error,
      });
    }
  }),

  /**
   * 다음 사용 가능한 위치 찾기 (공개)
   */
  getNextAvailablePosition: publicProcedure
    .input(z.object({ bookshelfId: z.string() }))
    .query(async ({ ctx, input }) => {
      const bookshelf = await ctx.db.bookshelf.findUnique({
        where: { id: input.bookshelfId },
        include: {
          books: {
            select: {
              position: true,
            },
            orderBy: {
              position: 'asc',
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

      // 이미 사용 중인 위치들
      const usedPositions = new Set(bookshelf.books.map((book) => book.position));

      // 0부터 capacity-1까지 중 사용 가능한 첫 번째 위치 찾기
      for (let i = 0; i < bookshelf.capacity; i++) {
        if (!usedPositions.has(i)) {
          return { position: i };
        }
      }

      // 모든 위치가 사용 중
      throw new TRPCError({
        code: 'BAD_REQUEST',
        message: '책장이 가득 찼습니다.',
      });
    }),
});
