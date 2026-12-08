export function Spinner({ className = 'size-8' }: { className?: string }) {
  return (
    <div
      role="status"
      aria-label="Loading"
      className={`animate-spin rounded-full border-4 border-sky-200 border-t-sky-600 ${className}`}
    />
  );
}
