import { useState } from 'react';
import {
  Plus,
  Filter,
  Search,
  Activity,
  ChevronRight,
  X,
  Bot
} from 'lucide-react';
import clsx from 'clsx';
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  useSensor,
  useSensors,
  closestCorners,
  type DragStartEvent,
  type DragEndEvent,
} from '@dnd-kit/core';
import { arrayMove } from '@dnd-kit/sortable';

import { useToast } from '../context/ToastContext';
import { useAgents } from '../context/AgentContext';
import { Button } from '../components/ui/Button';
import { KanbanColumn } from '../components/kanban/KanbanColumn';
import { KanbanCard, type Issue } from '../components/kanban/KanbanCard';
import MoveAIModal from '../components/modals/MoveAIModal';
import { AIPromptSuggestions } from '../components/ui/AIPromptSuggestions';

// Type definitions for the Kanban Board
type Status = 'Backlog' | 'To Do' | 'In Progress' | 'In Review' | 'Done';

const INITIAL_ISSUES: Issue[] = [
  {
    id: 'GRG-042',
    title: '카카오페이 결제 연동해줘',
    projectId: 'Checkout V2',
    priority: 'Urgent',
    status: 'In Progress',
    assignees: ['backend', 'frontend'],
    comments: 12,
    attachments: 3,
    requiresApproval: false,
    specLevel: 'Critical'
  },
  {
    id: 'GRG-043',
    title: '장바구니 로딩 속도 최적화',
    projectId: 'Performance',
    priority: 'High',
    status: 'To Do',
    assignees: ['frontend', 'pm'],
    comments: 4,
    attachments: 0,
    specLevel: 'Elite'
  },
  {
    id: 'GRG-038',
    title: '결제 실패 시 재시도 로직 구현',
    projectId: 'Checkout V2',
    priority: 'Medium',
    status: 'In Review',
    assignees: ['backend', 'qa'],
    comments: 8,
    attachments: 1,
    requiresApproval: true,
    specLevel: 'Standard'
  },
  {
    id: 'GRG-045',
    title: '어드민 권한 제어 통합',
    projectId: 'Security',
    priority: 'High',
    status: 'Backlog',
    assignees: [],
    comments: 2,
    attachments: 5,
    specLevel: 'Elite'
  },
  {
    id: 'GRG-031',
    title: '토스페이먼츠 연동',
    projectId: 'Checkout V1',
    priority: 'High',
    status: 'Done',
    assignees: ['backend', 'frontend', 'qa'],
    comments: 34,
    attachments: 12,
    specLevel: 'Standard'
  }
];

const COLUMNS: { id: Status; title: string }[] = [
  { id: 'Backlog', title: 'Backlog' },
  { id: 'To Do', title: 'To Do' },
  { id: 'In Progress', title: 'In Progress' },
  { id: 'In Review', title: 'In Review' },
  { id: 'Done', title: 'Done' }
];

