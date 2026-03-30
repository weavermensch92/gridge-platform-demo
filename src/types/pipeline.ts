export type TaskStatus = 'done' | 'active' | 'hitl' | 'pending';
export type NodeStatus = 'done' | 'active' | 'hitl' | 'pending';

export interface PipelineTask {
  id: string;
  name: string;
  desc: string;
  status: TaskStatus;
  isHITL: boolean;
  skills?: string[];
  archiveRef?: string;
  type: 'auto' | 'hitl';
  [key: string]: unknown; // React Flow compatibility
}

export interface PipelineNode {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  status: NodeStatus;
  progress: number;
  tasks: PipelineTask[];
  skills?: string[];
  archiveRef?: string;
  hitlMessage?: string;
  isParallel?: boolean;
  [key: string]: unknown; // React Flow compatibility
}

export interface PipelineData {
  ticketId: string;
  ticketTitle: string;
  currentStage: string;
  totalStages: number;
  estimatedCost: string;
  skillReuseRate: number;
  hitlCount: number;
  nodes: PipelineNode[];
}
