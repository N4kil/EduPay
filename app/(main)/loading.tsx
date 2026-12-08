import { Spinner } from '@/shared/ui/Spiner';
import { Text } from '@/shared/ui/Text';

export default function Loading() {
  return (
    <div className="flex h-full min-h-[300px] flex-col items-center justify-center gap-3">
      <Spinner className="size-10" />
      <Text variant="caption">Loading data</Text>
    </div>
  );
}
