import { useState } from 'react';
import { 
  ChevronDown
} from 'lucide-react';
import type { PipelineData, PipelineNode, PipelineTask, TaskStatus, NodeStatus } from '../../types/pipeline';
import clsx from 'clsx';

interface PipelineViewProps {
  data: PipelineData;
  onNodeClick?: (nodeId: string) => void;
  onHITLAction?: (nodeId: string) => void;
}

// ─── 서브 컴포넌트: TaskStep 아이콘 ──────────────────────
function TaskStepIcon({ status, isHITL }: { status: TaskStatus; isHITL: boolean }) {
  if (status === 'done') {
    return (
      <div className="w-[18px] h-[18px] rounded-full flex items-center justify-center text-[8px] font-bold flex-shrink-0 mt-0.5 bg-green-900/30 text-green-400 border border-green-800">
        ✓
      </div>
    );
  }
  if (status === 'hitl' || isHITL) {
    return (
      <div className="w-[18px] h-[18px] rounded-full flex items-center justify-center text-[8px] font-bold flex-shrink-0 mt-0.5 bg-amber-900/30 text-amber-400 border border-amber-700">
        !
      </div>
    );
  }
  if (status === 'active') {
    return (
      <div className="w-[18px] h-[18px] rounded-full flex items-center justify-center text-[8px] font-bold flex-shrink-0 mt-0.5 bg-blue-900/30 text-blue-400 border border-blue-700 animate-pulse">
        ●
      </div>
    );
  }
  return (
    <div className="w-[18px] h-[18px] rounded-full flex items-center justify-center text-[8px] font-bold flex-shrink-0 mt-0.5 bg-[#0D1B2E] text-slate-500 border border-[#1E3A5F]">
      ·
    </div>
  );
}

