import { Mail, Search } from 'lucide-react';

export default function Inbox() {
  const MESSAGES = [
    { id: 1, sender: 'PM AI', subject: 'Requirement Analysis for GRG-042', preview: 'The initial analysis for the KakaoPay integration is complete. Please review the...', time: '12:45 PM', unread: true },
    { id: 2, sender: 'System Control', subject: 'Weekly Credit Report', preview: 'Your AI orchestration credits for this week have been refreshed. Total available: $50.00', time: '10:30 AM', unread: false },
    { id: 3, sender: 'Frontend AI', subject: 'PR #14: Login Component Refactor', preview: 'I have finished the refactoring of the login component using the new design tokens...', time: 'Yesterday', unread: false },
  ];

  return (
    <div className="flex h-full bg-[#fafafa] dark:bg-[#070E1B] font-sans">
      {/* List Panel */}
      <div className="w-[400px] border-r border-[var(--border-color)] flex flex-col bg-[var(--bg-card)]/30">
        <div className="p-6 border-b border-[var(--border-color)] bg-[var(--bg-card)]">
          <h1 className="text-xl font-black tracking-tighter uppercase mb-4">INBOX</h1>
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]" />
            <input type="text" placeholder="Search mail..." className="w-full pl-9 pr-4 py-2 text-xs font-medium bg-[var(--bg-panel)] border border-[var(--border-color)] rounded-full outline-none" />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto divide-y divide-[var(--border-color)] custom-scrollbar">
          {MESSAGES.map(msg => (
            <div key={msg.id} className={clsx("p-5 cursor-pointer hover:bg-black/5 dark:hover:bg-white/5 transition-all relative group", msg.unread && "bg-gridge-accent/5")}>
              {msg.unread && <div className="absolute left-0 top-0 bottom-0 w-1 bg-gridge-accent" />}
              <div className="flex justify-between items-start mb-1">
                <span className={clsx("text-xs font-black uppercase tracking-widest", msg.unread ? "text-gridge-accent" : "text-[var(--text-primary)]")}>{msg.sender}</span>
                <span className="text-[10px] text-[var(--text-secondary)] font-bold">{msg.time}</span>
              </div>
              <h4 className={clsx("text-sm mb-1 line-clamp-1 tracking-tight", msg.unread ? "font-black" : "font-bold")}>{msg.subject}</h4>
              <p className="text-xs text-[var(--text-secondary)] line-clamp-2 leading-relaxed opacity-70">{msg.preview}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Detail Panel */}
      <div className="flex-1 flex flex-col items-center justify-center p-12 text-center">
        <div className="w-20 h-20 rounded-[32px] bg-[var(--bg-panel)] border border-[var(--border-color)] flex items-center justify-center mb-6 text-gridge-accent/30 scale-125">
          <Mail size={40} />
        </div>
        <h2 className="text-xl font-black tracking-tight text-[var(--text-primary)] mb-2 uppercase">Your Orchestration Inbox</h2>
        <p className="max-w-md text-sm text-[var(--text-secondary)] opacity-60 leading-relaxed font-medium">
          Select a message from the sidebar to view the full AI agent communication logs and system notifications.
        </p>
      </div>
    </div>
  );
}

import clsx from 'clsx';
