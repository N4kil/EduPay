import Link from 'next/link';
import { Text } from '@/shared/ui/Text';

const gradientText = 'bg-[image:var(--primary)] bg-clip-text !text-transparent';

const NotFound = () => (
  <div className="min-h-screen px-4 flex flex-col items-center justify-center gap-4 bg-[var(--background)]">
    <Text variant="not_found" className="flex items-center gap-2">
      <span className={gradientText}>4</span>

      <span className={`inline-block leading-none select-none animate-spin [animation-duration:6s] ${gradientText}`}>
        {'\u2298'}
      </span>

      <span className={gradientText}>4</span>
    </Text>

    <Text variant="body" className={gradientText}>
      Not found
    </Text>

    <Link
      href="/"
      className="mt-2 inline-flex items-center justify-center gap-1.5 px-4 py-2 text-sm font-medium rounded-lg bg-blue-600 text-white transition cursor-pointer hover:bg-blue-700 hover:scale-105 active:scale-95"
    >
      Home ⇨
    </Link>

  </div>
);

export default NotFound;
