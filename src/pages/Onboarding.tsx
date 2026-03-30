import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, ChevronRight, Loader2, GitBranch, SquareTerminal, AlertCircle } from 'lucide-react';
import { GithubIcon } from '../components/icons/GithubIcon';
import { Button } from '../components/ui/Button';

const STEPS = [
  'GitHub Connection',
  'Repository Select',
  'Environment Analysis',
];

export default function Onboarding() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisComplete, setAnalysisComplete] = useState(false);

  const handleNext = () => {
    if (currentStep === 3 && !analysisComplete) {
      setIsAnalyzing(true);
      setTimeout(() => {
        setIsAnalyzing(false);
        setAnalysisComplete(true);
      }, 3000);
      return;
    }
    
    if (currentStep < 3) {
      setCurrentStep(prev => prev + 1);
    } else if (analysisComplete) {
      navigate('/');
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-[var(--bg-main)] text-[var(--text-primary)]">
      {/* Header */}
      <header className="h-[60px] border-b border-[var(--border-color)] px-6 flex items-center justify-between">
        <div className="font-bold text-xl tracking-wider text-gridge-accent">GRIDGE</div>
        <div className="flex items-center space-x-2 text-sm">
          {STEPS.map((step, idx) => (
            <div key={idx} className="flex items-center">
              <span className={idx + 1 === currentStep ? "text-gridge-accent font-medium" : "text-[var(--text-secondary)]"}>
                {idx + 1}. {step}
              </span>
              {idx < STEPS.length - 1 && <ChevronRight size={14} className="mx-2 text-[var(--text-secondary)]" />}
            </div>
          ))}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center p-6">
        <div className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl shadow-lg w-full max-w-[720px] overflow-hidden min-h-[400px] flex flex-col">
          <div className="p-8 flex-1">
            {currentStep === 1 && <Step1 />}
            {currentStep === 2 && <Step2 />}
            {currentStep === 3 && <Step3 isAnalyzing={isAnalyzing} analysisComplete={analysisComplete} />}
          </div>
          
          {/* Action Bar */}
          <div className="p-4 border-t border-[var(--border-color)] bg-[var(--bg-panel)] flex justify-between">
            <Button 
              variant="ghost" 
              onClick={() => setCurrentStep(prev => Math.max(1, prev - 1))}
              disabled={currentStep === 1 || isAnalyzing}
            >
              Back
            </Button>
            <Button onClick={handleNext} disabled={isAnalyzing}>
              {isAnalyzing ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Analyzing...
                </>
              ) : currentStep === 3 && analysisComplete ? 'Complete Onboarding' : 'Next Step'}
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}

import { useAgents } from '../context/AgentContext';

