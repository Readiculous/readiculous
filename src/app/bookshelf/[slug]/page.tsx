import { notFound } from 'next/navigation';

import { BookShelfView } from '@/components/bookshelf/BookShelfView';
import { api } from '@/trpc/server';
import { cache } from 'react';

interface BookshelfPageProps {
  params: {
    slug: string;
  };
}

const getBookshelfBySlug = cache((slug: string) => {
  return api.bookshelf.getBySlug({ slug }).catch(() => null);
});

export default async function BookshelfPage({ params }: BookshelfPageProps) {
  const { slug } = params;

  const bookshelf = await getBookshelfBySlug(slug);

  if (!bookshelf) {
    notFound();
  }

  return <BookShelfView bookshelf={bookshelf} />;
}

export async function generateMetadata({ params }: BookshelfPageProps) {
  const { slug } = params;
  const bookshelf = await getBookshelfBySlug(slug);

  if (!bookshelf) {
    return {
      title: '책장을 찾을 수 없습니다 - 내 책장을 채워줘',
    };
  }

  return {
    title: `${bookshelf.name} - 내 책장을 채워줘`,
    description: `${bookshelf.books.length}/${bookshelf.capacity}권의 책이 추천되었습니다`,
  };
}
