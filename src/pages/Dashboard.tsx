import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Plus,
  Activity,
  CheckCircle2,
  DollarSign,
  Clock,
  ChevronRight,
  Bot,
  AlertCircle,
  Zap,
  Target,
  TrendingUp,
  Award,
  ShieldCheck
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import ThreePanelLayout from '../components/layout/ThreePanelLayout';
import { useToast } from '../context/ToastContext';
import { useAgents } from '../context/AgentContext';
import AgentHireModal from '../components/modals/AgentHireModal';
import clsx from 'clsx';

// --- New Components for Personal Dashboard ---

function RadarChart({ data }: { data: { label: string, value: number }[] }) {
  const size = 200;
  const center = size / 2;
  const radius = 70;
  const angleStep = (Math.PI * 2) / data.length;

  const points = data.map((d, i) => {
    const x = center + radius * (d.value / 100) * Math.cos(i * angleStep - Math.PI / 2);
    const y = center + radius * (d.value / 100) * Math.sin(i * angleStep - Math.PI / 2);
    return `${x},${y}`;
  }).join(' ');

  const gridCircles = [0.2, 0.4, 0.6, 0.8, 1];

  return (
    <div className="flex flex-col items-center">
      <svg width={size} height={size} className="drop-shadow-2xl">
        {/* Grid Lines */}
        {gridCircles.map((g) => (
          <polygon
            key={g}
            points={data.map((_, i) => {
              const x = center + radius * g * Math.cos(i * angleStep - Math.PI / 2);
              const y = center + radius * g * Math.sin(i * angleStep - Math.PI / 2);
              return `${x},${y}`;
            }).join(' ')}
            className="fill-none stroke-[var(--border-color)] stroke-[0.5px]"
          />
        ))}
        {/* Axis Lines */}
        {data.map((_, i) => {
          const x = center + radius * Math.cos(i * angleStep - Math.PI / 2);
          const y = center + radius * Math.sin(i * angleStep - Math.PI / 2);
          return (
            <line
              key={i}
              x1={center} y1={center}
              x2={x} y2={y}
              className="stroke-[var(--border-color)] stroke-[0.5px]"
            />
          );
        })}
        {/* Data Polygon */}
        <polygon
          points={points}
          className="fill-gridge-accent/20 stroke-gridge-accent stroke-2 animate-in zoom-in-50 duration-1000"
        />
        {/* Labels */}
        {data.map((d, i) => {
          const x = center + (radius + 20) * Math.cos(i * angleStep - Math.PI / 2);
          const y = center + (radius + 15) * Math.sin(i * angleStep - Math.PI / 2);
          return (
            <text
              key={i}
              x={x} y={y}
              fontSize="8"
              fontWeight="900"
              textAnchor="middle"
              className="fill-[var(--text-secondary)] uppercase tracking-tighter"
            >
              {d.label}
            </text>
          );
        })}
      </svg>
    </div>
  );
}

