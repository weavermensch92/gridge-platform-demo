import { type ReactNode } from 'react';
import Sidebar from './Sidebar';

export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-screen w-full bg-[var(--bg-main)] text-[var(--text-primary)] font-sans overflow-hidden">
      <Sidebar />
      <main className="flex-1 flex flex-col h-full relative overflow-hidden">
        {children}
      </main>
    </div>
  );
}
