import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import {
  MessageSquare,
  Paperclip,
  Settings,
  Bot,
  Settings as SettingsIcon,
  Zap,
  Activity,
  ShieldCheck,
  LayoutDashboard,
  X
} from 'lucide-react';
import clsx from 'clsx';
import type { LucideIcon } from 'lucide-react';

// Type definitions passed from Board
export type Priority = 'Urgent' | 'High' | 'Medium' | 'Low';

export interface Issue {
  id: string;
  title: string;
  projectId: string;
  priority: Priority;
  status: string;
  assignees: string[];
  comments: number;
  attachments: number;
  dueDate?: string;
  requiresApproval?: boolean;
  specLevel?: 'Standard' | 'Elite' | 'Critical';
}

const ROLE_ICONS: Record<string, LucideIcon> = {
  pm: Bot,
  spec: SettingsIcon,
  designer: Zap,
  frontend: LayoutDashboard,
  backend: Activity,
  qa: ShieldCheck,
};

const ROLE_COLORS: Record<string, string> = {
  pm: 'bg-slate-800 text-white',
  spec: 'bg-blue-900 text-blue-100',
  designer: 'bg-pink-900 text-pink-100',
  frontend: 'bg-indigo-900 text-indigo-100',
  backend: 'bg-amber-900 text-amber-100',
  qa: 'bg-emerald-900 text-emerald-100',
};

interface KanbanCardProps {
  issue: Issue;
  agents: any[];
  onClick: (id: string) => void;
}

export function KanbanCard({ issue, agents, onClick }: KanbanCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging
  } = useSortable({
    id: issue.id,
    data: {
      type: 'Issue',
      issue,
    }
  });

  const style = {
    transform: CSS.Translate.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
    zIndex: isDragging ? 1000 : 1,
  };

  const getPriorityStyles = (p: Priority) => {
    switch (p) {
      case 'Urgent': return 'text-red-500 bg-red-500/10 border-red-500/20 shadow-[0_0_10px_rgba(239,68,68,0.2)]';
      case 'High': return 'text-orange-500 bg-orange-500/10 border-orange-500/20';
      case 'Medium': return 'text-blue-500 bg-blue-500/10 border-blue-500/20';
      case 'Low': return 'text-[var(--text-secondary)] bg-[var(--bg-main)] border-[var(--border-color)]';
    }
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      onClick={() => onClick(issue.id)}
      className={clsx(
        "bg-[var(--bg-card)] border border-[var(--border-color)] rounded-[24px] p-5 shadow-sm hover:shadow-[0_20px_40px_rgba(0,0,0,0.15)] hover:border-gridge-accent/30 transition-all cursor-grab active:cursor-grabbing group relative overflow-hidden",
        isDragging && "ring-2 ring-gridge-accent ring-offset-2 ring-offset-black dark:ring-offset-[#070E1B]"
      )}
    >
      {/* Visual Indicator for SPEC */}
      <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-100 transition-opacity bg-gridge-accent/10 rounded-bl-2xl text-[8px] font-black text-gridge-accent flex items-center tracking-widest uppercase">
        <Settings size={10} className="mr-1" /> AI EVALUATED
      </div>

      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <span className="text-[10px] font-mono font-black text-gridge-accent/60 group-hover:text-gridge-accent transition-colors">
            {issue.id}
          </span>
          <div className="h-1.5 w-1.5 rounded-full bg-gridge-accent/30" />
          <span className={clsx(
            "text-[9px] font-black px-2 py-0.5 rounded-full border uppercase tracking-wider",
            getPriorityStyles(issue.priority)
          )}>
            {issue.priority}
          </span>
        </div>
      </div>

      <h4 className="text-[15px] font-bold text-[var(--text-primary)] leading-[1.5] mb-5 tracking-tight group-hover:text-gridge-accent transition-colors">
        {issue.title}
      </h4>

      <div className="flex items-center justify-between mt-auto pt-4 border-t border-[var(--border-color)]/30">
        <div className="flex items-center space-x-3 text-[var(--text-secondary)]">
          <div className="flex items-center text-[10px] font-bold space-x-1">
            <MessageSquare size={12} className="opacity-50" />
            <span>{issue.comments}</span>
          </div>
          <div className="flex items-center text-[10px] font-bold space-x-1">
            <Paperclip size={12} className="opacity-50" />
            <span>{issue.attachments}</span>
          </div>
        </div>

        <div className="flex -space-x-1 relative">
          {issue.assignees.map((role, idx) => {
            const Icon = ROLE_ICONS[role] || Bot;
            const agent = agents.find(a => a.role === role);
            const isActive = agent?.isHired;
            return (
              <div
                key={role}
                className={clsx(
                  "w-7 h-7 rounded-full border-2 border-[var(--bg-card)] flex items-center justify-center text-white shadow-lg transition-transform hover:scale-110",
                  isActive ? ROLE_COLORS[role] || 'bg-slate-700' : 'bg-slate-300 dark:bg-slate-800 opacity-20 grayscale border-dashed'
                )}
                style={{ zIndex: 10 - idx }}
              >
                <Icon size={14} />
                {!isActive && <div className="absolute inset-0 flex items-center justify-center"><X size={8} className="text-white opacity-80" /></div>}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
