import { DollarSign, BarChart3, PieChart, CreditCard, ArrowUpRight, ArrowDownRight, Zap } from 'lucide-react';
import { Button } from '../components/ui/Button';
import clsx from 'clsx';

export default function Costs() {
  const TRANSACTIONS = [
    { id: 'TX-9421', desc: 'LLM Token Allocation', amount: '-$12.40', date: 'Oct 21', status: 'Debited' },
    { id: 'TX-9420', desc: 'Monthly Subscription', amount: '-$49.00', date: 'Oct 20', status: 'Debited' },
    { id: 'TX-9419', desc: 'Credit Top-up', amount: '+$100.00', date: 'Oct 18', status: 'Credit' },
  ];

  return (
    <div className="flex flex-col h-full bg-[#fafafa] dark:bg-[#070E1B] font-sans">
      <div className="px-8 py-6 border-b border-[var(--border-color)] bg-[var(--bg-card)]/50 backdrop-blur-md flex items-center justify-between">
        <div className="flex items-center space-x-4">
           <CreditCard className="text-gridge-accent" size={24} />
           <div>
              <h1 className="text-xl font-black tracking-tighter uppercase text-[var(--text-primary)]">FINANCE & COSTS</h1>
              <p className="text-[10px] font-black text-[var(--text-secondary)] uppercase tracking-widest mt-0.5 tracking-[0.2em]">Token Efficiency Monitoring</p>
           </div>
        </div>
        <div className="flex space-x-3">
           <Button variant="outline" className="text-[10px] font-black uppercase tracking-widest h-9 border-[var(--border-color)]">History</Button>
           <Button className="text-[10px] font-black uppercase tracking-widest h-9 shadow-lg shadow-gridge-accent/10">Manage Credits</Button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-10 custom-scrollbar">
         <div className="max-w-6xl mx-auto space-y-10">
            
            {/* KPI Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
               {[
                 { label: 'Current Balance', value: '$84.20', trend: '+12%', icon: <DollarSign size={20} className="text-gridge-accent" /> },
                 { label: 'AI Consumption (MTD)', value: '$124.50', trend: '-5%', icon: <Zap size={20} className="text-amber-500" /> },
                 { label: 'Estimated Saving', value: '$240', trend: '+20%', icon: <BarChart3 size={20} className="text-gridge-success" /> },
               ].map((kpi, i) => (
                 <div key={i} className="p-8 rounded-[32px] border border-[var(--border-color)] bg-[var(--bg-card)] shadow-sm hover:shadow-xl transition-all group">
                    <div className="flex items-center justify-between mb-4">
                       <div className="w-10 h-10 rounded-xl bg-[var(--bg-panel)] flex items-center justify-center border border-[var(--border-color)]">{kpi.icon}</div>
                       <span className={clsx("flex items-center text-[10px] font-black uppercase", kpi.trend.startsWith('+') ? 'text-gridge-success' : 'text-red-500')}>
                          {kpi.trend} {kpi.trend.startsWith('+') ? <ArrowUpRight size={10} className="ml-1" /> : <ArrowDownRight size={10} className="ml-1" />}
                       </span>
                    </div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-[var(--text-secondary)] mb-1">{kpi.label}</p>
                    <p className="text-2xl font-black tracking-tighter text-[var(--text-primary)]">{kpi.value}</p>
                 </div>
               ))}
            </div>

            {/* Transactions */}
            <div className="bg-[var(--bg-card)] rounded-[40px] border border-[var(--border-color)] overflow-hidden shadow-sm">
               <div className="px-8 py-5 border-b border-[var(--border-color)] bg-[var(--bg-panel)] flex items-center justify-between">
                  <h2 className="text-xs font-black uppercase tracking-widest text-[var(--text-primary)]">Recent Orchestration Invoices</h2>
                  <PieChart size={16} className="text-[var(--text-secondary)] opacity-50" />
               </div>
               <div className="divide-y divide-[var(--border-color)]">
                  {TRANSACTIONS.map(tx => (
                    <div key={tx.id} className="px-8 py-5 flex items-center justify-between hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer group">
                       <div className="flex items-center space-x-4">
                          <div className={clsx("w-10 h-10 rounded-xl flex items-center justify-center border transition-all", tx.status === 'Credit' ? 'bg-gridge-success/5 border-gridge-success/20 text-gridge-success' : 'bg-red-500/5 border-red-500/20 text-red-500')}>
                             {tx.status === 'Credit' ? <ArrowDownRight size={18} /> : <Zap size={18} />}
                          </div>
                          <div>
                             <h4 className="text-sm font-bold text-[var(--text-primary)] group-hover:text-gridge-accent transition-colors">{tx.desc}</h4>
                             <p className="text-[10px] font-bold text-[var(--text-secondary)] uppercase tracking-widest">{tx.id} • {tx.date}</p>
                          </div>
                       </div>
                       <span className={clsx("text-sm font-black tracking-tight", tx.status === 'Credit' ? 'text-gridge-success' : 'text-[var(--text-primary)]')}>{tx.amount}</span>
                    </div>
                  ))}
               </div>
            </div>

         </div>
      </div>
    </div>
  );
}
