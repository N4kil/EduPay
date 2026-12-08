import { Text } from './Text';

export function StatCard({ title, value }: { title: string; value: string | number }) {
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-2">
      <Text variant="body" className="font-medium text-neutral-800">
        {title}
      </Text>
      <div className="flex h-28 items-center rounded-xl [background:var(--primary)] px-5 shadow-md">
        <Text variant="metric">{value}</Text>
      </div>
    </div>
  );
}
