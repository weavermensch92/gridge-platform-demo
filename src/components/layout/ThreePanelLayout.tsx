import { type ReactNode } from 'react';
import clsx from 'clsx';
import { PanelRightClose, PanelRightOpen } from 'lucide-react';

interface ThreePanelLayoutProps {
  leftPanel?: ReactNode;
  mainPanel: ReactNode;
  rightPanel?: ReactNode;
  rightPanelOpen?: boolean;
  onToggleRightPanel?: () => void;
}

export default function ThreePanelLayout({
  leftPanel,
  mainPanel,
  rightPanel,
  rightPanelOpen = false,
  onToggleRightPanel,
}: ThreePanelLayoutProps) {
  return (
    <div className="flex h-full w-full bg-[var(--bg-main)] overflow-hidden">
      {/* Left Panel - Fixed 280px */}
      {leftPanel && (
        <div className="w-[280px] h-full flex flex-col border-r border-[var(--border-color)] bg-[var(--bg-panel)] flex-shrink-0">
          {leftPanel}
        </div>
      )}

      {/* Main Panel - Flexible */}
      <div className="flex-1 flex flex-col min-w-0 h-full bg-[var(--bg-main)] relative">
        {mainPanel}
      </div>

      {/* Right Panel - Collapsible 360px */}
      {rightPanel && (
        <div
          className={clsx(
            "h-full border-l border-[var(--border-color)] bg-[var(--bg-panel)] flex-shrink-0 transition-all duration-300 ease-in-out relative flex flex-col",
            rightPanelOpen ? "w-[360px]" : "w-[40px] items-center"
          )}
        >
          {onToggleRightPanel && (
            <div className={clsx("p-2 flex border-b border-[var(--border-color)]", rightPanelOpen ? "justify-end" : "justify-center")}>
              <button
                onClick={onToggleRightPanel}
                className="p-1 hover:bg-black/5 dark:hover:bg-white/5 rounded text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                title={rightPanelOpen ? "Collapse panel" : "Expand panel"}
              >
                {rightPanelOpen ? <PanelRightClose size={18} /> : <PanelRightOpen size={18} />}
              </button>
            </div>
          )}
          
          <div className={clsx("flex-1 overflow-hidden", rightPanelOpen ? "opacity-100 block" : "opacity-0 hidden")}>
            {rightPanelOpen && rightPanel}
          </div>
        </div>
      )}
    </div>
  );
}
