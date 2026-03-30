import { useState } from 'react';
import {
  X,
  ArrowRight,
  Workflow,
  MousePointer2,
  Lock,
  Zap
} from 'lucide-react';
import { useToast } from '../context/ToastContext';
import ThreePanelLayout from '../components/layout/ThreePanelLayout';
import { PipelineCanvas } from '../components/pipeline/PipelineCanvas';
import type { PipelineData } from '../types/pipeline';
import { Button } from '../components/ui/Button';

const mockPipeline: PipelineData = {
  ticketId: 'GRG-043',
  ticketTitle: '카카오톡 로그인 만들어줘',
  currentStage: '스펙 승인 대기',
  totalStages: 7,
  estimatedCost: '~$0.28',
  skillReuseRate: 62,
  hitlCount: 2,
  nodes: [
    {
      id: 'ticket',
      title: '티켓 발행',
      subtitle: '요구사항 접수 + 아카이브 탐색',
      icon: '🎫',
      status: 'done',
      progress: 100,
      archiveRef: 'GRG-031',
      tasks: [
        { id: 't1', name: '티켓 생성', desc: '요구사항 텍스트 저장', status: 'done', isHITL: false, type: 'auto' },
        { id: 't2', name: '아카이브 탐색', desc: 'GRG-031 카카오페이 연동 발견 (OAuth 62% 일치)', status: 'done', isHITL: false, archiveRef: 'GRG-031', type: 'auto' },
        { id: 't3', name: 'PM AI 배정', desc: 'Heartbeat 즉시 트리거', status: 'done', isHITL: false, type: 'auto' },
      ]
    },
    {
      id: 'pm',
      title: 'PM AI',
      subtitle: '요구사항 분석 & 서브티켓 분리',
      icon: '🤖',
      status: 'done',
      progress: 100,
      tasks: [
        { id: 't4', name: '레포 구조 파악', desc: 'Next.js 14 · Supabase · TypeScript 확인', status: 'done', isHITL: false, type: 'auto' },
        { id: 't5', name: '서브티켓 3개 생성', desc: 'GRG-043-BE / GRG-043-FE / GRG-043-QA', status: 'done', isHITL: false, type: 'auto' },
        { id: 't6', name: '스펙매니저 배정', desc: 'Heartbeat 트리거 + 아카이브 컨텍스트 전달', status: 'done', isHITL: false, type: 'auto' },
      ]
    },
    {
      id: 'spec',
      title: '스펙매니저 AI',
      subtitle: '플랜 제안 + 기술 스펙 작성',
      icon: '📋',
      status: 'hitl',
      progress: 80,
      skills: ['kakao-oauth', 'oauth-integration'],
      archiveRef: 'GRG-031',
      hitlMessage: '플랜 선택 후 다음 단계 실행',
      tasks: [
        { id: 't7', name: '복잡도 분석', desc: '외부 OAuth 1개 · DB 마이그레이션 · FE 콜백 페이지', status: 'done', isHITL: false, type: 'auto' },
        { id: 't8', name: '기존 패턴 매칭', desc: 'kakao-oauth skill 62% 재사용 가능 판단', status: 'done', isHITL: false, skills: ['kakao-oauth'], archiveRef: 'GRG-031', type: 'auto' },
        { id: 't9', name: '플랜 A/B/C 생성', desc: '$0.06 haiku / $0.28 sonnet(권장) / $0.61 full', status: 'done', isHITL: false, type: 'auto' },
        { id: 't10', name: '플랜 선택 — 사람 개입', desc: '플랜 B 권장. 선택 후 BE·FE AI 병렬 시작.', status: 'hitl', isHITL: true, type: 'hitl' },
      ]
    },
    {
      id: 'be',
      title: '백엔드 AI',
      subtitle: 'API + DB + 토큰 처리',
      icon: '⚙️',
      status: 'pending',
      progress: 0,
      isParallel: true,
      skills: ['kakao-oauth', 'supabase-auth', 'jwt-session'],
      tasks: [
        { id: 't11', name: '브랜치 생성', desc: 'feat/grd-043-kakao-be', status: 'pending', isHITL: false, type: 'auto' },
        { id: 't12', name: '카카오 OAuth 콜백 API', desc: '/api/auth/kakao/callback 구현', status: 'pending', isHITL: false, skills: ['kakao-oauth'], type: 'auto' },
      ]
    },
    {
      id: 'fe',
      title: '프론트엔드 AI',
      subtitle: '로그인 버튼 + 콜백 페이지',
      icon: '🎨',
      status: 'pending',
      progress: 0,
      isParallel: true,
      skills: ['auth-button'],
      tasks: [
        { id: 't16', name: '브랜치 생성', desc: 'feat/grd-043-kakao-fe', status: 'pending', isHITL: false, type: 'auto' },
        { id: 't17', name: 'KakaoLoginButton 컴포넌트', desc: '공식 디자인 가이드 준수', status: 'pending', isHITL: false, skills: ['auth-button'], type: 'auto' },
      ]
    },
  ]
};

