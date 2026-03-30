import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { Plus } from 'lucide-react';
import clsx from 'clsx';
import { KanbanCard, type Issue } from './KanbanCard';

interface KanbanColumnProps {
  id: string;
  title: string;
  issues: Issue[];
  agents: any[];
  onCardClick: (id: string) => void;
  onAddIssue?: (status: string) => void;
}

export function KanbanColumn({ id, title, issues, agents, onCardClick, onAddIssue }: KanbanColumnProps) {
  const { setNodeRef, isOver } = useDroppable({
    id: id,
  });

  return (
    <div className="w-[320px] h-full flex flex-col group/column">
      {/* Column Header */}
      <div className="flex items-center justify-between mb-6 px-4">
        <div className="flex items-center gap-3">
          <h3 className={clsx(
            "text-xs font-black uppercase tracking-[0.2em] transition-colors",
            isOver ? "text-gridge-accent" : "text-[var(--text-secondary)] group-hover/column:text-[var(--text-primary)]"
          )}>
            {title}
          </h3>
          <div className="w-5 h-5 flex items-center justify-center rounded-full bg-[var(--bg-panel)] border border-[var(--border-color)] text-[10px] font-black text-[var(--text-secondary)] shadow-inner">
            {issues.length}
          </div>
        </div>
      </div>

      {/* Drop Target Area */}
      <div 
        ref={setNodeRef}
        className={clsx(
          "flex-1 overflow-y-auto space-y-4 custom-scrollbar pb-6 px-1 transition-colors rounded-[32px] p-2",
          isOver ? "bg-gridge-accent/5 ring-2 ring-gridge-accent/20 ring-inset" : "bg-transparent"
        )}
      >
        <SortableContext 
          items={issues.map(i => i.id)} 
          strategy={verticalListSortingStrategy}
        >
          {issues.map((issue) => (
            <KanbanCard 
              key={issue.id} 
              issue={issue} 
              agents={agents} 
              onClick={onCardClick} 
            />
          ))}
        </SortableContext>
        
        {/* Empty State / Add Task Button */}
        <button 
          onClick={() => onAddIssue?.(id)}
          className={clsx(
            "w-full h-14 flex items-center justify-center border-2 border-dashed rounded-[24px] transition-all",
            issues.length === 0 
              ? "border-gridge-accent/30 bg-gridge-accent/5 text-gridge-accent hover:border-gridge-accent hover:bg-gridge-accent/10" 
              : "border-[var(--border-color)]/50 text-[var(--text-secondary)] hover:border-gridge-accent/50 hover:text-gridge-accent"
          )}
        >
          <Plus size={16} className="mr-2" /> 
          <span className="text-[10px] font-black uppercase tracking-widest">Add Ticket</span>
        </button>
      </div>
    </div>
  );
}
