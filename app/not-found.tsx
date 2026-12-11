import Link from 'next/link';
import { Text } from '@/shared/ui/Text';

const NotFound = () => (
  <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-4">
    <Text variant="not_found" className="flex items-center gap-2 font-extrabold text-white">
      <span>4</span>

      <span className="inline-block animate-spin leading-none select-none [animation-duration:6s]">
        {'\u2298'}
      </span>

      <span>4</span>
    </Text>

    <Text variant="body" className="font-medium">
      Not found
    </Text>

    <Link
      href="/"
      className="mt-2 inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-white/45 bg-white/22 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(6,78,59,0.22),inset_0_1px_0_rgba(255,255,255,0.55)] backdrop-blur-xl transition hover:scale-105 hover:bg-white/32 active:scale-95"
    >
      Home ⇨
    </Link>
  </div>
);

export default NotFound;
