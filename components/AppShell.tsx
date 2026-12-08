'use client';

import { useState, type ReactNode } from 'react';
import Header from './Header';
import Sidebar from './Sidebar';

export default function AppShell({ children }: { children: ReactNode }) {
  const [isExpand, setIsExpand] = useState(false);

  return (
    <div className="flex min-h-screen flex-col">
      <Header onToggleSidebar={() => setIsExpand((prev) => !prev)} />
      <div className="flex flex-1">
        <Sidebar isExpand={isExpand} />
        <main className="flex-1">{children}</main>
      </div>
    </div>
  );
}
