'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { BookMarked, Calendar, Palette } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { BOOKSHELF_CONFIG } from '@/lib/constants';
import { fadeInUp } from '@/lib/animations';
import { api } from '@/trpc/react';
import type { BookshelfStyle } from '@/types';

const BOOKSHELF_STYLES: { value: BookshelfStyle; label: string; description: string }[] = [
  { value: 'MINIMAL', label: '미니멀', description: '깔끔하고 심플한 스타일' },
  { value: 'VINTAGE', label: '빈티지', description: '클래식하고 따뜻한 느낌' },
  { value: 'MODERN', label: '모던', description: '세련되고 현대적인 스타일' },
  { value: 'COZY', label: '코지', description: '아늑하고 편안한 분위기' },
];

export function BookshelfCreateForm() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [style, setStyle] = useState<BookshelfStyle>('MINIMAL');
  const [capacity, setCapacity] = useState<number>(BOOKSHELF_CONFIG.DEFAULT_CAPACITY);
  const [revealDate, setRevealDate] = useState<string>('');
  const [useRevealDate, setUseRevealDate] = useState(false);

  const createBookshelf = api.bookshelf.create.useMutation({
    onSuccess: (data) => {
      router.push(`/bookshelf/${data.slug}`);
    },
    onError: (error) => {
      alert(error.message);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    createBookshelf.mutate({
      name,
      style,
      capacity,
      revealDate: useRevealDate && revealDate ? new Date(revealDate) : null,
    });
  };

  return (
    <motion.div
      variants={fadeInUp}
      initial="initial"
      animate="animate"
      className="mx-auto w-full max-w-2xl"
    >
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookMarked className="h-6 w-6 text-[#8B5CF6]" />
            새 책장 만들기
          </CardTitle>
          <CardDescription>
            친구들이 책을 추천해줄 나만의 책장을 만들어보세요
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* 책장 이름 */}
            <div className="space-y-2">
              <Label htmlFor="name">책장 이름 *</Label>
              <Input
                id="name"
                placeholder="예: 2025년 나의 책장"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                minLength={2}
                maxLength={50}
              />
              <p className="text-xs text-gray-500">
                {name.length}/50자
              </p>
            </div>

            {/* 책장 스타일 */}
            <div className="space-y-3">
              <Label className="flex items-center gap-2">
                <Palette className="h-4 w-4" />
                책장 스타일 *
              </Label>
              <div className="grid grid-cols-2 gap-3">
                {BOOKSHELF_STYLES.map((item) => (
                  <button
                    key={item.value}
                    type="button"
                    onClick={() => setStyle(item.value)}
                    className={`rounded-lg border-2 p-4 text-left transition-all ${
                      style === item.value
                        ? 'border-[#8B5CF6] bg-purple-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="font-medium">{item.label}</div>
                    <div className="mt-1 text-xs text-gray-500">{item.description}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* 책 개수 */}
            <div className="space-y-2">
              <Label htmlFor="capacity">최대 책 개수</Label>
              <div className="flex items-center gap-4">
                <Input
                  id="capacity"
                  type="range"
                  min={BOOKSHELF_CONFIG.MIN_CAPACITY}
                  max={BOOKSHELF_CONFIG.MAX_CAPACITY}
                  value={capacity}
                  onChange={(e) => setCapacity(Number(e.target.value))}
                  className="flex-1"
                />
                <span className="w-12 text-center font-medium">{capacity}권</span>
              </div>
              <p className="text-xs text-gray-500">
                {BOOKSHELF_CONFIG.MIN_CAPACITY}권 ~ {BOOKSHELF_CONFIG.MAX_CAPACITY}권
              </p>
            </div>

            {/* 공개일 설정 */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="useRevealDate"
                  checked={useRevealDate}
                  onChange={(e) => setUseRevealDate(e.target.checked)}
                  className="h-4 w-4 rounded border-gray-300 text-[#8B5CF6] focus:ring-[#8B5CF6]"
                />
                <Label htmlFor="useRevealDate" className="flex items-center gap-2 cursor-pointer">
                  <Calendar className="h-4 w-4" />
                  공개일 설정하기
                </Label>
              </div>

              {useRevealDate && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                >
                  <Input
                    type="date"
                    value={revealDate}
                    onChange={(e) => setRevealDate(e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                    required={useRevealDate}
                  />
                  <p className="mt-1 text-xs text-gray-500">
                    이 날짜에 친구들의 추천이 한 번에 공개됩니다
                  </p>
                </motion.div>
              )}
            </div>

            {/* 제출 버튼 */}
            <div className="flex gap-3">
              <Button
                type="button"
                variant="outline"
                onClick={() => router.back()}
                className="flex-1"
              >
                취소
              </Button>
              <Button
                type="submit"
                disabled={createBookshelf.isPending}
                className="flex-1"
              >
                {createBookshelf.isPending ? '생성 중...' : '책장 만들기'}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </motion.div>
  );
}