export default function Pipeline() {
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [rightPanelOpen, setRightPanelOpen] = useState(false);
  const { showToast } = useToast();

  const handleNodeClick = (nodeId: string) => {
    if (nodeId.includes('-task-')) {
      setSelectedNodeId(nodeId);
      setRightPanelOpen(true);
    } else {
      showToast(`${nodeId} AI Agent focus. Clicking expands sub-tasks.`, 'info');
    }
  };

  const mainPanel = (
    <div className="flex flex-col h-full bg-[#050A14] relative overflow-hidden font-sans select-none">
      <div className="absolute inset-0 opacity-10 pointer-events-none"
        style={{ backgroundImage: 'radial-gradient(#1E3A5F 1px, transparent 0)', backgroundSize: '40px 40px' }} />

      <div className="px-8 py-6 border-b border-[#1E3A5F]/40 flex items-center justify-between z-10 shrink-0 bg-[#050A14]/80 backdrop-blur-md">
        <div className="flex items-center gap-6">
          <div className="flex flex-col">
            <h1 className="text-2xl font-black italic tracking-tighter text-white uppercase flex items-center gap-3">
              <Workflow className="text-blue-500" /> Pipeline Flow
            </h1>
            <div className="flex items-center gap-2 mt-1">
              <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">n8n Engine Mode Active</span>
            </div>
          </div>

          <div className="h-8 w-px bg-white/10 mx-2" />

          <nav className="flex items-center gap-1.5 bg-[#0D1525] p-1.5 rounded-2xl border border-[#1E3A5F]/50">
            <Button variant="ghost" className="h-9 px-4 rounded-xl text-[10px] font-black uppercase tracking-widest text-slate-300 hover:text-white bg-white/5 shadow-xl">Canvas View</Button>
            <Button variant="ghost" className="h-9 px-4 rounded-xl text-[10px] font-black uppercase tracking-widest text-[#64748B] hover:text-white">Execution Log</Button>
            <Button variant="ghost" className="h-9 px-4 rounded-xl text-[10px] font-black uppercase tracking-widest text-[#64748B] hover:text-white">Metrics</Button>
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-4 py-2 bg-[#0D1525] border border-[#1E3A5F]/50 rounded-xl">
            <Lock size={12} className="text-amber-500" />
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Auto-Save Active</span>
          </div>
          <Button className="h-10 px-6 rounded-xl text-[10px] font-black uppercase tracking-widest bg-blue-600 hover:bg-blue-500 shadow-lg shadow-blue-500/20">
            Execute <ArrowRight size={14} className="ml-2" />
          </Button>
        </div>
      </div>

      <div className="flex-1 w-full h-full relative p-8 z-10 overflow-hidden">
        <PipelineCanvas
          data={mockPipeline}
          onNodeClick={handleNodeClick}
          onHITLAction={(nodeId) => showToast(`Action required for ${nodeId}`, 'error')}
        />

        <div className="absolute top-12 left-12 flex flex-col gap-2 z-20">
          <div className="flex items-center gap-3 bg-[#0D1525]/90 border border-white/5 p-1.5 rounded-2xl shadow-2xl">
            <div className="w-8 h-8 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-500">
              <MousePointer2 size={16} />
            </div>
            <span className="text-[10px] font-black text-slate-300 pr-3 uppercase tracking-widest">Select Mode</span>
          </div>
        </div>
      </div>
    </div>
  );

  const rightPanelContent = selectedNodeId ? (
    <div className="flex flex-col h-full bg-[#0D1525] overflow-y-auto select-none border-l border-[#1E3A5F]/30 shadow-2xl">
      <div className="p-6 border-b border-[#1E3A5F]/40 font-black flex items-center justify-between sticky top-0 bg-[#0D1525]/95 backdrop-blur-md z-10">
        <div className="flex items-center gap-3">
          <div className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-pulse" />
          <span className="text-[10px] font-black text-white uppercase tracking-widest">Node Inspection</span>
        </div>
        <button onClick={() => setRightPanelOpen(false)} className="p-2 hover:bg-white/5 rounded-2xl text-slate-500 transition-colors">
          <X size={20} />
        </button>
      </div>

      <div className="p-10 space-y-12">
        <div className="relative">
          <div className="absolute -top-6 -left-6 w-24 h-24 bg-blue-500/10 rounded-full blur-3xl" />
          <div className="flex items-center gap-6 relative z-10">
            <div className="w-20 h-20 rounded-[32px] bg-gradient-to-br from-[#112240] to-[#0D1525] border border-[#1E3A5F] flex items-center justify-center text-3xl shadow-2xl">
              <Zap size={32} className="text-blue-500" />
            </div>
            <div className="flex flex-col">
              <h2 className="font-black text-2xl text-white tracking-tighter uppercase italic">{selectedNodeId.split('-').pop()}</h2>
              <p className="text-[10px] font-bold text-blue-500 uppercase tracking-[0.3em] mt-1">Atomic Task Process</p>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest border-b border-white/5 pb-2">Execution Environment</h4>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-5 rounded-3xl bg-[#050A14] border border-white/5 shadow-inner">
              <p className="text-[9px] text-slate-600 uppercase mb-2 font-black tracking-widest text-center">Engine Latency</p>
              <p className="text-xl font-black text-slate-200 text-center tracking-tighter">0.42ms</p>
            </div>
            <div className="p-5 rounded-3xl bg-[#050A14] border border-white/5 shadow-inner">
              <p className="text-[9px] text-slate-600 uppercase mb-2 font-black tracking-widest text-center">Compute Cost</p>
              <p className="text-xl font-black text-slate-200 text-center tracking-tighter">$0.001</p>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest border-b border-white/5 pb-2">Status Logs</h4>
          <div className="space-y-3 font-mono">
            <div className="p-4 rounded-2xl bg-[#050A14]/50 border border-white/5 text-[11px] leading-relaxed">
              <span className="text-blue-500 font-bold mr-3">[2024-03-29 17:34:02]</span>
              <span className="text-slate-300 italic font-medium">Initializing node task orchestration... Success.</span>
            </div>
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-[11px] leading-relaxed">
              <span className="text-emerald-500 font-bold mr-3">[2024-03-29 17:34:05]</span>
              <span className="text-slate-100 font-bold tracking-tight">Requirement analyzed via GRIDGE-ai context. No friction detected.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  ) : (
    <div className="flex flex-col items-center justify-center h-full text-[#334155] space-y-8 bg-[#0D1525]">
      <div className="w-20 h-20 rounded-[40px] border-2 border-dashed border-[#1E3A5F] flex items-center justify-center animate-pulse">
        <ArrowRight size={32} className="opacity-20" />
      </div>
      <div className="text-center group">
        <p className="text-[10px] font-black uppercase tracking-[0.5em] text-slate-600 group-hover:text-blue-500 transition-colors">Select a Task Node</p>
        <p className="text-[9px] font-bold uppercase tracking-widest text-[#1E3A5F] mt-2">To view deep-level orchestration logs</p>
      </div>
    </div>
  );

  return (
    <ThreePanelLayout
      mainPanel={mainPanel}
      rightPanel={rightPanelContent}
      rightPanelOpen={rightPanelOpen}
      onToggleRightPanel={() => setRightPanelOpen(!rightPanelOpen)}
    />
  );
}
