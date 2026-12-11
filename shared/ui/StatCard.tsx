import { Text } from './Text';

export function StatCard({
  title,
  value,
  className = '',
}: {
  title: string;
  value: string | number;
  className?: string;
}) {
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-2">
      <Text variant="body" className="font-medium text-neutral-800">
        {title}
      </Text>
      <div className={`glass-kpi flex h-28 items-center rounded-xl px-5 ${className}`}>
        <Text variant="metric">{value}</Text>
      </div>
    </div>
  );
}
