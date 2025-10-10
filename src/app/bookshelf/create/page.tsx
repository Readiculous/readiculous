import { BookshelfCreateForm } from '@/components/forms/BookshelfCreateForm';

export const metadata = {
  title: '새 책장 만들기 - 내 책장을 채워줘',
  description: '친구들이 책을 추천해줄 나만의 책장을 만들어보세요',
};

export default function BookshelfCreatePage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <BookshelfCreateForm />
    </div>
  );
}
