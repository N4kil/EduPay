import Link from 'next/link';
import { House, CalendarDays, Users, BookOpen, MessageSquare, CreditCard } from 'lucide-react';
import { Text } from '@/shared/ui/Text';

const menuItems = [
  { title: 'Home', path: '/', icon: House },
  { title: 'Schedule', path: '/schedule', icon: CalendarDays },
  { title: 'Conferences', path: '/conferences', icon: Users },
  { title: 'Payments', path: '/payments', icon: CreditCard },
  { title: 'Study materials', path: '/resources', icon: BookOpen },
  { title: 'Message', path: '/messages', icon: MessageSquare },
];

export default function Sidebar({ isExpand }: { isExpand: boolean }) {
  return (
    <aside
      className={`shrink-0 bg-[image:var(--primary)] transition-all duration-300 ease-in-out ${
        isExpand ? 'w-64' : 'w-20'
      }`}
    >
      <nav className="p-7">
        <ul className="flex flex-col gap-y-8">
          {menuItems.map(({ title, path, icon: Icon }) => (
            <li key={path}>
              <Link
                href={path}
                title={!isExpand ? title : undefined}
                className="flex items-center gap-x-4 transition hover:opacity-80"
              >
                <Icon className="size-5 shrink-0 text-white" />
                <Text
                  as="span"
                  variant="menu"
                  className={`overflow-hidden whitespace-nowrap transition-all duration-300 ${
                    isExpand ? 'w-auto opacity-100' : 'w-0 opacity-0'
                  }`}
                >
                  {title}
                </Text>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