function AIPilotProfile() {
  const capabilityData = [
    { label: 'Orch', value: 85, feedback: "멀티 에이전트 동기화 능력이 탁월합니다." },
    { label: 'Prompt', value: 70, feedback: "제약 조건 설정 시 명확한 표현이 필요합니다." },
    { label: 'Decomp', value: 90, feedback: "복잡한 요구사항을 설계 단위로 쪼개는 능력이 매우 높습니다." },
    { label: 'Agent', value: 65, feedback: "특수 에이전트(EVAL 등) 활용 빈도를 높여야 합니다." },
    { label: 'Eff', value: 88, feedback: "토큰 소모 대비 결과물 품질이 최상위권입니다." },
  ];

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8 rounded-[32px] bg-gradient-to-br from-indigo-500/10 via-transparent to-transparent border border-gridge-accent/10 shadow-2xl relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-64 h-64 bg-gridge-accent/5 blur-[120px] rounded-full -mr-32 -mt-32 group-hover:bg-gridge-accent/10 transition-colors duration-1000" />
        
        <div className="flex flex-col justify-center">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 rounded-[24px] bg-gridge-accent flex items-center justify-center text-white shadow-xl shadow-gridge-accent/20">
              <Zap size={32} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-black bg-gridge-accent/20 text-gridge-accent px-2 py-0.5 rounded uppercase tracking-widest">Master level</span>
                <span className="text-[10px] font-black text-[var(--text-secondary)] uppercase tracking-widest opacity-50">Global Rank #102</span>
              </div>
              <h2 className="text-2xl font-black tracking-tight uppercase mt-1 italic italic">Senior AI Pilot <span className="text-gridge-accent font-serif opacity-50">Lv.4</span></h2>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between items-end mb-1.5 text-[10px] font-black uppercase tracking-widest">
                <span className="text-[var(--text-secondary)]">Experience Progress</span>
                <span className="text-gridge-accent">2,450 / 3,000 XP</span>
              </div>
              <div className="w-full h-2 bg-[var(--bg-panel)] rounded-full overflow-hidden border border-[var(--border-color)]">
                <div className="w-[82%] h-full bg-gradient-to-r from-gridge-accent to-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.5)]" />
              </div>
            </div>
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed font-medium">
              이번 달 총 <span className="text-white font-bold">156개</span>의 티켓을 성공적으로 조율했습니다. 
              최근 <span className="text-gridge-success">Task Decomposition</span> 숙련도가 <span className="font-bold">+12%</span> 상승했습니다.
            </p>
          </div>
        </div>

        <div className="flex items-center justify-center bg-black/20 rounded-[24px] border border-white/5 shadow-inner p-4 relative">
          <RadarChart data={capabilityData} />
          {/* Detailed capability breakdown for Personal view */}
          <div className="absolute inset-0 bg-black/60 backdrop-blur-md opacity-0 hover:opacity-100 transition-opacity p-6 flex flex-col justify-center rounded-[24px]">
             <h4 className="text-[10px] font-black text-gridge-accent uppercase tracking-[0.2em] mb-4">Deep Assessment Feedback</h4>
             <div className="space-y-3">
                {capabilityData.filter(d => d.value < 80).map(d => (
                  <div key={d.label} className="flex gap-2 items-start">
                    <AlertCircle size={10} className="text-orange-400 mt-1 shrink-0" />
                    <p className="text-[10px] font-bold text-slate-300 leading-tight"><span className="text-white underline">{d.label}</span>: {d.feedback}</p>
                  </div>
                ))}
             </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
         <AIDevelopmentRoadmap />
         <StrategicAlignment />
      </div>
    </div>
  );
}

function AIDevelopmentRoadmap() {
  const milesones = [
    { title: "Advanced Agent Sync", desc: "3개 이상의 전문 AI 협업 구조 설계", progress: 80, icon: TrendingUp },
    { title: "Cost Efficiency Master", desc: "평균 토큰 처리 비용 15% 이상 절감", progress: 45, icon: Target },
    { title: "Security Policy Guard", desc: "사내 보안 가이드라인 100% 준수 로그 달성", progress: 100, icon: ShieldCheck },
  ];

  return (
    <div className="p-8 rounded-[32px] bg-[var(--bg-card)] border border-[var(--border-color)] shadow-xl h-full">
      <div className="flex items-center justify-between mb-8">
         <h3 className="text-xs font-black uppercase tracking-[0.2em] text-[var(--text-secondary)]">Milestone for Lv.5</h3>
         <Award size={18} className="text-gridge-accent" />
      </div>
      
      <div className="space-y-8">
         {milesones.map((m, i) => (
           <div key={i} className="relative pl-6 border-l-2 border-[var(--border-color)] last:border-transparent pb-4">
              <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-[var(--bg-main)] border-2 border-gridge-accent/40 flex items-center justify-center">
                 <div className={clsx("w-1.5 h-1.5 rounded-full", m.progress === 100 ? "bg-gridge-success shadow-[0_0_8px_rgba(16,185,129,0.5)]" : "bg-gridge-accent")} />
              </div>
              <div className="flex items-center gap-3 mb-2">
                 <m.icon size={14} className={m.progress === 100 ? "text-gridge-success" : "text-[var(--text-secondary)]"} />
                 <span className="text-xs font-black text-[var(--text-primary)] uppercase tracking-tight">{m.title}</span>
                 {m.progress === 100 && <span className="text-[8px] font-black bg-gridge-success/20 text-gridge-success px-1.5 py-0.5 rounded uppercase">Completed</span>}
              </div>
              <p className="text-[10px] text-[var(--text-secondary)] font-medium mb-3">{m.desc}</p>
              <div className="w-full h-1 bg-[var(--bg-panel)] rounded-full overflow-hidden border border-[var(--border-color)]/50">
                 <div className="h-full bg-gridge-accent transition-all duration-1000" style={{ width: `${m.progress}%` }} />
              </div>
           </div>
         ))}
      </div>
    </div>
  );
}

