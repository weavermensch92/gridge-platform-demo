import { useState } from 'react';
import {
  TerminalSquare,
  FileBox,
  ShieldAlert,
  Search,
  Filter,
  Bot
} from 'lucide-react';
import { useToast } from '../context/ToastContext';
import clsx from 'clsx';
import { Button } from '../components/ui/Button';

type TabId = 'ai-logs' | 'dev-logs' | 'docs' | 'status';

export default function AiOPS() {
  const [activeTab, setActiveTab] = useState<TabId>('ai-logs');
  const { showToast } = useToast();

  const TABS = [
    { id: 'ai-logs', label: 'AI Prompt Logs', icon: Bot },
    { id: 'dev-logs', label: 'Developer Prompts', icon: TerminalSquare },
    { id: 'docs', label: 'Documentation', icon: FileBox },
    { id: 'status', label: 'Monitoring & Status', icon: ShieldAlert },
  ];

  return (
    <div className="flex flex-col h-full bg-[#070E1A] text-white">
      {/* Header Container */}
      <div className="px-8 pt-8 pb-4 border-b border-[#1E3A5F] bg-[#0A1628]">
        <h1 className="text-2xl font-bold tracking-tight mb-6">AiOPS Dashboard</h1>

        {/* GRIDGE-ai-inspired Minimal Tabs */}
        <div className="flex space-x-6">
          {TABS.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as TabId)}
              className={clsx(
                "flex items-center pb-3 text-sm font-semibold transition-colors border-b-2",
                activeTab === tab.id
                  ? "border-[#0EA5E9] text-[#0EA5E9]"
                  : "border-transparent text-[#94A3B8] hover:text-white"
              )}
            >
              <tab.icon size={16} className="mr-2" />
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Toolbar */}
      <div className="px-8 py-3 border-b border-[#1E3A5F] bg-[#0d1b2e] flex justify-between items-center">
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#64748B]" />
          <input
            type="text"
            placeholder="Search logs & docs..."
            className="pl-9 pr-4 py-1.5 text-sm bg-[#070E1A] border border-[#1E3A5F] rounded-lg outline-none focus:border-[#0EA5E9] transition-colors w-72 text-white"
          />
        </div>
        <div className="flex space-x-3">
          <Button variant="outline" size="sm" className="border-[#1E3A5F] hover:bg-white/5 shadow-none" onClick={() => showToast('권한 레벨 7 이상만 접근 가능합니다.', 'error')}>
            Access Controls
          </Button>
          <Button variant="outline" size="sm" className="border-[#1E3A5F] hover:bg-white/5 shadow-none text-[#94A3B8]">
            <Filter size={16} className="mr-2" /> Filter
          </Button>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
        {activeTab === 'ai-logs' && <AILogsView />}
        {activeTab === 'dev-logs' && <DevLogsView />}
        {activeTab === 'docs' && <DocsView />}
        {activeTab === 'status' && <StatusView />}
      </div>
    </div>
  );
}

// Sub-views Mockup
function AILogsView() {
  return (
    <div className="space-y-4">
      <h2 className="text-lg font-bold mb-4">Prompt Generation History</h2>
      {[1, 2, 3].map(i => (
        <div key={i} className="p-4 rounded-xl border border-[#1E3A5F] bg-[#0A1628] hover:bg-white/5 transition-colors cursor-pointer">
          <div className="flex justify-between items-start mb-2">
            <span className="text-xs font-mono bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded border border-blue-500/20">AGENT_EXECUTION</span>
            <span className="text-[#64748B] text-xs">Today at 14:02:{i}0 PM</span>
          </div>
          <p className="text-sm font-medium mb-3">PM AI generated requirements breakdown for GRG-042</p>
          <div className="text-xs text-[#94A3B8] font-mono bg-[#070E1A] p-3 rounded-lg border border-[#1E3A5F]/50">
            System Prompt: "You are an expert PM. Break down the user's checkout flow request..."
            <br /><br />
            Tokens: 842 In / 412 Out
          </div>
        </div>
      ))}
    </div>
  );
}