function Step1() {
  const { isGithubConnected, setIsGithubConnected } = useAgents();
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [isAuthenticating, setIsAuthenticating] = useState(false);

  const handleOpenAuth = () => {
    setShowAuthModal(true);
  };

  const handleAuthorize = () => {
    setIsAuthenticating(true);
    setTimeout(() => {
      setIsAuthenticating(false);
      setShowAuthModal(false);
      setIsGithubConnected(true);
    }, 2000);
  };

  return (
    <div className="flex flex-col items-center justify-center h-full space-y-6 text-center pt-8">
      <div className="w-16 h-16 rounded-full bg-black dark:bg-[#24292e] flex items-center justify-center text-white mb-2 relative shadow-lg shadow-black/20">
        <GithubIcon size={32} />
        {isAuthenticating && (
          <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center">
            <Loader2 className="h-6 w-6 animate-spin text-white" />
          </div>
        )}
      </div>
      <div>
        <h2 className="text-2xl font-bold mb-2 tracking-tight">Connect your Workspace</h2>
        <p className="text-[var(--text-secondary)] max-w-md mx-auto text-sm leading-relaxed">
          Gridge AI needs access to your GitHub repositories to analyze your stack and assign AI agents automatically.
        </p>
      </div>
      
      {!isGithubConnected ? (
        <div className="flex flex-col items-center w-full max-w-xs space-y-4">
          <Button 
            onClick={handleOpenAuth} 
            className="mt-4 w-full h-12 text-sm font-bold shadow-md transform active:scale-95 transition-transform" 
            size="lg"
            disabled={isAuthenticating}
          >
            <GithubIcon className="mr-2 h-5 w-5" />
            Install GitHub App
          </Button>
          <p className="text-[10px] text-[var(--text-secondary)] uppercase font-black tracking-widest opacity-40">
            Official Gridge GitHub Integration
          </p>
        </div>
      ) : (
        <div className="flex items-center text-gridge-success mt-4 p-4 bg-gridge-success/5 border border-gridge-success/20 rounded-xl animate-in zoom-in-95 duration-500 shadow-sm">
          <div className="w-8 h-8 rounded-full bg-gridge-success/20 flex items-center justify-center mr-3">
             <CheckCircle2 className="h-5 w-5" />
          </div>
          <span className="font-bold text-sm">GitHub connected successfully.</span>
        </div>
      )}

      {/* Simulated GitHub Auth Modal */}
      {showAuthModal && (
        <div className="fixed inset-0 z-[300] bg-black/60 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in zoom-in-95 duration-200">
          <div className="bg-[#f6f8fa] dark:bg-[#0d1117] rounded-xl shadow-[0_20px_60px_rgba(0,0,0,0.5)] w-full max-w-[480px] overflow-hidden border border-[#d0d7de] dark:border-[#30363d] flex flex-col">
            {/* Modal Header */}
            <div className="px-5 py-3 border-b border-[#d0d7de] dark:border-[#30363d] flex items-center justify-between bg-white dark:bg-[#161b22]">
               <div className="flex items-center text-[#24292e] dark:text-[#f0f6fc] font-semibold text-sm">
                 <GithubIcon size={20} className="mr-2" />
                 Install Gridge AI Platform
               </div>
               <button onClick={() => !isAuthenticating && setShowAuthModal(false)} className="text-[#57606a] hover:text-black dark:text-[#8b949e] dark:hover:text-white">&times;</button>
            </div>
            
            <div className="p-8 flex flex-col items-center text-center">
               <div className="flex items-center space-x-6 mb-8">
                  <div className="w-16 h-16 rounded-full bg-[#24292e] flex items-center justify-center text-white ring-4 ring-white dark:ring-[#0d1117] z-10">
                     <GithubIcon size={32} />
                  </div>
                  <div className="h-px w-12 bg-[#d0d7de] dark:bg-[#30363d] relative">
                     <div className="absolute inset-0 flex items-center justify-center">
                        <CheckCircle2 size={12} className="text-gridge-success bg-white dark:bg-[#0d1117] rounded-full" />
                     </div>
                  </div>
                  <div className="w-16 h-16 rounded-2xl bg-gridge-accent/10 flex items-center justify-center text-gridge-accent ring-4 ring-white dark:ring-[#0d1117]">
                     <div className="font-bold text-lg">G</div>
                  </div>
               </div>
               
               <h3 className="text-xl font-bold mb-4 dark:text-white">Install & Authorize Gridge AI</h3>
               <p className="text-sm text-[#57606a] dark:text-[#8b949e] mb-6 leading-relaxed">
                 Gridge AI is requesting permission to access your private repositories, read webhooks, and manage pull requests.
               </p>
               
               <div className="w-full bg-white dark:bg-[#161b22] border border-[#d0d7de] dark:border-[#30363d] rounded-lg p-4 text-left mb-8">
                  <h4 className="text-xs font-bold text-[#24292e] dark:text-[#f0f6fc] uppercase tracking-wider mb-2">Permissions</h4>
                  <ul className="text-xs text-[#57606a] dark:text-[#8b949e] space-y-1.5">
                    <li className="flex items-center"><span className="w-1 h-1 rounded-full bg-gridge-success mr-2"></span> Repository contents & metadata</li>
                    <li className="flex items-center"><span className="w-1 h-1 rounded-full bg-gridge-success mr-2"></span> Pull requests (read/write)</li>
                    <li className="flex items-center"><span className="w-1 h-1 rounded-full bg-gridge-success mr-2"></span> Issues (read/write)</li>
                  </ul>
               </div>

               <div className="flex w-full space-x-3">
                  <button 
                    onClick={() => setShowAuthModal(false)}
                    className="flex-1 px-4 py-2 text-sm font-semibold text-[#24292e] dark:text-[#c9d1d9] bg-[#f6f8fa] dark:bg-[#21262d] border border-[#d0d7de] dark:border-[#30363d] rounded-md hover:bg-[#ebf0f4] dark:hover:bg-[#30363d] transition-colors"
                  >
                    Cancel
                  </button>
                  <button 
                    onClick={handleAuthorize}
                    disabled={isAuthenticating}
                    className="flex-1 px-4 py-2 text-sm font-semibold text-white bg-[#2da44e] hover:bg-[#2c974b] rounded-md shadow-sm transition-colors flex items-center justify-center"
                  >
                    {isAuthenticating ? <Loader2 size={16} className="animate-spin mr-2" /> : null}
                    {isAuthenticating ? 'Authorizing...' : 'Authorize & Install'}
                  </button>
               </div>
               
               <p className="mt-6 text-[11px] text-[#57606a] dark:text-[#8b949e]">
                 By clicking authorize, you agree to Gridge's <span className="underline cursor-pointer">Terms of Service</span>.
               </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Step2() {
  return (
    <div className="h-full flex flex-col pt-4">
      <h2 className="text-xl font-semibold mb-6">Select Target Repository</h2>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1 text-[var(--text-secondary)]">Repository</label>
          <select className="w-full bg-[var(--bg-main)] border border-[var(--border-color)] rounded-md px-3 py-2 outline-none focus:border-gridge-accent">
            <option>gridge-org/shopmate-api</option>
            <option>gridge-org/shopmate-web</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1 text-[var(--text-secondary)]">Base Branch</label>
          <div className="relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 pl-3 flex items-center">
              <GitBranch className="h-4 w-4 text-[var(--text-secondary)]" />
            </div>
            <input type="text" value="main" readOnly className="w-full bg-[var(--bg-main)] border border-[var(--border-color)] rounded-md pl-10 pr-3 py-2 outline-none" />
            <div className="absolute inset-y-0 right-3 flex items-center text-xs text-gridge-accent font-medium">Auto-detected</div>
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1 text-[var(--text-secondary)]">AI Branch Prefix</label>
          <input type="text" defaultValue="feat/grd-{id}-" className="w-full bg-[var(--bg-main)] border border-[var(--border-color)] rounded-md px-3 py-2 outline-none focus:border-gridge-accent" />
        </div>
      </div>
    </div>
  );
}

function Step3({ isAnalyzing, analysisComplete }: { isAnalyzing: boolean, analysisComplete: boolean }) {
  if (isAnalyzing) {
    return (
      <div className="flex flex-col items-center justify-center h-full space-y-6 text-center pt-12">
        <Loader2 size={48} className="text-gridge-accent animate-spin" />
        <div>
          <h2 className="text-xl font-medium mb-2">AI is analyzing the repository...</h2>
          <p className="text-[var(--text-secondary)]">Detecting framework, language, CI/CD, and project structure.</p>
        </div>
      </div>
    );
  }

  if (analysisComplete) {
    return (
      <div className="h-full flex flex-col">
        <div className="flex items-center mb-4 text-gridge-success">
          <CheckCircle2 className="mr-2 h-5 w-5" />
          <h2 className="text-xl font-semibold text-[var(--text-primary)]">Analysis Complete</h2>
        </div>
        <p className="text-sm text-[var(--text-secondary)] mb-6">Review the detected stack. You can correct it or continue if it looks good.</p>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 border border-gridge-success/50 bg-gridge-success/5 rounded-lg relative">
            <div className="text-xs text-[var(--text-secondary)] mb-1">Framework</div>
            <div className="font-mono flex items-center"><SquareTerminal size={14} className="mr-2 text-gridge-accent"/> Next.js 14, React 18</div>
            <CheckCircle2 size={16} className="absolute top-3 right-3 text-gridge-success" />
          </div>
          <div className="p-4 border border-gridge-success/50 bg-gridge-success/5 rounded-lg relative">
            <div className="text-xs text-[var(--text-secondary)] mb-1">Language</div>
            <div className="font-mono flex items-center"><SquareTerminal size={14} className="mr-2 text-gridge-accent"/> TypeScript (5.0+)</div>
            <CheckCircle2 size={16} className="absolute top-3 right-3 text-gridge-success" />
          </div>
          <div className="p-4 border border-gridge-success/50 bg-gridge-success/5 rounded-lg relative">
            <div className="text-xs text-[var(--text-secondary)] mb-1">Testing & QA</div>
            <div className="font-mono flex items-center"><SquareTerminal size={14} className="mr-2 text-gridge-accent"/> Vitest, Playwright</div>
            <CheckCircle2 size={16} className="absolute top-3 right-3 text-gridge-success" />
          </div>
          <div className="p-4 border border-gridge-success/50 bg-gridge-success/5 rounded-lg relative">
            <div className="text-xs text-[var(--text-secondary)] mb-1">CI/CD</div>
            <div className="font-mono flex items-center"><SquareTerminal size={14} className="mr-2 text-gridge-accent"/> GitHub Actions</div>
            <CheckCircle2 size={16} className="absolute top-3 right-3 text-gridge-success" />
          </div>
        </div>
        
        <div className="mt-6">
           <label className="block text-sm font-medium mb-2 text-[var(--text-secondary)] flex items-center">
             <AlertCircle size={14} className="mr-1"/> AI Custom Instructions (Optional)
           </label>
           <textarea 
             placeholder="e.g., This is a monorepo, only modify apps/web. Do not touch legacy modules."
             className="w-full bg-[var(--bg-main)] border border-[var(--border-color)] rounded-md p-3 outline-none focus:border-gridge-accent min-h-[80px]" 
           />
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center h-full text-center pt-12">
      <h2 className="text-2xl font-semibold mb-4">Start Environment Analysis</h2>
      <p className="text-[var(--text-secondary)] max-w-md mx-auto">
        We will scan package.json, GitHub workflows, and repository structure to configure the AI agents.
      </p>
    </div>
  );
}