function StrategicAlignment() {
  const metrics = [
    { label: "Standard Compliance", value: 92, color: "bg-gridge-success", desc: "사내 프롬프트 템플릿 및 설계 규칙 준수율" },
    { label: "Innovation Velocity", value: 75, color: "bg-blue-500", desc: "새로운 AI 에이전트 도입 및 프로세스 개선 속도" },
    { label: "Security Adherence", value: 88, color: "bg-orange-500", desc: "데이터 반출 방지 및 보안 필터 적용 비율" },
  ];

  return (
    <div className="p-8 rounded-[32px] bg-[#0A1628] border border-blue-500/10 shadow-2xl relative overflow-hidden h-full">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-500/20 to-transparent" />
      <div className="flex items-center justify-between mb-8">
         <h3 className="text-xs font-black uppercase tracking-[0.2em] text-blue-400">Strategic Alignment Score</h3>
         <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
            <span className="text-[10px] font-black text-blue-300 uppercase tracking-widest">Active Monitoring</span>
         </div>
      </div>

      <div className="flex flex-col h-full justify-between">
         <div className="space-y-6">
            {metrics.map((m, i) => (
              <div key={i} className="group">
                 <div className="flex justify-between items-end mb-2">
                    <div className="flex flex-col">
                       <span className="text-[10px] font-black text-white uppercase tracking-tight">{m.label}</span>
                       <span className="text-[9px] text-slate-500 font-medium">{m.desc}</span>
                    </div>
                    <span className="text-sm font-black text-white">{m.value}%</span>
                 </div>
                 <div className="w-full h-2 bg-black/40 rounded-full overflow-hidden border border-white/5 flex">
                    <div className={clsx("h-full transition-all duration-1000", m.color)} style={{ width: `${m.value}%` }} />
                 </div>
              </div>
            ))}
         </div>

         <div className="mt-8 p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center text-blue-400 font-black text-xl">
               85
            </div>
            <div>
               <p className="text-[10px] font-black text-white uppercase tracking-widest">Total Alignment Index</p>
               <p className="text-[9px] text-slate-400 font-medium">회사 전략 방향과 <span className="text-blue-400 font-bold">85% 이상 일치</span>하며 순항 중입니다.</p>
            </div>
         </div>
      </div>
    </div>
  );
}

