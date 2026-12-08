import Link from 'next/link';
import { UserRound, Menu } from 'lucide-react';

export default function Header({ onToggleSidebar }: { onToggleSidebar: () => void }) {
  return (
    <header className="relative z-10 flex h-16 items-center justify-between bg-[var(--background)] px-5 shadow-[0_0_10px_var(--foreground)]">
      <div className="flex items-center gap-x-4">
        <button
          type="button"
          onClick={onToggleSidebar}
          aria-label="Toggle menu"
          className="flex size-10 cursor-pointer items-center justify-center rounded-xl transition hover:bg-black/5 active:scale-90"
        >
          <Menu className="size-6 text-blue-600" />
        </button>

        <Link
          href="/"
          className="inline-block w-3xs bg-[image:var(--primary)] bg-clip-text text-[26px] font-extrabold italic tracking-[-0.5px] text-transparent"
        >
          EduPay
        </Link>
      </div>

      <Link
        href="/profile"
        aria-label="Profile"
        className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#d3d3d3]"
      >
        <UserRound className="size-5" />
      </Link>
    </header>
  );
}
