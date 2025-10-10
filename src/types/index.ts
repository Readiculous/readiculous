import type { Book, Bookshelf, User } from '@prisma/client';

// 관계가 포함된 확장 타입
export type BookshelfWithBooks = Bookshelf & {
  books: Book[];
  user?: User;
};

export type BookWithRecommender = Book & {
  recommender: Pick<User, 'id' | 'name' | 'image'>;
};

export type BookshelfWithBooksAndRecommenders = Bookshelf & {
  books: BookWithRecommender[];
  user?: Pick<User, 'id' | 'name' | 'image'>;
};

// 책장 스타일
export type BookshelfStyle = 'MINIMAL' | 'VINTAGE' | 'MODERN' | 'COZY';

// 폼 타입
export type BookshelfFormData = {
  name: string;
  style: BookshelfStyle;
  capacity: number;
  revealDate?: Date | null;
};

export type BookFormData = {
  title: string;
  author: string;
  coverColor: string;
  coverImage?: string | null;
  message: string;
};

// Google Books API 타입
export type GoogleBookVolume = {
  id: string;
  volumeInfo: {
    title: string;
    authors?: string[];
    description?: string;
    imageLinks?: {
      thumbnail?: string;
      smallThumbnail?: string;
    };
    publishedDate?: string;
  };
};

export type GoogleBooksSearchResponse = {
  items?: GoogleBookVolume[];
  totalItems: number;
};
