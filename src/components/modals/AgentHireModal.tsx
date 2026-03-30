import { useState } from 'react';
import { 
  Bot, 
  Check, 
  AlertTriangle, 
  X, 
  ChevronRight,
  Info
} from 'lucide-react';
import { Button } from '../ui/Button';
import { useAgents, type AgentRole } from '../../context/AgentContext';
import clsx from 'clsx';

interface AgentHireModalProps {
  onClose: () => void;
  onComplete: () => void;
}

export default function AgentHireModal({ onClose, onComplete }: AgentHireModalProps) {
  const { agents, hireAgent, fireAgent } = useAgents();
  const [riskModalAgent, setRiskModalAgent] = useState<AgentRole | null>(null);

  const handleToggleAgent = (role: AgentRole, currentStatus: boolean) => {
    if (currentStatus) {
      // Trying to unhire/fire
      setRiskModalAgent(role);
    } else {
      hireAgent(role);
    }
  };

  const confirmFire = () => {
    if (riskModalAgent) {
      fireAgent(riskModalAgent);
      setRiskModalAgent(null);
    }
  };

  const selectedAgentData = agents.find(a => a.role === riskModalAgent);

  return (
    <div className="fixed inset-0 z-[250] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-300">
      <div className="bg-[var(--bg-card)] rounded-2xl shadow-2xl border border-[var(--border-color)] w-full max-w-[800px] flex flex-col overflow-hidden max-h-[90vh]">
        
        {/* Modal Header */}
        <div className="px-8 py-6 border-b border-[var(--border-color)] flex justify-between items-center bg-[var(--bg-panel)]">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-[var(--text-primary)] mb-1">AI Team Configuration</h2>
            <p className="text-sm text-[var(--text-secondary)] font-medium">프로젝트 성격에 맞는 AI 에이전트를 채용하세요. </p>
          </div>
          <button onClick={onClose} className="p-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-black/5 dark:hover:bg-white/5 rounded-full transition-colors">
            <X size={20} />
          </button>
        </div>
        
        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {agents.map((agent) => (
              <div 
                key={agent.role}
                onClick={() => handleToggleAgent(agent.role as AgentRole, agent.isHired)}
                className={clsx(
                  "relative p-5 rounded-xl border-2 transition-all cursor-pointer group",
                  agent.isHired 
                    ? "bg-gridge-accent/5 border-gridge-accent shadow-[0_0_20px_rgba(14,165,233,0.1)]" 
                    : "bg-[var(--bg-main)] border-[var(--border-color)] hover:border-[var(--text-secondary)] opacity-60 grayscale hover:grayscale-0 hover:opacity-100"
                )}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className={clsx(
                    "w-10 h-10 rounded-lg flex items-center justify-center transition-colors shadow-sm",
                    agent.isHired ? "bg-gridge-accent text-white" : "bg-[var(--bg-panel)] text-[var(--text-secondary)] group-hover:bg-white/10"
                  )}>
                    <Bot size={24} />
                  </div>
                  {agent.isHired && (
                    <div className="bg-gridge-accent rounded-full p-1 shadow-sm">
                      <Check size={12} className="text-white" />
                    </div>
                  )}
                </div>
                
                <h3 className="font-bold text-lg mb-1">{agent.name}</h3>
                <p className="text-xs text-[var(--text-secondary)] mb-4 font-medium leading-relaxed">
                  {agent.description}
                </p>
                
                <div className="flex items-center text-[10px] font-black uppercase tracking-widest text-gridge-accent opacity-0 group-hover:opacity-100 transition-opacity">
                  {agent.isHired ? 'Manage Configuration' : 'Hire this Agent'}
                  <ChevronRight size={10} className="ml-1" />
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-8 p-4 bg-blue-500/5 border border-blue-500/20 rounded-xl flex items-start">
            <Info size={16} className="text-blue-500 mr-3 mt-0.5 shrink-0" />
            <p className="text-xs text-blue-500/80 font-medium leading-relaxed">
              채용된 에이전트는 월별 AI 토큰 한도 내에서 자율적으로 작업을 수행합니다. <br/>
              특정 에이전트를 해제하면 관련 자동화 프로세스가 중단될 수 있습니다.
            </p>
          </div>
        </div>
        
        {/* Modal Footer */}
        <div className="px-8 py-5 border-t border-[var(--border-color)] bg-[var(--bg-panel)] flex justify-between items-center">
          <div className="text-sm font-medium">
             <span className="text-gridge-accent font-bold">{agents.filter(a => a.isHired).length}</span>개의 에이전트가 활성화됨
          </div>
          <div className="flex space-x-3">
            <Button variant="ghost" className="font-bold text-xs" onClick={onClose}>나중에 설정</Button>
            <Button className="font-bold text-xs shadow-lg min-w-[140px]" onClick={onComplete}>
              팀 구성 완료
              <ChevronRight size={14} className="ml-1" />
            </Button>
          </div>
        </div>
      </div>

      {/* RISK NOTIFICATION MODAL (Nested) */}
      {riskModalAgent && (
        <div className="fixed inset-0 z-[350] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in zoom-in-95 duration-200">
           <div className="bg-[var(--bg-card)] rounded-2xl shadow-2xl border border-gridge-danger/30 w-full max-w-[400px] overflow-hidden">
              <div className="p-6 text-center">
                 <div className="w-16 h-16 rounded-full bg-gridge-danger/10 text-gridge-danger flex items-center justify-center mx-auto mb-4">
                    <AlertTriangle size={32} />
                 </div>
                 <h3 className="text-lg font-bold mb-2">Agent Removal Risk</h3>
                 <p className="text-sm text-[var(--text-secondary)] font-medium leading-relaxed mb-6">
                    {selectedAgentData?.riskIfRemoved}
                 </p>
                 
                 <div className="flex flex-col space-y-2">
                    <Button variant="danger" className="w-full font-bold" onClick={confirmFire}>
                       그래도 해제하기
                    </Button>
                    <Button variant="ghost" className="w-full font-bold" onClick={() => setRiskModalAgent(null)}>
                       유지하기
                    </Button>
                 </div>
              </div>
           </div>
        </div>
      )}
    </div>
  );
}
