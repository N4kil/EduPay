import { AlertCircle } from 'lucide-react';
import { Text } from './Text';

interface ErrorBlockProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
}

export function ErrorBlock({
  title = 'Oops, something went wrong',
  message = 'Failed to load data. Try refreshing the page.',
  onRetry,
}: ErrorBlockProps) {
  return (
    <div>
      <AlertCircle className="mb-3 size-10 text-red-500" />
      <Text variant="h3" className="mb-1 text-red-900">
        {title}
      </Text>
      <Text variant="body" className="max-w-md text-red-700">
        {message}
      </Text>

      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-5 cursor-pointer rounded-xl bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700"
        >
          Retry
        </button>
      )}
    </div>
  );
}
