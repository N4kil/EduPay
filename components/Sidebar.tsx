'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { UserRound, House, CalendarDays, Users, BookOpen, MessageSquare, CreditCard } from 'lucide-react';
import { Text } from '@/shared/ui/Text';
import { useSession } from 'next-auth/react';


const menuItems = [
  { title: 'Home', path: '/', icon: House },
  { title: 'Schedule', path: '/schedule', icon: CalendarDays },
  { title: 'Conferences', path: '/conferences', icon: Users },
  { title: 'Payments', path: '/payments', icon: CreditCard },
  { title: 'Materials', path: '/resources', icon: BookOpen },
  { title: 'Message', path: '/messages', icon: MessageSquare },
  { title: 'Profile', path: '/profile', icon: UserRound },
];

export default function Sidebar({ isExpand }: { isExpand: boolean }) {
  const pathname = usePathname();
  const session = useSession()

  return (
    <aside className={`glass-shell shrink-0 overflow-hidden rounded-2xl p-4 transition-[width] ${isExpand ? 'w-64' : 'w-20'}`}>
      <ul className="flex h-full flex-col gap-2">
        {menuItems.map(({ title, path, icon: Icon }) => (
          <li key={path} className={path === '/profile' ? 'mt-auto' : undefined}>
            <Link
              href={path}
              title={isExpand ? undefined : title}
              className={`flex h-11 items-center gap-3 rounded-xl px-3 ${
                pathname === path
                  ? 'bg-white/30 ring-1 ring-inset ring-white/45'
                  : path === '/profile'
                    ? 'bg-white/20 ring-1 ring-inset ring-white/25 hover:bg-white/30'
                    : 'hover:bg-white/10'
              }`}
            >
              <Icon className="size-5 shrink-0 text-white" />
              {isExpand && (
                <Text variant="menu" className="whitespace-nowrap">
                  {title}
                </Text>
              )}
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}
