'use client';

import { useState, type ReactNode } from 'react';
import Header from './Header';
import Sidebar from './Sidebar';

export default function AppShell({ children }: { children: ReactNode }) {
  const [isExpand, setIsExpand] = useState(false);

  return (
    <div className="flex h-[calc(100dvh-64px)] flex-col gap-5">
      <Header onToggleSidebar={() => setIsExpand((prev) => !prev)} />
      <div className="flex min-h-0 min-w-0 flex-1 items-stretch gap-5">
        <Sidebar isExpand={isExpand} />
        <main className="min-h-0 min-w-0 flex-1 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}