// ---------------------------------------------
export default function Dashboard() {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const { hasConfiguredTeam, setHasConfiguredTeam, agents } = useAgents();
  const [showNewTicketModal, setShowNewTicketModal] = useState(false);
  const [showHireModal, setShowHireModal] = useState(false);
  const [pendingTicketId, setPendingTicketId] = useState<string | null>(null);
  const [viewScope, setViewScope] = useState<'Personal' | 'Project'>('Project');

  const hiredAgents = useMemo(() => agents.filter(a => a.isHired), [agents]);

  const mainPanel = (
    <div className="flex flex-col h-full overflow-y-auto bg-[#fafafa] dark:bg-[#070E1B] text-[var(--text-primary)] font-sans no-scrollbar">
      {/* Topbar / Breadcrumbs */}
      <header className="h-[72px] border-b border-[var(--border-color)] px-8 flex items-center justify-between sticky top-0 bg-[var(--bg-card)]/80 backdrop-blur-xl z-[40]">
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-[0.2em] text-[var(--text-secondary)]">
            <span>WORKSPACES</span>
            <ChevronRight size={10} />
            <span className="text-[var(--text-primary)]">OVERVIEW</span>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          {/* Scope Toggle (Personal vs Project) */}
          <div className="flex bg-[var(--bg-panel)] p-1 rounded-full border border-[var(--border-color)]">
            <button
              onClick={() => setViewScope('Personal')}
              className={clsx(
                "px-4 py-1.5 text-[10px] font-black uppercase tracking-widest rounded-full transition-all",
                viewScope === 'Personal' ? "bg-[var(--bg-card)] text-gridge-accent shadow-sm" : "text-[var(--text-secondary)]"
              )}
            >
              Personal
            </button>
            <button
              onClick={() => setViewScope('Project')}
              className={clsx(
                "px-4 py-1.5 text-[10px] font-black uppercase tracking-widest rounded-full transition-all",
                viewScope === 'Project' ? "bg-[var(--bg-card)] text-gridge-accent shadow-sm" : "text-[var(--text-secondary)]"
              )}
            >
              Project
            </button>
          </div>

          <Button onClick={() => setShowNewTicketModal(true)} className="text-[10px] font-black uppercase tracking-widest h-9 border-none shadow-lg shadow-gridge-accent/10">
            <Plus size={14} className="mr-2" /> New Ticket
          </Button>
        </div>
      </header>

      <div className="flex-1 p-8 max-w-7xl mx-auto w-full space-y-10">

        {/* Hero Section */}
        <div className="flex flex-col">
          <h2 className="text-3xl font-black tracking-tighter uppercase mb-2">
            System <span className="text-gridge-accent">Overview</span>
          </h2>
          <p className="text-sm font-medium text-[var(--text-secondary)] opacity-70">
            {viewScope === 'Personal' ? 'Your global action items across all project clusters.' : 'Current project status and AI agent orchestration metrics.'}
          </p>
        </div>

        {/* AI Capability Profile Integration */}
        {viewScope === 'Personal' && <AIPilotProfile />}

        {/* KPI Grid - GRIDGE-ai Minimalist */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <KPICard icon={Activity} label="Active Tasks" value={viewScope === 'Personal' ? "24" : "12"} color="text-gridge-accent" />
          <KPICard icon={CheckCircle2} label="Completed" value={viewScope === 'Personal' ? "156" : "5"} color="text-gridge-success" />
          <KPICard icon={DollarSign} label="AI Efficiency" value="$14.20" color="text-orange-500" />
          <KPICard icon={Clock} label="Wait Time" value="2.4m" color="text-red-500" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Main Activity Feed */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xs font-black uppercase tracking-[0.2em] text-[var(--text-secondary)]">Recent Operations</h3>
                <span className="text-[10px] font-black text-gridge-accent underline cursor-pointer">View All Logs</span>
              </div>

              <div className="space-y-4">
                {[
                  {
                    id: "GRG-041",
                    title: "Implement Auth Flow Component",
                    agent: "Frontend AI",
                    action: "Code Review Pending",
                    time: "10m ago",
                    status: "pending"
                  },
                  {
                    id: "GRG-040",
                    title: "Stripe Webhook Integration",
                    agent: "Backend AI",
                    action: "Success: Merged to Main",
                    time: "1h ago",
                    status: "success"
                  },
                  {
                    id: "GRG-039",
                    title: "Security Policy Enforcement",
                    agent: "Spec Manager AI",
                    action: "Analyzing Risk level...",
                    time: "2h ago",
                    status: "active"
                  }
                ].map((item) => (
                  <div
                    key={item.id}
                    onClick={() => navigate('/ticket/1')}
                    className="group flex items-center p-5 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[var(--bg-panel)] flex items-center justify-center mr-5 border border-[var(--border-color)] group-hover:border-gridge-accent/30 transition-colors">
                      {item.status === 'success' ? <CheckCircle2 size={18} className="text-gridge-success" /> : <Zap size={18} className="text-gridge-accent animate-pulse" />}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <span className="text-[10px] font-mono font-black text-gridge-accent/50">{item.id}</span>
                        <h4 className="text-sm font-bold text-[var(--text-primary)] tracking-tight">{item.title}</h4>
                      </div>
                      <div className="text-[11px] font-medium text-[var(--text-secondary)]">
                        <span className="text-[var(--text-primary)] font-black">{item.agent}</span> • {item.action}
                      </div>
                    </div>
                    <div className="text-[10px] font-black text-[var(--text-secondary)] uppercase tracking-widest">{item.time}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar Cards */}
          <div className="space-y-10">
            <ActiveAgentsSection agents={hiredAgents} onHireRequest={() => navigate('/agents')} />

            <div className="p-6 rounded-[24px] bg-orange-500/5 border border-orange-500/20 shadow-lg relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-orange-500/10 blur-3xl rounded-full -mr-12 -mt-12" />
              <h3 className="text-xs font-black uppercase tracking-widest text-orange-500 mb-4 flex items-center">
                <AlertCircle size={14} className="mr-2" /> Action Required
              </h3>
              <p className="text-[11px] font-bold text-orange-800/80 dark:text-orange-300/80 leading-relaxed mb-6">
                2 high-priority tickets are awaiting spec approval from the host administrator.
              </p>
              <Button
                onClick={() => navigate('/ticket/1')}
                className="w-full h-11 text-[10px] font-black uppercase tracking-widest bg-orange-500 hover:bg-orange-600 text-white border-none shadow-orange-500/20"
              >
                Review Queues
              </Button>
            </div>

            <div className="p-6 rounded-[24px] bg-[var(--bg-panel)] border border-[var(--border-color)]">
              <h3 className="text-xs font-black uppercase tracking-widest text-[var(--text-secondary)] mb-4">System Health</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold">API Gateway</span>
                  <span className="text-[10px] font-black text-gridge-success">OPERATIONAL</span>
                </div>
                <div className="w-full h-1 bg-[var(--bg-main)] rounded-full overflow-hidden">
                  <div className="w-full h-full bg-gridge-success shadow-[0_0_8px_rgba(16,185,129,0.4)]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {showNewTicketModal && (
        <NewTicketModal
          onClose={() => setShowNewTicketModal(false)}
          onSuccess={(id) => {
            setShowNewTicketModal(false);
            if (!hasConfiguredTeam) {
              setPendingTicketId(id);
              setShowHireModal(true);
            } else {
              navigate(`/ticket/${id}`);
            }
          }}
        />
      )}

      {showHireModal && (
        <AgentHireModal
          onClose={() => setShowHireModal(false)}
          onComplete={() => {
            setShowHireModal(false);
            setHasConfiguredTeam(true);
            showToast('AI Team orchestrated successfully.', 'success');
            if (pendingTicketId) navigate(`/ticket/${pendingTicketId}`);
          }}
        />
      )}
    </div>
  );

  return <ThreePanelLayout mainPanel={mainPanel} />;
}

function KPICard({ icon: Icon, label, value, color }: any) {
  return (
    <div className="group bg-[var(--bg-card)] p-6 rounded-[24px] border border-[var(--border-color)] shadow-sm hover:shadow-xl hover:border-gridge-accent/30 transition-all cursor-crosshair">
      <div className="flex items-center space-x-3 mb-4">
        <div className={clsx("w-8 h-8 rounded-xl bg-[var(--bg-panel)] flex items-center justify-center border border-[var(--border-color)] group-hover:scale-110 transition-transform", color)}>
          <Icon size={16} />
        </div>
        <span className="text-[10px] font-black uppercase tracking-widest text-[var(--text-secondary)]">{label}</span>
      </div>
      <div className="text-2xl font-black tracking-tight">{value}</div>
    </div>
  );
}

function ActiveAgentsSection({ agents, onHireRequest }: any) {
  return (
    <div className="p-6 rounded-[24px] bg-[var(--bg-card)] border border-[var(--border-color)] shadow-sm">
      <h3 className="text-xs font-black uppercase tracking-widest text-[var(--text-primary)] mb-6 flex items-center">
        <Bot size={14} className="mr-2 text-gridge-accent" /> Active Fleet
      </h3>
      <div className="space-y-4">
        {agents.length > 0 ? (
          agents.slice(0, 4).map((agent: any) => (
            <div key={agent.role} className="flex items-center justify-between group">
              <div className="flex items-center space-x-3">
                <div className="w-1.5 h-1.5 rounded-full bg-gridge-success shadow-[0_0_8px_rgba(16,185,129,0.6)] animate-pulse" />
                <span className="text-xs font-bold text-[var(--text-primary)] group-hover:text-gridge-accent transition-colors">{agent.name}</span>
              </div>
              <span className="text-[10px] font-black text-gridge-accent uppercase tracking-tighter bg-gridge-accent/5 px-2 py-0.5 rounded border border-gridge-accent/10">1 LIVE</span>
            </div>
          ))
        ) : (
          <div className="text-[11px] font-bold text-[var(--text-secondary)] opacity-50 italic text-center py-4 bg-[var(--bg-panel)] rounded-xl border border-dashed border-[var(--border-color)]">
            No active agents.
          </div>
        )}
      </div>
      <Button
        variant="outline"
        className="w-full mt-8 text-[9px] font-black uppercase tracking-widest h-10 border-[var(--border-color)]"
        onClick={onHireRequest}
      >
        Orchestration Center
      </Button>
    </div>
  );
}

import { AIPromptSuggestions } from '../components/ui/AIPromptSuggestions';

function NewTicketModal({ onClose, onSuccess }: { onClose: () => void, onSuccess: (id: string) => void }) {
  const [value, setValue] = useState("");
  const { showToast } = useToast();

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!value.trim()) {
      showToast('Please specify a requirement.', 'error');
      return;
    }
    showToast('Deployment initialized...', 'success');
    setTimeout(() => {
      onSuccess('GRG-042');
    }, 600);
  };

  const dashboardSuggestions = [
    "카카오페이 결제 연동해줘",
    "장바구니 로딩 속도 최적화",
    "어드민 권한 제어 통합",
    "모바일 반응형 레이아웃 수정"
  ];

  return (
    <div className="fixed inset-0 z-[500] bg-black/60 backdrop-blur-xl flex items-center justify-center p-6 animate-in fade-in duration-300">
      <div className="bg-[var(--bg-card)] rounded-[32px] shadow-[0_30px_100px_rgba(0,0,0,0.5)] border border-[var(--border-color)] w-full max-w-xl overflow-hidden">

        <div className="px-8 py-6 border-b border-[var(--border-color)] flex justify-between items-center">
          <div className="flex flex-col">
            <h2 className="text-xl font-black tracking-tight text-[var(--text-primary)] uppercase">ORCHESTRATE TASK</h2>
            <p className="text-[10px] font-black text-gridge-accent uppercase tracking-widest mt-1">Cross-Agent Synchronization Mode</p>
          </div>
          <button onClick={onClose} className="p-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-black/5 dark:hover:bg-white/5 rounded-full transition-colors"><X size={20} /></button>
        </div>

        <form onSubmit={handleSubmit} className="p-8">
          <div className="group border border-[var(--border-color)] bg-[#0D1525] rounded-[24px] focus-within:ring-2 focus-within:ring-gridge-accent/20 focus-within:border-gridge-accent transition-all overflow-hidden shadow-inner">
            <label className="block text-[8px] font-black text-[var(--text-secondary)] px-6 pt-4 uppercase tracking-[0.2em] opacity-50">Target Objective *</label>
            <textarea
              autoFocus
              value={value}
              onChange={(e) => setValue(e.target.value)}
              className="w-full bg-transparent px-6 py-2 outline-none text-sm font-medium min-h-[140px] resize-none"
              placeholder="Define the scope (e.g., Integrate Toss Payments V3 with Next.js API route...)"
            />

            <div className="px-4 pb-4">
              <AIPromptSuggestions
                suggestions={dashboardSuggestions}
                onSelect={setValue}
                className="mt-0 pt-2 border-t border-[var(--border-color)]/30"
              />
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-[var(--border-color)] flex justify-end space-x-3">
            <Button type="button" variant="ghost" className="font-black uppercase tracking-widest" onClick={onClose}>Discard</Button>
            <Button type="submit" className="font-black uppercase tracking-widest px-8 shadow-xl shadow-gridge-accent/10">Initial Analysis <ChevronRight size={14} className="ml-1" /></Button>
          </div>
        </form>
      </div>
    </div>
  );
}

function X({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18"></line>
      <line x1="6" y1="6" x2="18" y2="18"></line>
    </svg>
  );
}