// ─── 서브 컴포넌트: 태스크 아이템 ────────────────────────
function TaskItem({ task }: { task: PipelineTask }) {
  return (
    <div className={clsx(
      'flex gap-2 px-3 py-[7px] border-b border-[#0D1B2E] items-start last:border-b-0',
      task.isHITL && 'bg-amber-950/20'
    )}>
      <TaskStepIcon status={task.status} isHITL={task.isHITL} />
      <div className="flex-1 min-w-0">
        <div className={clsx(
          'text-[11px] text-slate-300 leading-snug font-sans',
          task.isHITL && 'text-amber-400'
        )}>
          {task.name}
        </div>
        <div className="text-[10px] text-slate-500 mt-0.5 leading-snug font-sans">
          {task.desc}
        </div>
        {(task.skills?.length || task.archiveRef || task.type) && (
          <div className="flex gap-1 mt-1 flex-wrap">
            {task.type === 'auto' && !task.isHITL && (
              <span className="text-[9px] px-1 py-0 rounded bg-blue-950/40 text-blue-400 border border-blue-900/50">
                AI 자율
              </span>
            )}
            {task.isHITL && (
              <span className="text-[9px] px-1 py-0 rounded bg-amber-950/40 text-amber-400 border border-amber-900/50">
                HITL
              </span>
            )}
            {task.skills?.map(skill => (
              <span key={skill} className="text-[9px] px-1 py-0 rounded bg-purple-950/40 text-purple-300 border border-purple-900/50">
                ⚡ {skill}
              </span>
            ))}
            {task.archiveRef && (
              <span className="text-[9px] px-1 py-0 rounded bg-teal-950/40 text-teal-400 border border-teal-900/50">
                ↗ {task.archiveRef}
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── 서브 컴포넌트: 파이프라인 노드 ──────────────────────
function PipelineNodeItem({
  node,
  onNodeClick,
  onHITLAction,
}: {
  node: PipelineNode;
  onNodeClick?: (id: string) => void;
  onHITLAction?: (id: string) => void;
}) {
  const [expanded, setExpanded] = useState(node.status === 'hitl');

  const borderClass = {
    done:    'border-green-800',
    hitl:    'border-amber-600 shadow-[0_0_10px_rgba(186,117,23,0.15)]',
    active:  'border-blue-600',
    pending: 'border-[#1E3A5F] opacity-40',
  }[node.status];

  const progressColorClass = {
    done:    'bg-green-700',
    hitl:    'bg-amber-600',
    active:  'bg-blue-500 font-black',
    pending: 'bg-[#1E3A5F]',
  }[node.status];

  const badgeEl = {
    done: (
      <span className="inline-flex items-center gap-1 text-[9px] px-1.5 py-0 rounded-full bg-green-900/30 text-green-400 border border-green-800/50">
        <span className="w-1 h-1 rounded-full bg-green-400 inline-block" /> 완료
      </span>
    ),
    hitl: (
      <span className="inline-flex items-center gap-1 text-[9px] px-1.5 py-0 rounded-full bg-amber-900/30 text-amber-400 border border-amber-700/50">
        <span className="w-1 h-1 rounded-full bg-amber-400 inline-block animate-pulse" /> 승인 대기
      </span>
    ),
    active: (
      <span className="inline-flex items-center gap-1 text-[9px] px-1.5 py-0 rounded-full bg-blue-900/30 text-blue-400 border border-blue-700/50">
        <span className="w-1 h-1 rounded-full bg-blue-400 inline-block animate-pulse" /> 실행중
      </span>
    ),
    pending: (
      <span className="inline-flex items-center gap-1 text-[9px] px-1.5 py-0 rounded-full bg-[#112240] text-slate-500 border border-[#1E3A5F]">
        <span className="w-1 h-1 rounded-full bg-slate-500 inline-block" /> 대기
      </span>
    ),
  }[node.status];

  return (
    <div className="w-[188px] flex-shrink-0">
      <div
        className={clsx(
          'bg-[#112240] rounded-[10px] border overflow-hidden cursor-pointer transition-colors',
          borderClass,
          node.status !== 'pending' && 'hover:border-blue-500'
        )}
        onClick={() => {
          setExpanded(v => !v);
          onNodeClick?.(node.id);
        }}
      >
        {/* 노드 헤더 */}
        <div className="px-3 pt-2.5 pb-2">
          <div className="flex items-center gap-1.5 mb-1">
            <div className="w-[22px] h-[22px] rounded-[5px] flex items-center justify-center text-[12px] flex-shrink-0 bg-white/5">
              {node.icon}
            </div>
            <span className="text-[12px] font-medium text-slate-200 flex-1 font-sans truncate">
              {node.title}
            </span>
            <span className={clsx(
              'text-[9px] text-slate-500 ml-auto transition-transform flex-shrink-0',
              expanded && 'rotate-180'
            )}>
              <ChevronDown size={14} />
            </span>
          </div>
          <div className="text-[10px] text-slate-500 leading-snug mb-1.5 font-sans">
            {node.subtitle}
          </div>
          <div className="flex flex-wrap gap-1">
            {badgeEl}
            {node.skills && node.skills.length > 0 && (
              <span className="text-[9px] px-1.5 py-0 rounded-full bg-purple-950/30 text-purple-300 border border-purple-900/50">
                ⚡ skill ×{node.skills.length}
              </span>
            )}
            {node.archiveRef && (
              <span className="text-[9px] px-1.5 py-0 rounded-full bg-teal-950/30 text-teal-400 border border-teal-900/50">
                ↗ {node.archiveRef}
              </span>
            )}
          </div>
        </div>

        {/* 프로그레스 바 */}
        <div className="h-[2px] mx-3 mb-2.5 bg-[#1E3A5F] rounded-full overflow-hidden">
          <div
            className={clsx('h-full rounded-full transition-all duration-500', progressColorClass)}
            style={{ width: `${node.progress}%` }}
          />
        </div>

        {/* 펼쳐진 태스크 목록 */}
        {expanded && (
          <div className="border-t border-[#1E3A5F]">
            {node.tasks.map(task => (
              <TaskItem key={task.id} task={task} />
            ))}
          </div>
        )}

        {/* HITL 배너 */}
        {node.status === 'hitl' && node.hitlMessage && (
          <div
            className="flex items-center gap-1.5 bg-amber-950/20 border-t border-amber-900/30 px-3 py-1.5 cursor-pointer hover:bg-amber-950/30 transition-colors"
            onClick={e => {
              e.stopPropagation();
              onHITLAction?.(node.id);
            }}
          >
            <div className="w-4 h-4 rounded-full bg-amber-600 text-white flex items-center justify-center text-[8px] font-bold flex-shrink-0">
              !
            </div>
            <span className="text-[10px] text-amber-400 font-sans">{node.hitlMessage}</span>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── 서브 컴포넌트: 엣지 연결선 ──────────────────────────
function Edge({ status }: { status: NodeStatus }) {
  const colorClass = {
    done:    'bg-green-800',
    hitl:    'bg-amber-700',
    active:  'bg-blue-700',
    pending: 'bg-[#1E3A5F]',
  }[status];

  const arrowClass = {
    done:    'border-l-green-800',
    hitl:    'border-l-amber-700',
    active:  'border-l-blue-700',
    pending: 'border-l-[#1E3A5F]',
  }[status];

  return (
    <div className="flex items-center pt-[26px] flex-shrink-0">
      <div className={clsx('w-6 h-[1.5px] relative flex-shrink-0', colorClass)}>
        <div className={clsx(
          'absolute right-[-4px] top-[-3.5px] w-0 h-0',
          'border-t-[4px] border-t-transparent',
          'border-b-[4px] border-b-transparent',
          'border-l-[5px]',
          arrowClass
        )} />
      </div>
    </div>
  );
}

// ─── 서브 컴포넌트: 병렬 분기 커넥터 ────────────────────
function ForkConnector() {
  return (
    <div className="flex-shrink-0 w-6" style={{ height: '300px' }}>
      <div className="flex flex-col h-full items-end">
        {/* 위쪽 분기 */}
        <div className="flex-1 flex items-center justify-end">
          <div className="w-6 h-[1.5px] bg-[#1E3A5F] relative">
            <div className="absolute right-[-4px] top-[-3.5px] w-0 h-0 border-t-[4px] border-t-transparent border-b-[4px] border-b-transparent border-l-[5px] border-l-[#1E3A5F]" />
          </div>
        </div>
        {/* 세로 연결 */}
        <div className="w-[1.5px] bg-[#1E3A5F] -my-[1px]" style={{ height: '140px' }} />
        {/* 아래쪽 분기 */}
        <div className="flex-1 flex items-center justify-end">
          <div className="w-6 h-[1.5px] bg-[#1E3A5F] relative">
            <div className="absolute right-[-4px] top-[-3.5px] w-0 h-0 border-t-[4px] border-t-transparent border-b-[4px] border-b-transparent border-l-[5px] border-l-[#1E3A5F]" />
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── 메인 컴포넌트 ────────────────────────────────────────
export function PipelineView({ data, onNodeClick, onHITLAction }: PipelineViewProps) {
  // 병렬 노드 추출
  const parallelNodes = data.nodes.filter(n => n.isParallel);

  // 상위 노드 구조 구성
  const specIdx = data.nodes.findIndex(n => n.id === 'spec');
  const beforeParallel = data.nodes.slice(0, specIdx + 1);
  const afterParallel = data.nodes.slice(specIdx + 3); // spec(2) be(3) fe(4) -> qa(5)

  return (
    <div className="bg-[#070E1A] rounded-xl p-6 overflow-x-auto min-h-[500px] border border-[#1E3A5F] font-mono custom-scrollbar">
      {/* 상단 헤더 */}
      <div className="flex items-center gap-3 mb-8 pb-5 border-b border-[#1E3A5F]/50">
        <div className="bg-[#112240] border border-[#1E3A5F] rounded-md px-3 py-1.5 text-[11px] text-blue-400 font-bold tracking-wider">
          {data.ticketId}
        </div>
        <div className="text-[14px] font-bold text-slate-100 font-sans tracking-tight">
          {data.ticketTitle}
        </div>
        <div className="ml-auto text-[11px] text-slate-500 font-sans flex items-center gap-2">
          <span className="bg-white/5 px-2 py-0.5 rounded">단계 {data.nodes.findIndex(n => n.status === 'hitl' || n.status === 'active') + 1}/{data.totalStages}</span>
          <span className="text-[#0EA5E9] font-bold">{data.currentStage}</span>
        </div>
      </div>

      {/* 파이프라인 그래프 영역 */}
      <div className="flex items-start gap-0 min-w-fit px-4">
        {/* 병렬 이전 노드들 */}
        {beforeParallel.map((node) => (
          <div key={node.id} className="flex items-start">
            <PipelineNodeItem node={node} onNodeClick={onNodeClick} onHITLAction={onHITLAction} />
            <Edge status={data.nodes[data.nodes.indexOf(node) + 1]?.status ?? 'pending'} />
          </div>
        ))}

        {/* 병렬 분기 영역 (BE / FE) */}
        {parallelNodes.length > 0 && (
          <>
            <ForkConnector />
            <div className="flex flex-col gap-4 flex-shrink-0">
              {parallelNodes.map(node => (
                <PipelineNodeItem key={node.id} node={node} onNodeClick={onNodeClick} onHITLAction={onHITLAction} />
              ))}
            </div>
            <div className="flex-shrink-0 w-6 rotate-180" style={{ height: '300px' }}>
              <div className="flex flex-col h-full items-end">
                <div className="flex-1 flex items-center justify-end">
                  <div className="w-6 h-[1.5px] bg-[#1E3A5F]"></div>
                </div>
                <div className="w-[1.5px] bg-[#1E3A5F] -my-[1px]" style={{ height: '140px' }} />
                <div className="flex-1 flex items-center justify-end">
                  <div className="w-6 h-[1.5px] bg-[#1E3A5F]"></div>
                </div>
              </div>
            </div>
            <Edge status={afterParallel[0]?.status ?? 'pending'} />
          </>
        )}

        {/* 병렬 이후 노드들 */}
        {afterParallel.map((node, idx) => (
          <div key={node.id} className="flex items-start">
            <PipelineNodeItem node={node} onNodeClick={onNodeClick} onHITLAction={onHITLAction} />
            {idx < afterParallel.length - 1 && (
              <Edge status={afterParallel[idx + 1]?.status ?? 'pending'} />
            )}
          </div>
        ))}
      </div>

      {/* 하단 푸터 */}
      <div className="mt-10 pt-5 border-t border-[#1E3A5F]/40 flex flex-wrap gap-8 text-[11px] text-slate-500 font-sans">
        <div className="flex items-center gap-2">
          <span className="text-[#52525b] uppercase font-bold tracking-widest text-[9px]">Status</span>
          <span className="text-slate-300 font-bold">{data.currentStage}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[#52525b] uppercase font-bold tracking-widest text-[9px]">Estimate</span>
          <span className="text-emerald-400 font-bold">{data.estimatedCost}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[#52525b] uppercase font-bold tracking-widest text-[9px]">Skill Reuse</span>
          <span className="text-purple-400 font-bold">{data.skillReuseRate}%</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[#52525b] uppercase font-bold tracking-widest text-[9px]">HITL points</span>
          <span className="text-amber-500 font-bold">{data.hitlCount}회</span>
        </div>
      </div>
    </div>
  );
}
