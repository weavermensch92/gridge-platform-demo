import { Search, FolderRoot, Archive as ArchiveIcon, Clock, ChevronRight, Filter } from 'lucide-react';
import { Button } from '../components/ui/Button';

export default function Archive() {
  const SKILLS = [
    { title: 'Payment Integration', tag: 'Fintech', version: 'v1.4.2', date: '2 days ago' },
    { title: 'JWT Authentication', tag: 'Security', version: 'v2.1.0', date: '1 week ago' },
    { title: 'Responsive Table UI', tag: 'Frontend', version: 'v0.9.5', date: '3 weeks ago' },
    { title: 'DB Migration Script', tag: 'Backend', version: 'v3.2.1', date: '1 month ago' },
  ];

  return (
    <div className="flex flex-col h-full bg-[#fafafa] dark:bg-[#070E1A] font-sans">
      {/* Header */}
      <div className="px-8 py-6 border-b border-[var(--border-color)] bg-[var(--bg-card)]/50 backdrop-blur-md flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <ArchiveIcon className="text-gridge-accent" size={24} />
          <div>
            <h1 className="text-xl font-black tracking-tighter text-[var(--text-primary)] uppercase">SKILL ARCHIVE</h1>
            <p className="text-[10px] font-black text-[var(--text-secondary)] uppercase tracking-widest mt-0.5">Reusable AI-generated Assets</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-3">
          <div className="relative">
             <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]" />
             <input 
               type="text" 
               placeholder="Search archived skills..." 
               className="pl-9 pr-4 py-2 text-xs font-medium bg-[var(--bg-panel)] border border-[var(--border-color)] rounded-full outline-none focus:border-gridge-accent w-64"
             />
          </div>
          <Button variant="outline" className="text-[10px] font-black uppercase tracking-widest h-9">
             <Filter size={14} className="mr-2" /> Filter
          </Button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
        <div className="max-w-4xl mx-auto space-y-8">
          
          {/* Main Folders */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {['Code Assets', 'Design Systems', 'Spec Documents'].map(folder => (
              <div key={folder} className="p-6 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer group">
                <FolderRoot size={32} className="text-gridge-accent mb-4 opacity-80 group-hover:scale-110 transition-transform" />
                <h3 className="font-black text-[var(--text-primary)] uppercase tracking-tight mb-1">{folder}</h3>
                <p className="text-xs text-[var(--text-secondary)]">24 items stored</p>
              </div>
            ))}
          </div>

          {/* Recent items list */}
          <div className="bg-[var(--bg-card)] rounded-3xl border border-[var(--border-color)] overflow-hidden shadow-sm">
            <div className="px-6 py-4 border-b border-[var(--border-color)] bg-[var(--bg-panel)]">
               <h2 className="text-xs font-black uppercase tracking-widest text-[var(--text-primary)]">Recently Archived Skills</h2>
            </div>
            <div className="divide-y divide-[var(--border-color)]">
              {SKILLS.map(skill => (
                <div key={skill.title} className="px-6 py-4 flex items-center justify-between hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer group">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 rounded-xl bg-[var(--bg-panel)] flex items-center justify-center text-gridge-accent">
                       <Clock size={18} />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-[var(--text-primary)] group-hover:text-gridge-accent transition-colors">{skill.title}</h4>
                      <div className="flex items-center space-x-2 mt-1">
                        <span className="text-[10px] bg-indigo-500/10 text-indigo-500 px-1.5 py-0.5 rounded border border-indigo-500/20 font-bold">{skill.tag}</span>
                        <span className="text-[10px] text-[var(--text-secondary)] font-medium">Version {skill.version}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center text-[var(--text-secondary)] text-xs font-medium">
                    {skill.date}
                    <ChevronRight size={16} className="ml-4 opacity-0 group-hover:opacity-100 transition-all translate-x-[-10px] group-hover:translate-x-0" />
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
