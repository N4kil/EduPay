import Link from 'next/link';
import { Bell, Menu, Settings, UserRound } from 'lucide-react';

export default function Header({ onToggleSidebar }: { onToggleSidebar: () => void }) {
  return (
    <header className="glass-shell flex h-20 w-full items-center justify-between rounded-2xl px-5">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onToggleSidebar}
          aria-label="Toggle menu"
          className="glass-item flex size-10 cursor-pointer items-center justify-center text-white"
        >
          <Menu className="size-5" />
        </button>

        <Link href="/" className="text-xl font-bold text-white">
          Edu<span className="text-white/70">Pay</span>
        </Link>
      </div>

      <div className="flex items-center gap-2">
        <Link
          href="/notifications"
          aria-label="Notifications"
          className="flex size-12 items-center justify-center rounded-full text-white transition hover:bg-white/15"
        >
          <Bell className="size-6" />
        </Link>

        <Link
          href="/settings"
          aria-label="Settings"
          className="flex size-12 items-center justify-center rounded-full text-white transition hover:bg-white/15"
        >
          <Settings className="size-6" />
        </Link>

        <Link
          href="/profile"
          aria-label="Profile"
          className="glass-item flex size-12 items-center justify-center rounded-full text-white"
        >
          <UserRound className="size-6" />
        </Link>
      </div>
    </header>
  );
}
