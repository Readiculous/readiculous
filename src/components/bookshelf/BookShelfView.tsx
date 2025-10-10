'use client';

import { motion } from 'framer-motion';
import { BookMarked, Calendar, Lock, Share2, Users } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { fadeInUp, staggerContainer } from '@/lib/animations';
import { formatKoreanDate, getDaysUntil, copyToClipboard, getBaseUrl } from '@/lib/utils';
import type { BookshelfWithBooksAndRecommenders } from '@/types';

interface BookShelfViewProps {
  bookshelf: BookshelfWithBooksAndRecommenders;
}

export function BookShelfView({ bookshelf }: BookShelfViewProps) {
  const isRevealed =
    bookshelf.isRevealed ||
    !bookshelf.revealDate ||
    new Date(bookshelf.revealDate) <= new Date();

  const daysUntilReveal = bookshelf.revealDate ? getDaysUntil(new Date(bookshelf.revealDate)) : 0;

  const handleShare = async () => {
    const url = `${getBaseUrl()}/bookshelf/${bookshelf.slug}`;
    const success = await copyToClipboard(url);
    if (success) {
      alert('링크가 복사되었습니다!');
    } else {
      alert('링크 복사에 실패했습니다.');
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <motion.div variants={staggerContainer} initial="initial" animate="animate">
        {/* 헤더 */}
        <motion.div variants={fadeInUp} className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">{bookshelf.name}</h1>
              <p className="text-gray-500 flex items-center gap-2">
                <Users className="h-4 w-4" />
                {bookshelf.books.length} / {bookshelf.capacity}권
              </p>
            </div>
            <Button onClick={handleShare} variant="outline" className="gap-2">
              <Share2 className="h-4 w-4" />
              공유하기
            </Button>
          </div>

          {/* 공개일 정보 */}
          {bookshelf.revealDate && !isRevealed && (
            <Card className="mt-4 border-purple-200 bg-purple-50">
              <CardContent className="flex items-center gap-3 p-4">
                <Lock className="h-5 w-5 text-purple-600" />
                <div>
                  <p className="font-medium text-purple-900">
                    D-{daysUntilReveal} · {formatKoreanDate(new Date(bookshelf.revealDate))} 공개
                  </p>
                  <p className="text-sm text-purple-700">
                    친구들의 추천이 설정한 날짜에 한 번에 공개됩니다
                  </p>
                </div>
              </CardContent>
            </Card>
          )}
        </motion.div>

        {/* 책장 */}
        <motion.div variants={fadeInUp}>
          {bookshelf.books.length === 0 ? (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookMarked className="h-5 w-5" />
                  아직 추천된 책이 없어요
                </CardTitle>
                <CardDescription>
                  친구들에게 링크를 공유하고 책 추천을 받아보세요!
                </CardDescription>
              </CardHeader>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {bookshelf.books.map((book) => (
                <Card key={book.id} className="overflow-hidden">
                  <div
                    className="h-4"
                    style={{ backgroundColor: book.coverColor }}
                  />
                  <CardHeader>
                    <CardTitle className="text-lg">{book.title}</CardTitle>
                    <CardDescription>{book.author}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    {isRevealed ? (
                      <>
                        <p className="text-sm text-gray-700 mb-3">{book.message}</p>
                        <div className="flex items-center gap-2 text-xs text-gray-500">
                          <div className="flex items-center gap-1">
                            {book.recommender.image ? (
                              <img
                                src={book.recommender.image}
                                alt={book.recommender.name || '추천인'}
                                className="h-5 w-5 rounded-full"
                              />
                            ) : (
                              <div className="h-5 w-5 rounded-full bg-gray-300" />
                            )}
                            <span>{book.recommender.name || '익명'}</span>
                          </div>
                        </div>
                      </>
                    ) : (
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <Lock className="h-4 w-4" />
                        <span>공개일에 확인할 수 있어요</span>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </motion.div>

        {/* 책 추천하기 버튼 */}
        {bookshelf.books.length < bookshelf.capacity && (
          <motion.div variants={fadeInUp} className="mt-8 text-center">
            <Button size="lg" className="gap-2">
              <BookMarked className="h-5 w-5" />
              책 추천하기
            </Button>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