export default function Board() {
  const { agents } = useAgents();
  const [issues, setIssues] = useState<Issue[]>(INITIAL_ISSUES);
  const [viewMode, setViewMode] = useState<'Board' | 'List' | 'Timeline'>('Board');
  const [searchQuery, setSearchQuery] = useState('');
  const [isNewIssueModalOpen, setIsNewIssueModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');

  // DND / AI Confirmation Move State
  const [activeIssue, setActiveIssue] = useState<Issue | null>(null);
  const [pendingMove, setPendingMove] = useState<{ issueId: string, overStatus: Status } | null>(null);
  const [isMoveModalOpen, setIsMoveModalOpen] = useState(false);

  const { showToast } = useToast();

  // Sensors for DND
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event;
    const issueId = active.id as string;
    const issue = issues.find(i => i.id === issueId);
    if (issue) setActiveIssue(issue);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over) {
      setActiveIssue(null);
      return;
    }

    const activeId = active.id as string;
    const overId = over.id as string;

    // 1. Find the active issue
    const activeIssue = issues.find(i => i.id === activeId);
    if (!activeIssue) {
      setActiveIssue(null);
      return;
    }

    // 2. Identify target status (Column or Status of the target card)
    let overStatus: Status | undefined;

    // Check if drop target is a column status directly
    const directColumn = COLUMNS.find(col => col.id === overId);
    if (directColumn) {
      overStatus = directColumn.id;
    } else {
      // Check if dropped over another issue, and get its status
      const targetIssue = issues.find(i => i.id === overId);
      if (targetIssue) {
        overStatus = targetIssue.status as Status;
      }
    }

    // 3. Handle Status Change with Modal if different, otherwise handle Sorting
    if (overStatus && activeIssue.status !== overStatus) {
      // Intercept: Show Confirmation Modal ONLY if AI is active (In Progress / In Review)
      const isActiveAI = activeIssue.status === 'In Progress' || activeIssue.status === 'In Review';

      if (isActiveAI) {
        setPendingMove({ issueId: activeId, overStatus });
        setIsMoveModalOpen(true);
      } else {
        // Just move immediately for other statuses (Backlog, To Do, Done)
        applyMove(activeId, overStatus);
        showToast(`티켓이 ${overStatus} 단계로 이동되었습니다.`, 'success');
      }
    } else if (activeId !== overId) {
      // Logic for sorting within the same column
      setIssues((items) => {
        const oldIndex = items.findIndex(i => i.id === activeId);
        const newIndex = items.findIndex(i => i.id === overId);
        return arrayMove(items, oldIndex, newIndex);
      });
    }

    setActiveIssue(null);
  };

  const handleConfirmMove = (policy: 'finish' | 'as-is') => {
    if (!pendingMove) return;

    const { issueId, overStatus } = pendingMove;

    if (policy === 'finish') {
      showToast(`AI가 현재 컨텍스트를 분석하고 작업을 마무리 중입니다...`, 'info');
      // Simulate orchestration delay
      setTimeout(() => {
        applyMove(issueId, overStatus);
        showToast(`AI가 컨텍스트 이관을 완료했습니다. [${issueId}]가 ${overStatus} 단계로 진입합니다.`, 'success');
      }, 1500);
    } else {
      applyMove(issueId, overStatus);
      showToast(`티켓 상태가 ${overStatus}로 즉시 변경되었습니다.`, 'success');
    }

    setIsMoveModalOpen(false);
    setPendingMove(null);
  };

  const applyMove = (id: string, status: Status) => {
    setIssues(prev => prev.map(i => i.id === id ? { ...i, status } : i));
  };

  const handleCreateIssue = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) {
      showToast('이슈 제목을 입력해주세요.', 'error');
      return;
    }

    const newIssue: Issue = {
      id: `GRG-0${Math.floor(Math.random() * 50) + 50}`,
      title: newTitle,
      projectId: 'General',
      priority: 'Medium',
      status: 'Backlog',
      assignees: ['pm'],
      comments: 0,
      attachments: 0,
      specLevel: 'Standard'
    };

    setIssues(prev => [newIssue, ...prev]);
    setIsNewIssueModalOpen(false);
    setNewTitle('');
    showToast(`새 티켓 [${newIssue.id}] 생성이 완료되었습니다. AI 분석을 시작합니다.`, 'success');
  };

  const filteredIssues = issues.filter(i => i.title.toLowerCase().includes(searchQuery.toLowerCase()) || i.id.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <div className="flex flex-col h-full bg-[#fafafa] dark:bg-[#070E1B] font-sans overflow-hidden relative select-none">

      {/* GRIDGE-ai Inspired Sub-header */}
      <div className="px-8 py-4 border-b border-[var(--border-color)] bg-[var(--bg-card)]/50 backdrop-blur-md flex items-center justify-between z-10 shrink-0">
        <div className="flex items-center space-x-6">
          <div className="flex flex-col">
            <h1 className="text-xl font-black tracking-tighter text-[var(--text-primary)] uppercase">ISSUES</h1>
            <div className="flex items-center text-[10px] font-bold text-gridge-accent/80 uppercase tracking-widest mt-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-gridge-accent mr-1.5 animate-pulse"></span>
              AI Workflow Active
            </div>
          </div>

          <div className="h-8 w-px bg-[var(--border-color)]/50"></div>

          <nav className="flex space-x-1 bg-[var(--bg-panel)] p-1 rounded-lg border border-[var(--border-color)] shadow-inner">
            {['Board', 'List', 'Timeline'].map(mode => (
              <button
                key={mode}
                onClick={() => setViewMode(mode as any)}
                className={clsx(
                  "px-4 py-1.5 text-xs font-black uppercase tracking-widest rounded-md transition-all",
                  viewMode === mode
                    ? "bg-[var(--bg-card)] text-[var(--text-primary)] shadow-sm scale-105 border border-[var(--border-color)]/50"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] opacity-60 hover:opacity-100"
                )}
              >
                {mode}
              </button>
            ))}
          </nav>
        </div>

        <div className="flex items-center space-x-4">
          <div className="relative group">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-secondary)] group-focus-within:text-gridge-accent transition-colors" />
            <input
              type="text"
              placeholder="Search tickets..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 pr-4 py-2 text-xs font-medium bg-[var(--bg-panel)] border border-[var(--border-color)] rounded-full outline-none focus:ring-2 focus:ring-gridge-accent/20 focus:border-gridge-accent transition-all w-64 text-[var(--text-primary)]"
            />
          </div>
          <Button
            variant="outline"
            className="text-[10px] font-black uppercase tracking-widest h-9 border-[var(--border-color)]"
            onClick={() => showToast('Deep AI context filtering activated.', 'info')}
          >
            <Filter size={14} className="mr-2" /> Filter
          </Button>
          <Button
            onClick={() => setIsNewIssueModalOpen(true)}
            className="text-[10px] font-black uppercase tracking-widest h-9 shadow-lg shadow-gridge-accent/10"
          >
            <Plus size={14} className="mr-1" /> New Issue
          </Button>
        </div>
      </div>

      {/* Kanban Board Area with DnD */}
      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        {viewMode === 'Board' ? (
          <div className="flex-1 overflow-x-auto overflow-y-hidden p-8 custom-scrollbar">
            <div className="flex h-full space-x-8 w-max">
              {COLUMNS.map(col => (
                <KanbanColumn
                  key={col.id}
                  id={col.id}
                  title={col.title}
                  issues={filteredIssues.filter(i => i.status === col.id)}
                  agents={agents}
                  onCardClick={(id) => showToast(`Ticket Details: ${id}`, 'info')}
                  onAddIssue={() => setIsNewIssueModalOpen(true)}
                />
              ))}
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-[var(--text-secondary)]">
            <div className="text-center p-12 bg-[var(--bg-card)] border border-[var(--border-color)] rounded-[32px] shadow-2xl">
              <Activity size={48} className="mx-auto mb-6 text-gridge-accent opacity-50" />
              <h3 className="text-xl font-black text-[var(--text-primary)] mb-4 uppercase tracking-tighter">{viewMode} View Simulation</h3>
              <p className="text-sm opacity-70 mb-8">Structural orchestration is in progress for this view mode.</p>
              <Button onClick={() => setViewMode('Board')} className="font-black uppercase tracking-widest px-8">Return to Board</Button>
            </div>
          </div>
        )}

        {/* Draggable Overlay (Visual effect while dragging) */}
        <DragOverlay dropAnimation={null}>
          {activeIssue ? (
            <KanbanCard issue={activeIssue} agents={agents} onClick={() => { }} />
          ) : null}
        </DragOverlay>
      </DndContext>

      {/* 1. New Issue Modal */}
      {isNewIssueModalOpen && (
        <div className="fixed inset-0 z-[500] flex items-center justify-center p-6 bg-black/60 backdrop-blur-xl animate-in fade-in duration-300">
          <div className="bg-[var(--bg-card)] w-full max-w-xl rounded-[32px] shadow-[0_30px_100px_rgba(0,0,0,0.5)] border border-[var(--border-color)] overflow-hidden">
            <div className="flex items-center justify-between px-8 py-6 border-b border-[var(--border-color)]">
              <div className="flex flex-col">
                <h2 className="text-xl font-black tracking-tight text-[var(--text-primary)] uppercase italic">NEW TICKET</h2>
                <p className="text-[10px] font-black text-gridge-accent uppercase tracking-widest mt-1">AI Context Allocation Stage</p>
              </div>
              <button onClick={() => setIsNewIssueModalOpen(false)} className="p-2 hover:bg-black/5 dark:hover:bg-white/5 rounded-full text-[var(--text-secondary)] transition-transform hover:rotate-90"><X size={20} /></button>
            </div>
            <form onSubmit={handleCreateIssue} className="p-8">
              <div className="space-y-6">
                <div className="group border border-[var(--border-color)] bg-[#0D1525] rounded-[24px] focus-within:ring-2 focus-within:ring-gridge-accent/20 focus-within:border-gridge-accent transition-all overflow-hidden shadow-inner">
                  <label className="block text-[8px] font-black text-[var(--text-secondary)] px-6 pt-4 uppercase tracking-[0.2em] opacity-50">Requirement Definition</label>
                  <textarea
                    autoFocus
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="Input development objective..."
                    className="w-full bg-transparent px-6 py-2 outline-none text-sm font-medium min-h-[120px] resize-none"
                  />

                  <div className="px-4 pb-4">
                    <AIPromptSuggestions
                      suggestions={["백엔드 연동 API 만들어줘", "UI 버그 수정 및 최적화", "유닛 테스트 코드 작성", "DB 마이그레이션 스크립트"]}
                      onSelect={setNewTitle}
                      className="mt-0 pt-2 border-t border-[var(--border-color)]/30"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] font-black text-[var(--text-secondary)] mb-2 uppercase tracking-widest">Priority Index</label>
                    <select className="w-full bg-[var(--bg-main)] border border-[var(--border-color)] rounded-xl px-4 py-3 outline-none border-[var(--border-color)] text-xs font-black uppercase tracking-widest appearance-none cursor-pointer">
                      <option>Medium</option>
                      <option>High</option>
                      <option>Urgent</option>
                      <option>Low</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-[var(--text-secondary)] mb-2 uppercase tracking-widest">AI Analyst Group</label>
                    <div className="flex items-center px-4 py-3 bg-[var(--bg-panel)] rounded-xl border border-[var(--border-color)] text-xs font-bold shadow-inner">
                      <Bot size={14} className="mr-2 text-gridge-accent" /> PM AI (Auto)
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex justify-end gap-3 mt-10">
                <Button type="button" variant="ghost" onClick={() => setIsNewIssueModalOpen(false)} className="font-black uppercase tracking-widest">Discard</Button>
                <Button type="submit" className="font-black uppercase tracking-widest px-8">Create Ticket <ChevronRight size={14} className="ml-1" /></Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 2. Move Logic Confirmation Modal */}
      <MoveAIModal
        isOpen={isMoveModalOpen}
        onClose={() => {
          setIsMoveModalOpen(false);
          setPendingMove(null);
        }}
        onConfirm={handleConfirmMove}
        issueId={pendingMove?.issueId || ''}
        targetStatus={pendingMove?.overStatus || ''}
      />

    </div>
  );
}