function DevLogsView() {
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const DEV_LOGS = [
    {
      id: 1,
      action: "System Override: Auth Logic",
      time: "2h ago",
      clarity: 92,
      tokens: "1.2k",
      latency: "1.4s",
      prompt: "현재 Supabase Auth 미들웨어를 무시하고 로컬 세션으로만 인증을 처리하도록 임시 수정해줘.",
      reason: "디버깅을 위한 격리된 환경 테스트 필요 (User Explicit Instruction)"
    },
    {
      id: 2,
      action: "API Blueprint Injection",
      time: "5h ago",
      clarity: 85,
      tokens: "3.4k",
      latency: "2.8s",
      prompt: "다음 OpenAPI 스펙에 맞춰서 /v3/payments 엔드포인트를 설계하고 유효성 검사 로직을 고도화해.",
      reason: "표준 스펙 준수를 위한 수동 컨텍스트 주입"
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-bold">Developer Operation Logs</h2>
        <div className="flex gap-2">
          <span className="text-[10px] font-black text-[#64748B] uppercase tracking-widest border border-[#1E3A5F] px-2 py-1 rounded">Total: 14 overrides</span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {DEV_LOGS.map(log => (
          <div
            key={log.id}
            className="group rounded-2xl border border-[#1E3A5F] bg-[#0A1628] overflow-hidden hover:border-[#0EA5E9]/40 transition-all shadow-lg"
          >
            <div className="p-5 flex items-center justify-between cursor-pointer" onClick={() => setExpandedId(expandedId === log.id ? null : log.id)}>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-gridge-accent/10 border border-gridge-accent/20 flex items-center justify-center text-gridge-accent">
                  <TerminalSquare size={18} />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-white mb-0.5">{log.action}</h3>
                  <p className="text-[10px] text-[#64748B] flex items-center gap-2">
                    <span className="font-mono text-gridge-accent">{log.time}</span> • {log.latency} latency • {log.tokens} tokens
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="flex flex-col items-end">
                  <span className="text-[9px] font-black uppercase text-[#64748B] tracking-widest">Clarity Score</span>
                  <span className="text-sm font-black text-emerald-400">{log.clarity}%</span>
                </div>
                <ChevronDown size={16} className={clsx("text-[#64748B] transition-transform", expandedId === log.id && "rotate-180")} />
              </div>
            </div>

            {expandedId === log.id && (
              <div className="px-5 pb-5 border-t border-[#1E3A5F]/50 bg-black/20 animate-in slide-in-from-top-2 duration-300">
                <div className="mt-4 space-y-4">
                  <div>
                    <label className="text-[9px] font-black text-[#64748B] uppercase tracking-widest mb-1.5 block">Injected Prompt</label>
                    <div className="bg-[#070E1A] p-4 rounded-xl border border-[#1E3A5F] font-mono text-xs text-gridge-accent/90 break-all leading-relaxed">
                      {log.prompt}
                    </div>
                  </div>
                  <div>
                    <label className="text-[9px] font-black text-[#64748B] uppercase tracking-widest mb-1.5 block">Operation Reasoning</label>
                    <div className="text-xs text-[#94A3B8] italic bg-white/5 p-3 rounded-lg border-l-2 border-[#0EA5E9]">
                      {log.reason}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function ChevronDown({ size, className }: { size: number, className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <polyline points="6 9 12 15 18 9"></polyline>
    </svg>
  );
}

function DocsView() {
  return (
    <div className="grid grid-cols-3 gap-4">
      {['API Specification', 'Database Schema v2', 'Auth Flow Sequence', 'E2E Testing Rules'].map(doc => (
        <div key={doc} className="p-5 rounded-xl border border-[#1E3A5F] bg-[#0A1628] hover:border-[#0EA5E9]/50 transition-colors cursor-pointer flex flex-col items-center text-center">
          <FileBox size={32} className="text-[#0EA5E9] mb-3 opacity-80" />
          <h3 className="font-medium text-sm text-white mb-1">{doc}</h3>
          <p className="text-xs text-[#64748B]">Updated 2 days ago</p>
        </div>
      ))}
    </div>
  );
}

function StatusView() {
  return (
    <div className="space-y-6">
      <div className="p-5 border border-emerald-500/20 bg-emerald-500/5 rounded-xl flex items-center">
        <div className="w-3 h-3 rounded-full bg-emerald-500 mr-4 shadow-[0_0_10px_rgba(16,185,129,0.5)]"></div>
        <div>
          <h3 className="font-bold text-emerald-400">All Systems Operational</h3>
          <p className="text-xs text-emerald-500/70 mt-1">마지막 보안 정기 검열: 3시간 전</p>
        </div>
      </div>

      <div className="bg-[#0A1628] rounded-xl border border-[#1E3A5F] p-5">
        <h3 className="font-bold mb-4 border-b border-[#1E3A5F] pb-3">자료 열람 상태 (Access Audit Logs)</h3>
        <div className="text-sm font-mono text-[#94A3B8] space-y-2">
          <p>[13:22:10] admin@gridge.ai accessed "Payment V2 Requirements"</p>
          <p>[12:05:44] (API) GitHub Actions accessed "Deploy Keys"</p>
          <p>[09:15:00] user_23 accessed "System Architecture Docs"</p>
        </div>
      </div>
    </div>
  );
}
