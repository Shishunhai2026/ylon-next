import Button from '@/components/ui/Button';

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-gray-50">
      <div className="text-center px-4">
        <div className="font-display text-8xl font-bold text-navy mb-4">
          404
        </div>
        <h1 className="font-display text-2xl font-bold text-navy mb-2">
          Страница не найдена
        </h1>
        <p className="text-gray-500 mb-8">
          Возможно, страница была перемещена или удалена.
        </p>
        <Button variant="primary" href="/">
          На главную
        </Button>
      </div>
    </div>
  );
}
