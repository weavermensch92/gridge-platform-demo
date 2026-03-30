import { createContext, useContext, useState, type ReactNode } from 'react';

export type AgentRole = 'pm' | 'spec' | 'designer' | 'frontend' | 'backend' | 'qa';

export interface Agent {
  id: string;
  name: string;
  role: AgentRole;
  description: string;
  isHired: boolean;
  riskIfRemoved: string;
}

interface AgentContextType {
  agents: Agent[];
  hireAgent: (role: string) => void;
  fireAgent: (role: string) => void;
  isGithubConnected: boolean;
  setIsGithubConnected: (v: boolean) => void;
  hasConfiguredTeam: boolean;
  setHasConfiguredTeam: (v: boolean) => void;
}

const INITIAL_AGENTS: Agent[] = [
  { id: '1', name: 'PM AI', role: 'pm', description: '요구사항 분석 및 태스크 분할 전문 에이전트', isHired: true, riskIfRemoved: 'PM 에이전트를 해제하면 요구사항 분석 및 서브 티켓 자동 생성이 수동으로 전환됩니다.' },
  { id: '2', name: 'Spec Manager AI', role: 'spec', description: '개발 수준 평가 및 기술 스펙 종합 판단 에이전트', isHired: true, riskIfRemoved: 'Spec Manager를 해제하면 기술 부채 분석 및 스펙 고도화 기능이 비활성화됩니다.' },
  { id: '3', name: 'Designer AI', role: 'designer', description: 'UI/UX 설계 및 스타일 가이드 생성 에이전트', isHired: false, riskIfRemoved: 'Designer 에이전트가 없으면 프론트엔드 코드의 디자인 일관성이 보장되지 않을 수 있습니다.' },
  { id: '4', name: 'Frontend AI', role: 'frontend', description: 'React/TypeScript 기반 프론트엔드 구현 에이전트', isHired: true, riskIfRemoved: 'Frontend 에이전트를 해제하면 UI 컴포넌트 자동 구현 프로세스가 중단됩니다.' },
  { id: '5', name: 'Backend AI', role: 'backend', description: 'API 및 데이터베이스 스키마 설계/구현 에이전트', isHired: true, riskIfRemoved: 'Backend 에이전트를 해제하면 서버 로직 및 데이터 관리 자동화가 적용되지 않습니다.' },
  { id: '6', name: 'QA AI', role: 'qa', description: '테스트 코드 작성 및 버그 탐지 전문 에이전트', isHired: false, riskIfRemoved: 'QA 에이전트가 없으면 유닛 테스트 및 버그 자동 탐지율이 저하됩니다.' },
];

const AgentContext = createContext<AgentContextType | undefined>(undefined);

export function AgentProvider({ children }: { children: ReactNode }) {
  const [agents, setAgents] = useState<Agent[]>(INITIAL_AGENTS);
  const [isGithubConnected, setIsGithubConnected] = useState(false);
  const [hasConfiguredTeam, setHasConfiguredTeam] = useState(false);

  const hireAgent = (role: string) => {
    setAgents(prev => prev.map(a => a.role === role ? { ...a, isHired: true } : a));
  };

  const fireAgent = (role: string) => {
    setAgents(prev => prev.map(a => a.role === role ? { ...a, isHired: false } : a));
  };

  return (
    <AgentContext.Provider value={{ 
      agents, 
      hireAgent, 
      fireAgent, 
      isGithubConnected, 
      setIsGithubConnected,
      hasConfiguredTeam,
      setHasConfiguredTeam
    }}>
      {children}
    </AgentContext.Provider>
  );
}

export function useAgents() {
  const context = useContext(AgentContext);
  if (context === undefined) {
    throw new Error('useAgents must be used within an AgentProvider');
  }
  return context;
}
