import { RefreshCw, Play, Clock, Zap, CheckCircle2, Plus } from 'lucide-react';
import { Button } from '../components/ui/Button';
import clsx from 'clsx';

export default function Routines() {
  const ROUTINES = [
    { title: 'Daily DB Backup', schedule: 'Every 24h', lastRun: '2h ago', status: 'Success', icon: <CheckCircle2 size={16} className="text-gridge-success" /> },
    { title: 'E2E Test Suite', schedule: 'On PR Merge', lastRun: '5h ago', status: 'Failed', icon: <Zap size={16} className="text-red-500" /> },
    { title: 'API Documentation Sync', schedule: 'Every 6h', lastRun: '1h ago', status: 'Active', icon: <RefreshCw size={16} className="text-blue-500 animate-spin-slow" /> },
  ];

  return (
    <div className="flex flex-col h-full bg-[#fafafa] dark:bg-[#070E1B] font-sans">
      <div className="px-8 py-6 border-b border-[var(--border-color)] bg-[var(--bg-card)]/50 backdrop-blur-md flex items-center justify-between">
        <div>
           <h1 className="text-xl font-black tracking-tighter uppercase text-[var(--text-primary)]">ROUTINES</h1>
           <p className="text-[10px] font-black text-amber-500 uppercase tracking-widest mt-0.5 flex items-center">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mr-2 shadow-[0_0_8px_rgba(245,158,11,0.5)]"></span>
              BETA ORCHESTRATION ENGINE
           </p>
        </div>
        <Button className="text-[10px] font-black uppercase tracking-widest h-9">
           <Plus size={14} className="mr-1" /> New Routine
        </Button>
      </div>

      <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
        <div className="max-w-4xl mx-auto space-y-6">
          {ROUTINES.map(routine => (
            <div key={routine.title} className="p-6 rounded-[24px] border border-[var(--border-color)] bg-[var(--bg-card)] hover:shadow-xl hover:-translate-y-1 transition-all group flex items-center justify-between">
              <div className="flex items-center space-x-5">
                 <div className="w-12 h-12 rounded-2xl bg-[var(--bg-panel)] border border-[var(--border-color)] flex items-center justify-center text-gridge-accent group-hover:bg-gridge-accent/5 transition-colors">
                    {routine.icon}
                 </div>
                 <div>
                    <h3 className="text-sm font-black text-[var(--text-primary)] uppercase mb-1">{routine.title}</h3>
                    <div className="flex items-center space-x-3 text-[10px] font-bold text-[var(--text-secondary)]">
                       <span className="flex items-center lowercase tracking-widest"><Clock size={10} className="mr-1" /> {routine.schedule}</span>
                       <span className="w-1 h-1 rounded-full bg-[var(--border-color)]" />
                       <span className="uppercase tracking-[0.1em]">Last run: {routine.lastRun}</span>
                    </div>
                 </div>
              </div>
              <div className="flex items-center space-x-3">
                 <span className={clsx(
                    "px-2 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border",
                    routine.status === 'Success' ? "bg-gridge-success/5 border-gridge-success/20 text-gridge-success" :
                    routine.status === 'Failed' ? "bg-red-500/5 border-red-500/20 text-red-500" :
                    "bg-blue-500/5 border-blue-500/20 text-blue-500"
                 )}>
                    {routine.status}
                 </span>
                 <button className="p-2 hover:bg-black/5 dark:hover:bg-white/5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                    <Play size={14} className="text-gridge-accent" />
                 </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
