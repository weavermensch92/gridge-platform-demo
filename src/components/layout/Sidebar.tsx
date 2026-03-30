import { useState, type ComponentType } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  FileText,
  Bot,
  Archive,
  Moon,
  Sun,
  Plus,
  Inbox as InboxIcon,
  LayoutDashboard,
  Target,
  Search,
  Settings,
  Activity,
  Network,
  ShieldCheck,
  Zap,
  DollarSign,
  Workflow
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useToast } from '../../context/ToastContext';
import { useAgents } from '../../context/AgentContext';
import clsx from 'clsx';

// Tier 1 Teams Mockup
const TEAMS = [
  { id: 't1', name: 'GRIDGE-A', initial: 'M', color: 'bg-indigo-600', dot: 'red' },
  { id: 't2', name: 'Harness', initial: 'H', color: 'bg-emerald-600', dot: 'red' },
  { id: 't3', name: 'Gridge', initial: 'G', color: 'bg-orange-600', dot: 'blue' },
  { id: 't4', name: 'GRIDGE-ai', initial: 'P', color: 'bg-blue-500', dot: 'blue' },
];

const ROLE_ICONS: Record<string, ComponentType<LucideProps>> = {
  pm: Bot,
  spec: Settings,
  designer: Zap,
  frontend: LayoutDashboard,
  backend: Activity,
  qa: ShieldCheck,
};

export default function Sidebar() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const { showToast } = useToast();
  const { agents } = useAgents();
  const [activeTeam, setActiveTeam] = useState(TEAMS[0].id);

  const hiredAgents = agents.filter(a => a.isHired);
  const isActive = (path: string) => pathname === path || (path !== '/' && pathname.startsWith(path));

  return (
    <div className="flex h-screen bg-[#070e1a] text-[#94a3b8] font-sans border-r border-[#1e293b] select-none shadow-2xl">

      {/* Tier 1: Leftmost Logo & Switcher Strip */}
      <div className="w-[72px] flex flex-col items-center py-6 border-r border-[#1e293b] shrink-0 bg-[#020617] space-y-6 overflow-y-auto no-scrollbar">

        {/* Core Logo (GRIDGE-ai Style) */}
        <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center shadow-[0_0_20px_rgba(255,255,255,0.1)] cursor-pointer hover:scale-105 transition-transform" onClick={() => navigate('/')}>
          <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white">
            <GridgeAiIcon size={20} />
          </div>
        </div>

        {/* Personal Dashboard Mode (Wizard icon / Personal) */}
        <button
          onClick={() => showToast('Personal Dashboard mode activated.', 'info')}
          className="w-12 h-12 rounded-full overflow-hidden border-2 border-transparent hover:border-white transition-all hover:scale-110"
        >
          <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Wizard" alt="Personal" className="w-full h-full bg-indigo-900" />
        </button>

        <div className="w-8 h-[1px] bg-[#1e293b]" />

        {/* Teams Switcher */}
        <div className="flex-1 w-full flex flex-col items-center space-y-4">
          {TEAMS.map(team => (
            <button
              key={team.id}
              onClick={() => setActiveTeam(team.id)}
              className={clsx(
                "relative w-12 h-12 rounded-full flex items-center justify-center font-black text-lg text-white transition-all shadow-lg active:scale-95 group",
                team.color,
                activeTeam === team.id ? "ring-2 ring-white ring-offset-2 ring-offset-[#020617]" : "opacity-60 hover:opacity-100"
              )}
            >
              {team.initial}
              {team.dot && (
                <div className={clsx(
                  "absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full border-2 border-[#020617] scale-100 group-hover:scale-110 transition-transform",
                  team.dot === 'red' ? 'bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.6)]' : 'bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.6)]'
                )}></div>
              )}
            </button>
          ))}

          <button
            className="w-12 h-12 rounded-full border-2 border-dashed border-[#1e293b] flex items-center justify-center text-[#475569] hover:border-white hover:text-white transition-colors"
            onClick={() => showToast('Team creation simulation...', 'info')}
          >
            <Plus size={20} />
          </button>
        </div>

        {/* Bottom Settings toggle/Theme */}
        <button onClick={toggleTheme} className="w-12 h-12 flex items-center justify-center hover:bg-white/5 rounded-full transition-colors">
          {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
        </button>
      </div>

      {/* Tier 2: Refined Menu (GRIDGE-A Layout) */}
      <div className="w-[260px] flex flex-col h-full bg-[#070e1a]">

        {/* Header Container */}
        <div className="h-[72px] flex items-center justify-between px-6 border-b border-[#1e293b]/50">
          <span className="text-sm font-black tracking-widest text-white uppercase">{TEAMS.find(t => t.id === activeTeam)?.name}</span>
          <button className="p-2 hover:bg-white/5 rounded-lg text-[#64748b] hover:text-white transition-colors">
            <Search size={16} />
          </button>
        </div>

        {/* Navigation Content */}
        <div className="flex-1 overflow-y-auto px-4 py-4 custom-scrollbar space-y-8 no-scrollbar">

          {/* TOP CORE ACTIONS */}
          <div className="space-y-1">
            <NavButton onClick={() => showToast('Initializing sub-ticket analysis...', 'info')} icon={Plus} label="New Issue" />
            <NavButton
              to="/"
              icon={LayoutDashboard}
              label="Dashboard"
              active={isActive('/')}
              badge={hiredAgents.length > 0 ? "1 live" : undefined}
              badgeColor="blue"
            />
            <NavButton to="/inbox" icon={InboxIcon} label="Inbox" active={isActive('/inbox')} />
            <NavButton to="/pipeline" icon={Workflow} label="Pipeline" active={isActive('/pipeline')} />
          </div>

          {/* WORK SECTION */}
          <div>
            <div className="px-3 mb-2 text-[10px] font-black text-[#475569] uppercase tracking-[0.2em] flex items-center justify-between">
              <span>Work</span>
            </div>
            <div className="space-y-0.5">
              <NavButton to="/board" icon={FileText} label="Issues" active={isActive('/board')} />
              <NavButton to="/routines" icon={Activity} label="Routines" active={isActive('/routines')} beta />
              <NavButton to="/goals" icon={Target} label="Goals" active={isActive('/goals')} />
            </div>
          </div>

          {/* PROJECTS SECTION */}
          <div>
            <div className="px-3 mb-2 text-[10px] font-black text-[#475569] uppercase tracking-[0.2em] flex items-center justify-between">
              <span>Projects</span>
              <Plus size={12} className="cursor-pointer hover:text-white" onClick={() => showToast('Initializing checkout v3...', 'info')} />
            </div>
            <div className="space-y-0.5">
              <NavButton icon={() => <div className="w-2.5 h-2.5 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.4)]" />} label="Onboarding" to="/onboarding" active={isActive('/onboarding')} />
              <NavButton icon={() => <div className="w-2.5 h-2.5 rounded-full bg-indigo-500" />} label="Checkout V2" onClick={() => showToast('Deploying V2...', 'info')} />
            </div>
          </div>

          {/* AGENTS SECTION (Interactive) */}
          <div>
            <div className="px-3 mb-2 text-[10px] font-black text-[#475569] uppercase tracking-[0.2em] flex items-center justify-between">
              <span>Agents</span>
              <Plus size={12} className="cursor-pointer hover:text-white" onClick={() => navigate('/agents')} />
            </div>
            <div className="space-y-0.5">
              {hiredAgents.map(agent => (
                <NavButton
                  key={agent.role}
                  icon={ROLE_ICONS[agent.role] || Bot}
                  label={agent.name}
                  badge="1 live"
                  badgeColor="blue"
                  onClick={() => showToast(`${agent.name} is orchestrating tasks.`, 'info')}
                />
              ))}
              {hiredAgents.length === 0 && (
                <div className="px-4 py-3 text-[10px] font-bold text-[#475569] italic bg-[#0f172a]/50 rounded-xl border border-dashed border-[#1e293b]">
                  No active AI agents
                </div>
              )}
            </div>
          </div>

          {/* AiOPS / COMPANY SECTION */}
          <div>
            <div className="px-3 mb-2 text-[10px] font-black text-[#475569] uppercase tracking-[0.2em]">COMPANY</div>
            <div className="space-y-0.5">
              <NavButton to="/aiops" icon={Network} label="Org / AiOPS" active={isActive('/aiops')} />
              <NavButton to="/archive" icon={Archive} label="Skills / Archive" active={isActive('/archive')} />
              <NavButton to="/costs" icon={DollarSign} label="Costs" active={isActive('/costs')} />
              <NavButton icon={Activity} label="Activity Log" onClick={() => showToast('Audit logging...', 'info')} />
              <NavButton icon={Settings} label="Settings" onClick={() => showToast('Preferences...', 'info')} />
            </div>
          </div>

        </div>

        {/* User Footer Profile */}
        <div className="mt-auto border-t border-[#1e293b]/50 p-6 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-pink-500 to-amber-500 shadow-xl border-2 border-white/10 flex items-center justify-center font-bold text-white text-xs">
              U
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-black text-white">Administrator</span>
              <span className="text-[9px] font-bold text-[#64748b] tracking-wider">gridge.ai/dev</span>
            </div>
          </div>
          <ChevronRight size={14} />
        </div>

      </div>
    </div>
  );
}

