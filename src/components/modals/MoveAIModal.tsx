import { 
  CheckCircle2, 
  ArrowRight, 
  X, 
  AlertCircle, 
  Zap,
  Info
} from 'lucide-react';

interface MoveAIModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (action: 'finish' | 'as-is') => void;
  issueId: string;
  targetStatus: string;
}

export default function MoveAIModal({ isOpen, onClose, onConfirm, issueId, targetStatus }: MoveAIModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[600] flex items-center justify-center p-6 bg-black/60 backdrop-blur-3xl animate-in fade-in duration-300">
      <div className="bg-[var(--bg-card)] w-full max-w-lg rounded-[40px] shadow-[0_40px_120px_rgba(0,0,0,0.6)] border border-[var(--border-color)] overflow-hidden relative group">
        
        {/* Decorative Background Element */}
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-gridge-accent/10 blur-[100px] rounded-full pointer-events-none group-hover:bg-gridge-accent/15 transition-all duration-1000" />
        
        {/* Modal Header */}
        <div className="px-10 py-8 border-b border-[var(--border-color)]/50 flex justify-between items-start relative z-10">
          <div className="flex flex-col">
            <div className="flex items-center space-x-3 mb-2">
               <div className="p-2 bg-gridge-accent/10 rounded-xl text-gridge-accent">
                 <Zap size={20} />
               </div>
               <h2 className="text-2xl font-black tracking-tight text-[var(--text-primary)] uppercase italic">ORCHESTRATION CONFIRM</h2>
            </div>
            <p className="text-[10px] font-black text-gridge-accent uppercase tracking-[0.3em]">Decision Stage: AI Action Policy</p>
          </div>
          <button 
            onClick={onClose} 
            className="p-2.5 bg-[var(--bg-panel)] hover:bg-black/10 dark:hover:bg-white/10 rounded-full text-[var(--text-secondary)] transition-all transform hover:rotate-90"
          >
            <X size={20} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-10 space-y-8 relative z-10">
           
           <div className="flex items-center justify-between bg-[var(--bg-panel)] p-6 rounded-[32px] border border-[var(--border-color)]/50 shadow-inner">
              <div className="flex flex-col">
                 <span className="text-[9px] font-black text-[var(--text-secondary)] uppercase tracking-widest mb-1 underline">Active Ticket</span>
                 <span className="text-lg font-black text-[var(--text-primary)]">{issueId}</span>
              </div>
              <ArrowRight className="text-gridge-accent opacity-30" size={24} />
              <div className="flex flex-col text-right">
                 <span className="text-[9px] font-black text-[var(--text-secondary)] uppercase tracking-widest mb-1 underline">Target Status</span>
                 <span className="text-lg font-black text-gridge-accent uppercase">{targetStatus}</span>
              </div>
           </div>

           <div className="flex items-start space-x-4 p-5 rounded-2xl bg-amber-500/5 border border-amber-500/20">
              <Info size={18} className="text-amber-500 shrink-0 mt-0.5" />
              <p className="text-xs font-bold text-amber-800/80 dark:text-amber-300/80 leading-relaxed">
                 현재 해당 티켓에 대해 AI의 작업(코딩/분석)이 활성화된 상태입니다. 보드 이동 시 AI의 작업 결과물을 어떻게 처리할지 선택해주세요.
              </p>
           </div>

           <div className="space-y-4">
              {/* Option 1: Finish AI Action and Move */}
              <button 
                onClick={() => onConfirm('finish')}
                className="w-full flex items-center justify-between p-6 rounded-[28px] bg-gradient-to-r from-gridge-accent to-blue-600 text-white shadow-2xl shadow-gridge-accent/20 hover:scale-[1.02] active:scale-[0.98] transition-all group/opt"
              >
                <div className="flex items-center space-x-5 text-left">
                   <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-md group-hover/opt:bg-white/30 transition-colors">
                      <CheckCircle2 size={24} />
                   </div>
                   <div className="flex flex-col">
                      <span className="text-xs font-black uppercase tracking-widest opacity-80 mb-0.5">Recommended Policy</span>
                      <span className="text-sm font-bold tracking-tight">AI 액션을 마무리 짓고 옮기기</span>
                   </div>
                </div>
                <ArrowRight size={20} className="group-hover/opt:translate-x-2 transition-transform" />
              </button>

              {/* Option 2: Move as is */}
              <button 
                onClick={() => onConfirm('as-is')}
                className="w-full flex items-center justify-between p-6 rounded-[28px] bg-[var(--bg-panel)] border border-[var(--border-color)] hover:border-gridge-accent/40 text-[var(--text-primary)] hover:bg-[var(--bg-card)] transition-all group/opt shadow-sm"
              >
                <div className="flex items-center space-x-5 text-left">
                   <div className="w-12 h-12 bg-black/5 dark:bg-white/5 rounded-2xl flex items-center justify-center group-hover/opt:text-gridge-accent transition-colors">
                      <Activity size={24} />
                   </div>
                   <div className="flex flex-col">
                      <span className="text-xs font-black uppercase tracking-widest text-[var(--text-secondary)] mb-0.5">Standard Policy</span>
                      <span className="text-sm font-bold tracking-tight">현재 상태 그대로 옮기기</span>
                   </div>
                </div>
                <ArrowRight size={20} className="text-[var(--text-secondary)] group-hover/opt:text-gridge-accent group-hover/opt:translate-x-2 transition-transform" />
              </button>
           </div>
        </div>

        {/* Modal Footer / Cancel Action */}
        <div className="px-10 py-6 bg-[var(--bg-panel)]/50 border-t border-[var(--border-color)] flex items-center justify-center">
            <button 
              onClick={onClose}
              className="flex items-center text-[10px] font-black uppercase tracking-[0.2em] text-red-500 hover:text-red-600 transition-colors py-2 px-6 rounded-full hover:bg-red-500/5 group/cancel"
            >
              <AlertCircle size={14} className="mr-2 group-hover/cancel:rotate-12 transition-transform" />
              이동 작업 취소하기
            </button>
        </div>
      </div>
    </div>
  );
}

function Activity({ size, className }: { size: number, className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
    </svg>
  );
}
