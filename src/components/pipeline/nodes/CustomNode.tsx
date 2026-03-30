import { Handle, Position, type NodeProps, type Node } from '@xyflow/react';
import { 
  CheckCircle2,
  AlertCircle,
  Clock,
  ExternalLink
} from 'lucide-react';
import clsx from 'clsx';
import type { PipelineNode, PipelineTask } from '../../../types/pipeline';

// ─── AGENT NODE (PARENT) ──────────────────────────────────
export function AgentNode({ data }: NodeProps<Node<PipelineNode>>) {
  const { title, subtitle, status, progress, icon, archiveRef, skills } = data;
  
  const statusStyles = {
    done:    'border-green-500/50 shadow-[0_0_15px_rgba(34,197,94,0.1)]',
    hitl:    'border-amber-500 shadow-[0_0_20px_rgba(245,158,11,0.2)] animate-pulse',
    active:  'border-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.2)]',
    pending: 'border-[#1E3A5F] opacity-60',
  }[status];

  const headerBg = {
    done:    'bg-green-500/10',
    hitl:    'bg-amber-500/10',
    active:  'bg-blue-500/10',
    pending: 'bg-slate-500/5',
  }[status];

  return (
    <div className={clsx(
      "w-[220px] bg-[#0D1525] rounded-2xl border-2 overflow-hidden transition-all duration-300",
      statusStyles,
      "hover:scale-[1.02] active:scale-95"
    )}>
      {/* Input Handle */}
      <Handle 
        type="target" 
        position={Position.Left} 
        className="w-3 h-3 bg-blue-500 border-2 border-[#0D1525] !-left-1.5"
      />
      
      {/* Node Header (n8n Style) */}
      <div className={clsx("px-4 py-3 border-b border-[#1E3A5F]/30 flex items-center gap-3", headerBg)}>
        <div className="w-8 h-8 rounded-lg bg-[#112240] border border-[#1E3A5F] flex items-center justify-center text-lg shadow-inner">
           {icon || '🤖'}
        </div>
        <div className="flex flex-col min-w-0">
           <span className="text-[13px] font-black text-white tracking-tight truncate uppercase italic">{title}</span>
           <div className="flex items-center gap-1.5 mt-0.5">
             <div className={clsx(
               "w-1.5 h-1.5 rounded-full",
               status === 'done' ? 'bg-green-500' : 
               status === 'hitl' ? 'bg-amber-500 animate-pulse' : 
               status === 'active' ? 'bg-blue-500' : 'bg-slate-500'
             )} />
             <span className="text-[9px] font-bold text-[#64748B] uppercase tracking-widest">{status}</span>
           </div>
        </div>
      </div>

      {/* Node Content */}
      <div className="px-4 py-4 space-y-3">
         <p className="text-[11px] text-slate-400 font-medium leading-relaxed">{subtitle}</p>
         
         <div className="space-y-2">
            <div className="flex items-center justify-between text-[9px] font-black text-slate-500 uppercase tracking-widest">
               <span>Orchestration</span>
               <span>{progress}%</span>
            </div>
            <div className="h-1.5 bg-[#1E3A5F]/50 rounded-full overflow-hidden">
               <div 
                 className={clsx(
                   "h-full rounded-full transition-all duration-1000",
                   status === 'done' ? 'bg-green-500' : 'bg-blue-500'
                 )} 
                 style={{ width: `${progress}%` }}
               />
            </div>
         </div>

         {/* Meta Badges */}
         <div className="flex flex-wrap gap-1.5 pt-1">
            {archiveRef && (
              <span className="px-2 py-0.5 bg-teal-500/10 text-teal-400 border border-teal-500/20 rounded-md text-[8px] font-black uppercase tracking-tighter flex items-center">
                 <ExternalLink size={8} className="mr-1" /> {archiveRef}
              </span>
            )}
            {skills && skills.length > 0 && (
              <span className="px-2 py-0.5 bg-purple-500/10 text-purple-400 border border-purple-500/20 rounded-md text-[8px] font-black uppercase tracking-tighter">
                 ⚡ SKILL ×{skills.length}
              </span>
            )}
         </div>
      </div>

      {/* Output Handle */}
      <Handle 
        type="source" 
        position={Position.Right} 
        className="w-3 h-3 bg-blue-500 border-2 border-[#0D1525] !-right-1.5"
      />
    </div>
  );
}

// ─── TASK NODE (CHILD) ──────────────────────────────────
export function TaskNode({ data }: NodeProps<Node<PipelineTask>>) {
  const { name, desc, status, isHITL } = data;

  return (
    <div className={clsx(
      "w-[180px] bg-[#0D1525]/80 backdrop-blur-md rounded-xl border border-[#1E3A5F] p-3 transition-all",
      status === 'done' ? 'opacity-80' : 'opacity-100 shadow-lg',
      isHITL && 'border-amber-500/50 bg-amber-500/5 shadow-[0_0_15px_rgba(245,158,11,0.05)]'
    )}>
       <Handle 
        type="target" 
        position={Position.Left} 
        className="w-2 h-2 bg-slate-500 border border-[#0D1525] !-left-1"
      />

       <div className="flex items-start gap-2.5">
          <div className="mt-0.5">
             {status === 'done' ? <CheckCircle2 size={12} className="text-green-500" /> : 
              status === 'hitl' ? <AlertCircle size={12} className="text-amber-500 animate-pulse" /> : 
              status === 'active' ? <Clock size={12} className="text-blue-500 animate-spin-slow" /> : 
              <div className="w-3 h-3 rounded-full border border-slate-700" />}
          </div>
          <div className="flex-1 min-w-0">
             <div className={clsx(
               "text-[11px] font-bold truncate",
               status === 'done' ? 'text-slate-400' : 'text-slate-100',
               isHITL && 'text-amber-400'
             )}>
                {name}
             </div>
             <p className="text-[9px] text-slate-500 mt-0.5 leading-tight">{desc}</p>
          </div>
       </div>

       {isHITL && (
         <div className="mt-2 text-[8px] font-black text-amber-500 uppercase tracking-widest text-right">
            Approval Required
         </div>
       )}

       <Handle 
        type="source" 
        position={Position.Right} 
        className="w-2 h-2 bg-slate-500 border border-[#0D1525] !-right-1"
      />
    </div>
  );
}
