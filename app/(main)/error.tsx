'use client';

import { useEffect } from 'react';
import { ErrorBlock } from '@/shared/ui/ErrorBlock';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex h-full min-h-[300px] items-center justify-center">
      <ErrorBlock
        title="Error loading page"
        message={error.message || 'An unexpected error occurred.'}
        onRetry={reset}
      />
    </div>
  );
}
