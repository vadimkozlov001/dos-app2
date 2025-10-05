'use client';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen bg-dark flex items-center justify-center p-4">
      <div className="max-w-md w-full text-center">
        <h2 className="text-h3 font-bold text-white mb-4">Что-то пошло не так!</h2>
        <p className="text-dark-500 mb-6">{error.message}</p>
        <button
          onClick={() => reset()}
          className="px-6 py-3 bg-gold text-dark rounded-lg font-semibold hover:bg-gold-600 transition-colors"
        >
          Попробовать снова
        </button>
      </div>
    </div>
  );
}
