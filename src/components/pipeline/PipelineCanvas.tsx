import { useCallback, useMemo } from 'react';
import { 
  ReactFlow, 
  Background, 
  Controls, 
  MiniMap, 
  useNodesState, 
  useEdgesState, 
  addEdge,
  type Connection,
  type Edge,
  type Node,
  Panel,
  BackgroundVariant
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';

import { AgentNode, TaskNode } from './nodes/CustomNode';
import type { PipelineData, PipelineNode } from '../../types/pipeline';
import { Button } from '../ui/Button';
import { Search, Plus, Zap } from 'lucide-react';

// ─── NODE TYPES MAPPING ──────────────────────────────────
const nodeTypes = {
  agent: AgentNode,
  task: TaskNode,
};

interface PipelineCanvasProps {
  data: PipelineData;
  onNodeClick?: (nodeId: string) => void;
  onHITLAction?: (nodeId: string) => void;
}

export function PipelineCanvas({ data, onNodeClick, onHITLAction }: PipelineCanvasProps) {
  // 1. Initial Mapping: Transform PipelineNodes into React Flow Nodes
  const initialNodes: Node[] = useMemo(() => {
    return data.nodes.map((n, i) => ({
      id: n.id,
      type: 'agent',
      position: { x: i * 300 + 100, y: 200 },
      data: n,
    }));
  }, [data.nodes]);

  // 2. Initial Edges: Connect Agent Nodes sequentially
  const initialEdges: Edge[] = useMemo(() => {
    const edges: Edge[] = [];
    for (let i = 0; i < data.nodes.length - 1; i++) {
        const current = data.nodes[i];
        const next = data.nodes[i+1];
        
        edges.push({
            id: `e-${current.id}-${next.id}`,
            source: current.id,
            target: next.id,
            animated: current.status === 'active',
            style: { stroke: current.status === 'done' ? '#10B981' : '#1E3A5F', strokeWidth: 2 },
        });
    }
    return edges;
  }, [data.nodes]);

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  // 3. Handle Connection
  const onConnect = useCallback((params: Connection) => setEdges((eds) => addEdge(params, eds)), [setEdges]);

  // 4. Handle Node Click (Expansion Logic)
  const handleNodeClickInternal = useCallback((_event: React.MouseEvent, node: Node) => {
    // Notify parent listener (for right panel or toasts)
    onNodeClick?.(node.id);

    if (node.type !== 'agent') return;
    
    const agentData = node.data as unknown as PipelineNode;
    if (!agentData.tasks || agentData.tasks.length === 0) return;

    // Check if tasks are already expanded
    const firstTaskId = `${node.id}-task-${agentData.tasks[0].id}`;
    const alreadyExpanded = nodes.some(n => n.id === firstTaskId);

    if (alreadyExpanded) {
        // Collapse: Remove task nodes and their edges
        setNodes(nds => nds.filter(n => !n.id.startsWith(`${node.id}-task`)));
        setEdges(eds => eds.filter(e => !e.id.startsWith(`edge-${node.id}-task`)));
        return;
    }

    // Expand: Create task nodes and edges
    const taskNodes: Node[] = agentData.tasks.map((task, i) => ({
        id: `${node.id}-task-${task.id}`,
        type: 'task',
        position: { 
            x: node.position.x + 50, 
            y: node.position.y + 220 + (i * 90) 
        },
        data: task,
    }));

    const taskEdges: Edge[] = taskNodes.map((tn, i) => ({
        id: `edge-${node.id}-task-${i}`,
        source: i === 0 ? node.id : taskNodes[i-1].id,
        target: tn.id,
        animated: tn.data.status === 'active',
        style: { stroke: '#1E3A5F', strokeWidth: 1.5 },
    }));

    setNodes(nds => [...nds, ...taskNodes]);
    setEdges(eds => [...eds, ...taskEdges]);
  }, [nodes, setNodes, setEdges, onNodeClick]);

  return (
    <div className="w-full h-[600px] bg-[#070E1B] rounded-[32px] border border-[#1E3A5F]/40 overflow-hidden relative group">
      
      {/* Canvas Toolbars (n8n Style) */}
      <Panel position="top-left" className="m-6 flex flex-col gap-4">
          <div className="flex items-center gap-3 bg-[#0D1525]/80 backdrop-blur-xl border border-[#1E3A5F]/50 p-2 rounded-2xl shadow-2xl">
              <div className="bg-blue-500/10 p-2 rounded-xl text-blue-500">
                  <Zap size={18} />
              </div>
              <div className="flex flex-col pr-4">
                  <span className="text-[11px] font-black text-white uppercase tracking-tighter">Live Workflow</span>
                  <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">{data.ticketId} • {data.ticketTitle}</span>
              </div>
          </div>
          
          <div className="flex items-center gap-2">
              <Button variant="outline" className="h-10 px-4 rounded-xl border-[#1E3A5F] bg-[#0D1525]/50 backdrop-blur-md text-[10px] font-black uppercase tracking-widest">
                  <Plus size={14} className="mr-2" /> Add Node
              </Button>
              <Button variant="outline" className="h-10 px-4 rounded-xl border-[#1E3A5F] bg-[#0D1525]/50 backdrop-blur-md text-[10px] font-black uppercase tracking-widest">
                  <Search size={14} className="mr-2" /> Search
              </Button>
          </div>
      </Panel>

      <Panel position="top-right" className="m-6 flex flex-col items-end gap-3">
          <div className="bg-[#10B981]/10 border border-[#10B981]/30 px-4 py-2 rounded-full text-[10px] font-black text-[#10B981] uppercase tracking-[0.2em] shadow-[0_0_20px_rgba(16,185,129,0.1)]">
             Stage: {data.currentStage}
          </div>
          {onHITLAction && (
             <Button 
                onClick={() => onHITLAction('Global System Check')}
                className="h-9 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-[10px] font-black uppercase tracking-widest shadow-lg"
             >
                Verify State
             </Button>
          )}
      </Panel>

      {/* Main React Flow Canvas */}
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onNodeClick={handleNodeClickInternal}
        nodeTypes={nodeTypes}
        fitView
        snapToGrid={true}
        snapGrid={[20, 20]}
        defaultEdgeOptions={{
            type: 'smoothstep',
            animated: true,
            style: { stroke: '#1E3A5F', strokeWidth: 2 }
        }}
        className="cursor-crosshair"
      >
        <Background 
            variant={BackgroundVariant.Dots} 
            gap={20} 
            size={1.5} 
            color="#1E3A5F" 
            className="opacity-30"
        />
        <Controls className="bg-[#0D1525]/80 border border-[#1E3A5F] fill-white rounded-xl overflow-hidden shadow-2xl scale-90 -translate-x-4 -translate-y-4" />
        <MiniMap 
            className="bg-[#0D1525]/80 border border-[#1E3A5F] rounded-2xl shadow-2xl overflow-hidden scale-75 origin-bottom-right"
            nodeColor={(n) => {
                if (n.type === 'agent') return '#3B82F6';
                return '#1E3A5F';
            }}
            maskColor="rgba(7, 14, 27, 0.7)"
        />
      </ReactFlow>

      {/* Manual Connection Helper */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 px-6 py-3 bg-[#0D1525]/90 backdrop-blur-2xl border border-white/5 rounded-full shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex items-center gap-4 animate-in slide-in-from-bottom-5 duration-700">
          <div className="flex -space-x-1">
             {[1,2,3].map(i => (
                 <div key={i} className="w-5 h-5 rounded-full bg-blue-500 border-2 border-[#0D1525]" />
             ))}
          </div>
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Double-click a node to focus or Drag handles to connect manually</span>
          <div className="h-4 w-px bg-white/10" />
          <Button variant="ghost" className="h-auto p-0 text-[10px] font-black text-white uppercase tracking-widest hover:text-blue-400">View Docs</Button>
      </div>
    </div>
  );
}