// Reusable Navigation Button Component
function NavButton({ to, icon: Icon, label, onClick, active, badge, badgeColor, beta }: any) {
  const content = (
    <>
      <div className="flex items-center">
        <div className={clsx(
          "w-6 h-6 mr-3 flex items-center justify-center transition-colors",
          active ? "text-white" : "text-[#64748b] group-hover/btn:text-white"
        )}>
          <Icon size={16} />
        </div>
        <span className={clsx(
          "text-xs font-black tracking-tight transition-colors",
          active ? "text-white" : "text-[#94a3b8] group-hover/btn:text-white"
        )}>
          {label}
        </span>
      </div>
      <div className="flex items-center space-x-2">
        {beta && <span className="text-[8px] font-black text-amber-500 bg-amber-500/10 px-1.5 py-0.5 rounded border border-amber-500/20 uppercase tracking-tighter">Beta</span>}
        {badge && (
          <div className="flex items-center">
            <span className={clsx(
              "w-1.5 h-1.5 rounded-full mr-2",
              badgeColor === 'blue' ? 'bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.6)]' : 'bg-red-500'
            )}></span>
            <span className="text-[10px] font-black text-[#0ea5e9] tracking-tighter">{badge}</span>
          </div>
        )}
      </div>
    </>
  );

  const className = clsx(
    "flex items-center justify-between w-full px-3 py-2.5 rounded-xl transition-all group/btn",
    active ? "bg-[#0f172a] shadow-lg border border-[#1e293b]" : "hover:bg-white/5"
  );

  if (to) {
    return <Link to={to} className={className}>{content}</Link>;
  }

  return (
    <button onClick={onClick} className={className}>
      {content}
    </button>
  );
}

// Shorthand icon for GRIDGE-ai
function GridgeAiIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48" />
    </svg>
  );
}

function ChevronRight({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 18l6-6-6-6" />
    </svg>
  );
}

import type { LucideProps } from 'lucide-react';
