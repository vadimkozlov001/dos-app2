import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-dark flex items-center justify-center p-4">
      <div className="max-w-md w-full text-center">
        <h1 className="text-h1 font-bold text-gold mb-4">404</h1>
        <h2 className="text-h3 font-bold text-white mb-4">Страница не найдена</h2>
        <p className="text-dark-500 mb-6">
          К сожалению, запрашиваемая страница не существует.
        </p>
        <Link
          href="/"
          className="inline-block px-6 py-3 bg-gold text-dark rounded-lg font-semibold hover:bg-gold-600 transition-colors"
        >
          На главную
        </Link>
      </div>
    </div>
  );
}
