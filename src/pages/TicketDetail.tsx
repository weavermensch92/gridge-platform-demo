import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  Bot, 
  CheckCircle2, 
  GitBranch, 
  SquareTerminal, 
  AlertCircle,
  Play,
  Settings2,
  Cpu,
  UserPlus,
  ShieldAlert,
  MessageSquare,
  Activity
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { ConfirmModal } from '../components/ui/ConfirmModal';
import ThreePanelLayout from '../components/layout/ThreePanelLayout';
import clsx from 'clsx';
import { useToast } from '../context/ToastContext';
import { AIPromptSuggestions } from '../components/ui/AIPromptSuggestions';

export default function TicketDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [rightPanelOpen, setRightPanelOpen] = useState(true);
  const [step, setStep] = useState(0); // 0: User input, 1: PM AI analyzing, 2: Spec Manager proposes, 3: Approved & running
  const [isHiring, setIsHiring] = useState(true);
  const [chatMessage, setChatMessage] = useState('');
  const [hiredAgents, setHiredAgents] = useState({
    pm: true,
    fe: true,
    be: true,
    qa: true
  });
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [pendingAgent, setPendingAgent] = useState<keyof typeof hiredAgents | null>(null);

  const agentWarnings = {
    pm: "PM AI를 제외하면 요구사항 상세 분석 및 서브티켓 분리가 수동으로 진행되어야 합니다.",
    fe: "Frontend AI를 제외하면 UI 구현 및 상태 관리 작업을 직접 수행해야 합니다.",
    be: "Backend AI를 제외하면 API 및 DB 스키마 설계 작업을 직접 수행해야 합니다.",
    qa: "QA AI를 제외하면 테스트 코드 작성이 누락되어 프로덕션 버그 발생 확률이 높아집니다."
  };

  const toggleAgent = (agent: keyof typeof hiredAgents) => {
    if (hiredAgents[agent]) {
      setPendingAgent(agent);
      setShowConfirmModal(true);
    } else {
      setHiredAgents(prev => ({ ...prev, [agent]: true }));
    }
  };

  const confirmUnhire = () => {
    if (pendingAgent) {
      setHiredAgents(prev => ({ ...prev, [pendingAgent]: false }));
    }
  };

  // Simulation effect
  useEffect(() => {
    if (isHiring) return;
    
    if (step === 0) {
      const t = setTimeout(() => setStep(1), 800);
      return () => clearTimeout(t);
    }
    if (step === 1) {
      const t = setTimeout(() => setStep(2), 2500);
      return () => clearTimeout(t);
    }
  }, [step, isHiring]);

  const handleApprovePlan = () => {
    setStep(3);
  };

  const mainPanel = (
    <div className="flex flex-col h-full bg-[var(--bg-main)]">
      {/* Header */}
      <div className="px-6 py-4 border-b border-[var(--border-color)] bg-[var(--bg-panel)]">
        <div className="flex items-center text-sm text-[var(--text-secondary)] mb-2">
          <span>{id}</span>
          <span className="mx-2">•</span>
          <span className="px-2 py-0.5 rounded-full bg-gridge-accent/10 text-gridge-accent font-medium text-xs">
            in_progress
          </span>
          <span className="mx-2">•</span>
          <span className="flex items-center"><Bot size={14} className="mr-1"/> PM AI</span>
        </div>
        <h1 className="text-2xl font-semibold break-words">
          카카오페이 결제 연동해줘.
        </h1>
      </div>

      {/* Thread */}
      <div className="flex-1 overflow-y-auto p-6 space-y-8">
        
        {/* Hiring UI */}
        {isHiring && (
          <div className="bg-gridge-accent/5 border border-gridge-accent/20 rounded-xl p-6 mb-4 animate-in fade-in slide-in-from-top-4 duration-500">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-lg font-bold flex items-center">
                  <UserPlus className="mr-2 text-gridge-accent" size={20} />
                  AI Team Hiring Configuration
                </h2>
                <p className="text-sm text-[var(--text-secondary)]">작업을 시작하기 전에 이 티켓에 투입할 AI 에이전트를 선택해주세요.</p>
              </div>
              <Button size="sm" onClick={() => setIsHiring(false)}>
                Confirm & Start Team
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { id: 'pm', name: 'PM AI', desc: '분석 및 티켓 분리', icon: Bot },
                { id: 'fe', name: 'Frontend AI', desc: 'UI 및 상태 구현', icon: Cpu },
                { id: 'be', name: 'Backend AI', desc: 'API 및 DB 설계', icon: SquareTerminal },
                { id: 'qa', name: 'QA AI', desc: '테스트 및 검증', icon: CheckCircle2 },
              ].map((agent) => (
                <div 
                  key={agent.id}
                  onClick={() => toggleAgent(agent.id as keyof typeof hiredAgents)}
                  className={clsx(
                    "p-4 border rounded-lg cursor-pointer transition-all flex items-start space-x-3",
                    hiredAgents[agent.id as keyof typeof hiredAgents] 
                      ? "bg-[var(--bg-card)] border-gridge-accent/50 shadow-sm" 
                      : "bg-[var(--bg-main)] border-[var(--border-color)] opacity-60 grayscale"
                  )}
                >
                  <div className={clsx(
                    "p-2 rounded-md",
                    hiredAgents[agent.id as keyof typeof hiredAgents] ? "bg-gridge-accent/10 text-gridge-accent" : "bg-[var(--bg-panel)] text-[var(--text-secondary)]"
                  )}>
                    <agent.icon size={20} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-sm">{agent.name}</span>
                      <input 
                        type="checkbox" 
                        readOnly 
                        checked={hiredAgents[agent.id as keyof typeof hiredAgents]} 
                        className="rounded border-[var(--border-color)] text-gridge-accent focus:ring-gridge-accent"
                      />
                    </div>
                    <p className="text-xs text-[var(--text-secondary)] mt-0.5">{agent.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            {!hiredAgents.qa && (
              <div className="mt-4 p-3 bg-gridge-danger/10 border border-gridge-danger/20 rounded-lg flex items-center text-xs text-gridge-danger animate-in fade-in duration-300">
                <ShieldAlert size={14} className="mr-2 shrink-0" />
                <span>주의: QA AI가 제외되었습니다. 안정성 검증이 누락될 수 있습니다.</span>
              </div>
            )}
          </div>
        )}

        {/* User Issue */}
        {!isHiring && (
          <div className="flex space-x-4">
            <div className="w-10 h-10 rounded-full bg-gridge-accent/20 text-gridge-accent flex items-center justify-center font-bold shrink-0">
              나
            </div>
            <div className="flex-1 mt-1">
              <div className="flex items-center mb-1">
                <span className="font-semibold mr-2">김위버 (나)</span>
                <span className="text-xs text-[var(--text-secondary)]">Today 14:20</span>
              </div>
              <div className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl p-4 shadow-sm text-sm">
                <p>장바구니에서 카카오페이 결제 연동해줘.</p>
                <p>결제 성공/실패 처리 포함. Next.js + Supabase 기반.</p>
              </div>
            </div>
          </div>
        )}

        {/* PM AI Analysis */}
        {!isHiring && step >= 1 && (
          <div className="flex space-x-4">
            <div className="w-10 h-10 rounded-full bg-black dark:bg-[#1a1b23] border border-[var(--border-color)] flex items-center justify-center text-[var(--text-primary)] shrink-0">
              <Bot size={20} />
            </div>
            <div className="flex-1 mt-1">
              <div className="flex items-center mb-1">
                <span className="font-semibold mr-2">PM AI</span>
                <span className="text-xs text-[var(--text-secondary)]">Today 14:21</span>
              </div>
              <div className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl p-4 shadow-sm text-sm">
                {step === 1 ? (
                  <div className="flex items-center text-[var(--text-secondary)]">
                    <span className="w-2 h-2 rounded-full bg-gridge-accent animate-ping mr-3"></span>
                    요구사항 분석 및 서브티켓 분류 중...
                  </div>
                ) : (
                  <>
                    <p className="mb-4">요구사항 분석 완료. 3개 서브티켓으로 분리했어요.</p>
                    <ul className="space-y-2 mb-4 font-mono text-xs">
                      <li>• {id}-bk /api/payment/kakao 엔드포인트 → BE AI</li>
                      <li>• {id}-ui Checkout 컴포넌트 → FE AI</li>
                      <li>• {id}-qa 결제 E2E 테스트 → QA AI</li>
                    </ul>
                    <p>스펙 문서를 작성합니다. Spec Manager AI를 호출합니다.</p>
                  </>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Spec Manager AI - Technical Assessor */}
        {!isHiring && step >= 2 && (
          <div className="flex space-x-4">
            <div className="w-10 h-10 rounded-full bg-[#1e293b] border border-[#334155] flex items-center justify-center text-white shrink-0">
              <Settings2 size={20} />
            </div>
            <div className="flex-1 mt-1">
              <div className="flex items-center mb-1">
                <span className="font-semibold mr-2">Spec Manager AI</span>
                <span className="text-xs text-[var(--text-secondary)]">Today 14:22</span>
              </div>
              <div className="bg-[#f8fafc] dark:bg-[#0f172a] border border-[#cbd5e1] dark:border-[#334155] rounded-xl p-5 shadow-inner text-sm">
                
                <div className="flex items-start mb-5 pb-5 border-b border-[#cbd5e1] dark:border-[#334155]">
                  <AlertCircle className="text-gridge-accent mr-2.5 mt-0.5" size={18} />
                  <div>
                    <h3 className="font-bold text-[var(--text-primary)] tracking-tight">Technical Spec Assessment</h3>
                    <p className="text-xs text-[var(--text-secondary)] mt-1.5 leading-relaxed">
                      요구사항의 복잡도와 회사 기술 표준(Production Ready)을 대조하여 최적의 오케스트레이션 스펙을 제안합니다.
                    </p>
                  </div>
                </div>

                {/* Grid for Assessment Matrix */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
                  <div className="bg-white dark:bg-[#1a2333] border border-[#e2e8f0] dark:border-[#334155] rounded-lg p-4 shadow-sm">
                     <div className="flex items-center justify-between mb-3">
                       <span className="text-[10px] font-bold uppercase tracking-widest text-[var(--text-secondary)]">Project Gravity</span>
                       <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse"></span>
                     </div>
                     <div className="space-y-3 text-sm">
                        <div className="flex justify-between items-center">
                           <span className="text-[var(--text-secondary)] text-xs">Complexity</span>
                           <span className="font-bold text-orange-600 bg-orange-100 dark:bg-orange-900/30 dark:text-orange-400 px-2 py-0.5 rounded text-[10px] uppercase tracking-wider">High</span>
                        </div>
                        <div className="flex justify-between items-center">
                           <span className="text-[var(--text-secondary)] text-xs">Domain Focus</span>
                           <span className="font-medium text-xs">Payment Processing</span>
                        </div>
                        <div className="flex justify-between items-center">
                           <span className="text-[var(--text-secondary)] text-xs">Risk Impact</span>
                           <span className="font-bold text-red-600 bg-red-100 dark:bg-red-900/30 dark:text-red-400 px-2 py-0.5 rounded text-[10px] uppercase tracking-wider">Critical</span>
                        </div>
                     </div>
                  </div>

                  <div className="bg-white dark:bg-[#1a2333] border border-[#e2e8f0] dark:border-[#334155] rounded-lg p-4 shadow-sm">
                     <div className="flex items-center justify-between mb-3">
                       <span className="text-[10px] font-bold uppercase tracking-widest text-[var(--text-secondary)]">Company Standard</span>
                       <span className="w-1.5 h-1.5 rounded-full bg-gridge-success"></span>
                     </div>
                     <div className="space-y-3 text-sm">
                        <div className="flex justify-between items-center">
                           <span className="text-[var(--text-secondary)] text-xs">Target Level</span>
                           <span className="font-bold text-xs">Production Grade</span>
                        </div>
                        <div className="flex justify-between items-center">
                           <span className="text-[var(--text-secondary)] text-xs">QA Requirement</span>
                           <span className="font-bold text-gridge-success bg-gridge-success/10 px-2 py-0.5 rounded text-[10px]">&gt; 90% E2E</span>
                        </div>
                        <div className="flex justify-between items-center">
                           <span className="text-[var(--text-secondary)] text-xs">Architecture</span>
                           <span className="font-medium text-xs">Vercel / Supabase</span>
                        </div>
                     </div>
                  </div>
                </div>

                {/* Recommended Resolution */}
                <div className="bg-gridge-accent/5 border border-gridge-accent/20 rounded-lg p-5">
                   <div className="text-[10px] font-bold uppercase tracking-widest text-gridge-accent mb-3 flex items-center">
                      <Settings2 size={12} className="mr-1.5" /> Recommended Orchestration Team
                   </div>
                   <p className="text-sm font-medium leading-relaxed mb-4 text-[var(--text-primary)]">
                     결제 모듈의 높은 복잡도와 무결성을 보장하기 위해, 추론 능력이 뛰어난 <strong className="text-gridge-accent">Claude 3.5 Sonnet</strong> 모델을 주력으로 다중 에이전트(PM, FE, BE, QA) Full 팀 포메이션 투입을 제안합니다.
                   </p>
                   
                   {step === 2 && (
                     <div className="flex justify-end gap-3 mt-5 pt-5 border-t border-gridge-accent/10">
                       <Button 
                         variant="outline" 
                         size="sm" 
                         onClick={() => showToast('스펙 수정 화면은 보안 권한이 필요합니다.', 'error')}
                         className="bg-white dark:bg-black/20 border border-[var(--border-color)] text-xs font-semibold px-4 shadow-sm hover:bg-black/5"
                       >
                         Modify Spec
                       </Button>
                       <Button size="sm" onClick={handleApprovePlan} className="shadow-md text-xs font-semibold px-4">
                         Approve Technical Spec
                       </Button>
                     </div>
                   )}
                </div>

              </div>
            </div>
          </div>
        )}

        {/* User Approves */}
        {!isHiring && step >= 3 && (
          <div className="flex space-x-4">
            <div className="w-10 h-10 rounded-full bg-gridge-accent/20 text-gridge-accent flex items-center justify-center font-bold shrink-0">
              나
            </div>
            <div className="flex-1 mt-1">
              <div className="flex items-center mb-1">
                <span className="font-semibold mr-2">김위버 (나)</span>
                <span className="text-xs text-[var(--text-secondary)]">Today 14:25</span>
              </div>
              <div className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl p-4 shadow-sm text-sm">
                <p className="flex items-center text-gridge-success font-medium">
                  <CheckCircle2 size={16} className="mr-2" />
                  Plan B 승인합니다. 진행해주세요.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* AI Agents start executing */}
        {!isHiring && step >= 3 && (
          <div className="flex space-x-4">
            <div className="w-10 h-10 rounded-full bg-blue-900 border border-blue-700 flex items-center justify-center text-white shrink-0">
              <Cpu size={20} />
            </div>
            <div className="flex-1 mt-1">
              <div className="flex items-center mb-1">
                <span className="font-semibold mr-2">Backend AI</span>
                <span className="text-xs text-[var(--text-secondary)]">Today 14:25</span>
              </div>
              <div className="bg-[var(--bg-card)] border border-gridge-accent/30 rounded-xl p-4 shadow-sm text-sm border-l-4 border-l-gridge-accent">
                <div className="flex items-center text-[var(--text-secondary)] mb-2">
                  <span className="w-2 h-2 rounded-full bg-gridge-accent animate-ping mr-3"></span>
                  Checkout API 구현 중...
                </div>
                <div className="font-mono text-xs bg-black/5 dark:bg-white/5 p-2 rounded">
                  <span className="text-gridge-accent">~</span> git checkout -b feat/grd-042-kakao-api<br/>
                  <span className="text-gridge-success">✓</span> lib/auth.ts 패턴 분석 완료<br/>
                  <span className="text-[var(--text-secondary)]">&gt;</span> Generating api/payment/kakao.ts...
                </div>
                <div className="mt-3 flex gap-2">
                  <Button variant="outline" size="sm" className="text-xs h-7" onClick={() => navigate('/pipeline')}>
                    <Play size={12} className="mr-1"/> 파이프라인 뷰로 이동
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
        
        <div className="h-10"></div>
      </div>
      
      {/* Input Box */}
      <div className="p-4 border-t border-[var(--border-color)] bg-[var(--bg-main)]">
        <div className="group border border-[var(--border-color)] bg-[#0D1525] rounded-xl focus-within:ring-2 focus-within:ring-gridge-accent/20 focus-within:border-gridge-accent transition-all overflow-hidden shadow-inner">
          <form 
            className="relative flex items-center"
            onSubmit={(e) => {
              e.preventDefault();
              if(!chatMessage.trim()) return;
              showToast('전송되었습니다. (가상 뷰스냅 적용)', 'success');
              setChatMessage('');
            }}
          >
            <input 
              type="text" 
              value={chatMessage}
              onChange={(e) => setChatMessage(e.target.value)}
              placeholder="Type a message or use @ to mention AI..." 
              className="w-full bg-transparent py-3 px-4 pr-12 outline-none text-sm"
            />
            <button type="submit" className="absolute right-2 p-2 text-gridge-accent rounded-md hover:bg-gridge-accent/10 transition-colors">
              <MessageSquare size={18} />
            </button>
          </form>

          <div className="px-2 pb-2 bg-black/20">
            <AIPromptSuggestions 
              suggestions={["현재 진행 상황 요약해줘", "코드 리뷰 점검해줘", "다음 단계 실행해", "스펙 수정 제안할래"]}
              onSelect={setChatMessage}
              className="mb-0 mt-0 py-2"
            />
          </div>
        </div>
      </div>
    </div>
  );

  const rightPanel = (
    <div className="flex flex-col h-full bg-[var(--bg-panel)] h-full overflow-y-auto w-[360px]">
      <div className="p-4 border-b border-[var(--border-color)] font-semibold flex items-center justify-between">
        <span>Metadata</span>
      </div>
      <div className="p-4 space-y-6 flex-1">
        <div>
          <div className="text-xs text-[var(--text-secondary)] mb-1">Status</div>
          <select className="w-full bg-[var(--bg-card)] border border-[var(--border-color)] rounded-md px-3 py-1.5 text-sm outline-none focus:border-gridge-accent">
            <option>in_progress</option>
            <option>in_review</option>
            <option>done</option>
          </select>
        </div>

        <div>
          <div className="text-xs text-[var(--text-secondary)] mb-1">Priority</div>
          <div className="flex items-center text-sm font-medium text-gridge-danger bg-gridge-danger/10 px-3 py-1.5 rounded-md border border-[var(--border-color)]">
            High
          </div>
        </div>

        <div>
          <div className="text-xs text-[var(--text-secondary)] mb-1">Branch</div>
          <div className="flex items-center text-sm font-mono bg-[var(--bg-card)] border border-[var(--border-color)] rounded-md px-3 py-1.5">
            <GitBranch size={14} className="mr-2 text-[var(--text-secondary)]" />
            feat/grd-042-kakao-api
          </div>
        </div>

        <div className="mt-8 border-t border-[var(--border-color)] pt-6">
          <div className="flex items-center justify-between mb-4">
             <span className="font-semibold text-sm">Workflow Audit Log</span>
             <Activity size={14} className="text-gridge-accent opacity-50" />
          </div>
          <div className="space-y-4">
             {[
               { time: '14:20', agent: 'User', action: 'Issue Created', status: 'Success' },
               { time: '14:21', agent: 'PM AI', action: 'Requirements Analyzed', status: 'Success' },
               { time: '14:22', agent: 'Spec Manager', action: 'Technical Spec Proposed', status: 'Success' },
               { time: '14:25', agent: 'User', action: 'Spec Approved', status: 'Approval' },
               { time: '14:25', agent: 'Backend AI', action: 'Implementation Started', status: 'In Progress' }
             ].map((log, i) => (
               <div key={i} className="flex gap-3 text-xs relative">
                 <div className="flex flex-col items-center">
                   <div className={clsx("w-2 h-2 rounded-full", log.status === 'Success' ? "bg-gridge-success" : log.status === 'Approval' ? "bg-gridge-accent" : "bg-orange-500 animate-pulse")}></div>
                   {i < 4 && <div className="w-0.5 h-full bg-[var(--border-color)]/30 mt-1"></div>}
                 </div>
                 <div className="flex flex-col pb-4">
                   <div className="flex items-center gap-2">
                     <span className="font-bold text-[var(--text-primary)]">{log.action}</span>
                     <span className="text-[10px] text-[var(--text-secondary)]">{log.time}</span>
                   </div>
                   <span className="text-[10px] text-[var(--text-secondary)] opacity-70">by {log.agent}</span>
                 </div>
               </div>
             ))}
          </div>
        </div>

        {step >= 3 && (
          <div className="mt-8 border-t border-[var(--border-color)] pt-6">
            <div className="flex items-center justify-between mb-2">
              <span className="font-semibold">Live Transcript</span>
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gridge-success opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-gridge-success"></span>
              </span>
            </div>
            <div className="bg-[#0A0A0A] rounded-lg border border-[#333] p-3 text-[#A3B8CC] font-mono text-[10px] leading-relaxed h-[200px] overflow-y-auto">
              <div>[SYSTEM] Initializing Claude environment...</div>
              <div>[SYSTEM] Selected model: claude-3-5-sonnet</div>
              <div>[AI] Reading src/lib/auth.ts (82 lines)...</div>
              <div>[AI] Reading src/lib/tosspayments.ts (145 lines)...</div>
              <div>[AI] Designing /api/payment/kakao endpoint structure</div>
              <div className="text-[#E5B567]">[AI] Planning to create src/api/payment/kakao.ts</div>
              <div>[AI] Writing code... (24%)</div>
              <div>[AI] Writing code... (78%)</div>
              <div className="text-gridge-success">[AI] File creation complete.</div>
              <div>[AI] Running type check locally...</div>
              <div className="animate-pulse">_</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <>
      <ThreePanelLayout 
        mainPanel={mainPanel} 
        rightPanel={rightPanel}
        rightPanelOpen={rightPanelOpen}
        onToggleRightPanel={() => setRightPanelOpen(!rightPanelOpen)}
      />
      <ConfirmModal 
        isOpen={showConfirmModal}
        onClose={() => setShowConfirmModal(false)}
        onConfirm={confirmUnhire}
        title="에이전트 채용 취소"
        description={pendingAgent ? agentWarnings[pendingAgent] : ""}
        confirmText="Confirm Un-hire"
        cancelText="Keep Agent"
        variant="danger"
      />
    </>
  );
}
