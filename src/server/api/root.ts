import { bookRouter } from "@/server/api/routers/book";
import { bookshelfRouter } from "@/server/api/routers/bookshelf";
import { createCallerFactory, createTRPCRouter } from "@/server/api/trpc";

/**
 * 서버의 주요 라우터입니다.
 *
 * /api/routers에 추가된 모든 라우터는 여기에 수동으로 추가해야 합니다.
 */
export const appRouter = createTRPCRouter({
	bookshelf: bookshelfRouter,
	book: bookRouter,
});

// API의 타입 정의 export
export type AppRouter = typeof appRouter;

/**
 * tRPC API를 위한 서버 사이드 caller를 생성합니다.
 * @example
 * const trpc = createCaller(createContext);
 * const res = await trpc.bookshelf.getMy();
 *       ^? Bookshelf[]
 */
export const createCaller = createCallerFactory(appRouter);
