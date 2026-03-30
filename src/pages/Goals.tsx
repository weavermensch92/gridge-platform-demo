import { Target, TrendingUp, Cpu, MonitorSmartphone, Bot } from 'lucide-react';
import clsx from 'clsx';

export default function Goals() {
  const GOALS = [
    { title: 'Reduce API Latency', progress: 75, status: 'On Track', color: 'bg-emerald-500' },
    { title: 'E2E Coverage > 90%', progress: 42, status: 'In Progress', color: 'bg-indigo-500' },
    { title: 'Checkout UX Revamp', progress: 95, status: 'Near Completion', color: 'bg-amber-500' },
  ];

  return (
    <div className="flex flex-col h-full bg-[#fafafa] dark:bg-[#070E1B] font-sans">
      <div className="px-8 py-6 border-b border-[var(--border-color)] bg-[var(--bg-card)]/50 backdrop-blur-md flex items-center justify-between">
        <div className="flex items-center space-x-4">
           <Target className="text-gridge-accent" size={24} />
           <div>
              <h1 className="text-xl font-black tracking-tighter uppercase text-[var(--text-primary)]">GOALS</h1>
              <p className="text-[10px] font-black text-[var(--text-secondary)] uppercase tracking-widest mt-0.5 tracking-[0.2em]">Strategy & Alignment</p>
           </div>
        </div>
        <div className="flex bg-[var(--bg-panel)] p-1 rounded-lg border border-[var(--border-color)] shadow-inner">
           {['Quarterly', 'Team', 'Project'].map(tab => (
             <button key={tab} className={clsx("px-4 py-1.5 text-[10px] font-black uppercase tracking-widest rounded-md", tab === 'Project' ? "bg-[var(--bg-card)] shadow-sm text-gridge-accent" : "text-[var(--text-secondary)]")}>{tab}</button>
           ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-10 custom-scrollbar">
        <div className="max-w-5xl mx-auto space-y-12">
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {GOALS.map(goal => (
                <div key={goal.title} className="p-8 rounded-[32px] border border-[var(--border-color)] bg-[var(--bg-card)] hover:shadow-2xl hover:border-gridge-accent/20 transition-all flex flex-col justify-between group">
                   <h3 className="text-lg font-black text-[var(--text-primary)] uppercase mb-6 tracking-tight leading-tight">{goal.title}</h3>
                   <div className="space-y-4">
                      <div className="flex justify-between items-end">
                         <span className="text-[10px] font-black uppercase tracking-widest text-[var(--text-secondary)]">{goal.status}</span>
                         <span className="text-2xl font-black tracking-tighter text-[var(--text-primary)]">{goal.progress}%</span>
                      </div>
                      <div className="w-full h-2 bg-[var(--bg-panel)] rounded-full overflow-hidden shadow-inner">
                         <div className={clsx("h-full rounded-full transition-all duration-1000 group-hover:shadow-[0_0_15px_rgba(59,130,246,0.3)]", goal.color)} style={{ width: `${goal.progress}%` }} />
                      </div>
                   </div>
                </div>
              ))}
           </div>

           <div className="bg-[var(--bg-card)]/50 rounded-[40px] border border-[var(--border-color)] p-10 backdrop-blur-sm relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-64 h-64 bg-gridge-accent/5 blur-[80px] rounded-full -mr-32 -mt-32" />
              <div className="flex items-center justify-between mb-8">
                 <h2 className="text-xs font-black uppercase tracking-[0.3em] text-gridge-accent">AI Allocation Roadmap</h2>
                 <TrendingUp size={16} className="text-gridge-accent opacity-50" />
              </div>
              <div className="flex justify-between items-center bg-[var(--bg-panel)] rounded-3xl p-8 border border-[var(--border-color)]/50 hover:border-gridge-accent/30 transition-all">
                 <div className="flex -space-x-3">
                    {[Bot, MonitorSmartphone, Cpu].map((I, i) => (
                      <div key={i} className="w-12 h-12 rounded-2xl bg-[#0f172a] border-4 border-[var(--bg-card)] flex items-center justify-center text-white shadow-xl hover:-translate-y-2 transition-transform"><I size={20} /></div>
                    ))}
                 </div>
                 <div className="text-right">
                    <p className="text-[10px] font-black text-[var(--text-secondary)] uppercase tracking-widest mb-1">Estimated Completion</p>
                    <p className="text-xl font-black text-[var(--text-primary)]">OCT 14, 2026</p>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
