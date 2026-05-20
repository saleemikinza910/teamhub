import {useState, useEffect} from 'react';
import {motion, AnimatePresence} from 'motion/react';
import {
  Terminal,
  ShieldAlert,
  ShieldCheck,
  Bug,
  Activity,
  Trash2,
  Filter,
  Search,
  Download
} from 'lucide-react';
import {cn} from '../lib/utils';

interface LogEntry {
    id: string;
    timestamp: string;
    level: 'INFO' | 'WARN' | 'ERROR' | 'CRITICAL';
    service: string;
    message: string;
    details?: string;
}

const mockLogs: LogEntry[] = [
    {id: '1', timestamp: new Date().toISOString(), level: 'INFO', service: 'AUTH', message: 'User leanne_graham authorized from 192.168.1.45'},
    {id: '2', timestamp: new Date().toISOString(), level: 'WARN', service: 'LATENCY', message: 'Sector 4 response time exceeds 250ms'},
    {id: '3', timestamp: new Date().toISOString(), level: 'ERROR', service: 'SYNC', message: 'Failed to reconcile cluster nodes in AP-SOUTH-1'},
    {id: '4', timestamp: new Date().toISOString(), level: 'CRITICAL', service: 'KERNEL', message: 'Memory pressure detected in core-node-01'},
    {id: '5', timestamp: new Date().toISOString(), level: 'INFO', service: 'DATABASE', message: 'Index maintenance completed successfully'},
];

export default function AdminLogs() {
  const [logs, setLogs] = useState<LogEntry[]>(mockLogs);
  const [filter, setFilter] = useState<string>('ALL');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredLogs = logs.filter(log => {
    const matchesFilter = filter === 'ALL' || log.level === filter;
    const matchesSearch = log.message.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          log.service.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const generateReport = () => {
    const reportText = filteredLogs.map(l => `[${l.timestamp}] [${l.level}] [${l.service}] ${l.message}`).join('\n');
    const blob = new Blob([reportText], {type: 'text/plain'});
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `system_logs_${Date.now()}.txt`;
    link.click();
  };

  const levelStyles = {
    INFO: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
    WARN: 'bg-orange-500/10 text-orange-500 border-orange-500/20',
    ERROR: 'bg-red-500/10 text-red-500 border-red-500/20',
    CRITICAL: 'bg-rose-500 text-white border-rose-500 shadow-lg shadow-rose-500/20'
  };

  return (
    <div className="space-y-8 pb-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
           <div className="flex items-center gap-3 mb-2">
              <Terminal className="text-accent" />
              <h2 className="text-3xl font-black italic uppercase tracking-tighter">System <span className="text-accent">Kernel Logs</span></h2>
           </div>
           <p className="text-slate-500 font-bold">Real-time infrastructure and security telemetry</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
            <button 
                onClick={generateReport}
                className="flex items-center gap-2 px-6 py-3 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl font-black text-xs uppercase tracking-widest hover:border-accent hover:text-accent transition-all shadow-sm"
            >
                <Download size={16} /> DOWNLOAD SNAPSHOT
            </button>
            <button 
                onClick={() => setLogs([])}
                className="p-3 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl text-red-500 hover:bg-red-500 hover:text-white transition-all"
            >
                <Trash2 size={20} />
            </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Controls */}
        <div className="space-y-6">
            <div className="bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-[2.5rem] p-8 shadow-xl">
                <h3 className="text-sm font-black uppercase tracking-widest mb-6 flex items-center gap-2"><Filter size={14} /> Intelligence Filters</h3>
                <div className="space-y-2">
                    {['ALL', 'INFO', 'WARN', 'ERROR', 'CRITICAL'].map((l) => (
                        <button
                            key={l}
                            onClick={() => setFilter(l)}
                            className={cn(
                                "w-full text-left px-4 py-3 rounded-xl font-bold text-sm transition-all flex items-center justify-between",
                                filter === l ? "bg-accent text-white shadow-lg shadow-accent/20" : "hover:bg-slate-50 dark:hover:bg-white/5 text-slate-500"
                            )}
                        >
                            {l}
                            <span className="text-[10px] opacity-60">
                                {l === 'ALL' ? logs.length : logs.filter(log => log.level === l).length}
                            </span>
                        </button>
                    ))}
                </div>
            </div>

            <div className="bg-black/90 rounded-[2.5rem] p-8 text-white border border-white/10">
                <div className="flex items-center gap-4 mb-6">
                    <Activity className="text-green-500 animate-pulse" />
                    <span className="font-black text-xs uppercase tracking-widest">Network Stability</span>
                </div>
                <div className="space-y-4">
                    <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                        <motion.div 
                            initial={{width: 0}}
                            animate={{width: '94%'}}
                            className="h-full bg-green-500"
                        />
                    </div>
                    <p className="text-[10px] font-bold text-white/50 tracking-widest leading-relaxed">REDUNDANCY CLUSTERS ACTIVE IN 4 REGIONS. LATENCY OPTIMAL.</p>
                </div>
            </div>
        </div>

        {/* Log Feed */}
        <div className="lg:col-span-3 space-y-4">
            <div className="relative group">
                <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-accent transition-colors" size={20} />
                <input 
                    type="text" 
                    placeholder="Search kernel events..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-16 pr-8 py-5 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-[2rem] text-sm outline-none focus:border-accent transition-all font-bold"
                />
            </div>

            <div className="bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-[3rem] shadow-xl overflow-hidden">
                <div className="p-10">
                    <div className="space-y-6">
                        <AnimatePresence initial={false}>
                            {filteredLogs.length > 0 ? filteredLogs.map((log) => (
                                <motion.div
                                    key={log.id}
                                    initial={{opacity: 0, x: -20}}
                                    animate={{opacity: 1, x: 0}}
                                    exit={{opacity: 0, scale: 0.95}}
                                    className="group grid grid-cols-1 md:grid-cols-12 gap-4 p-6 rounded-[2rem] border border-slate-100 dark:border-white/5 hover:border-accent transition-all hover:shadow-lg"
                                >
                                    <div className="md:col-span-3 flex flex-col justify-center">
                                       <span className={cn(
                                            "inline-block px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border mb-2",
                                            levelStyles[log.level]
                                       )}>
                                            {log.level}
                                       </span>
                                       <span className="text-[10px] font-mono text-slate-400">{new Date(log.timestamp).toLocaleTimeString()}</span>
                                    </div>
                                    <div className="md:col-span-2 flex flex-col justify-center">
                                        <span className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-tighter">{log.service}</span>
                                    </div>
                                    <div className="md:col-span-7 flex items-center">
                                        <p className="text-sm font-bold text-slate-600 dark:text-slate-400">{log.message}</p>
                                    </div>
                                </motion.div>
                            )) : (
                                <div className="py-20 text-center space-y-4">
                                    <div className="w-16 h-16 bg-slate-100 dark:bg-white/5 rounded-full flex items-center justify-center mx-auto text-slate-300">
                                        <Bug size={32} />
                                    </div>
                                    <p className="text-slate-500 font-bold">No anomalies detected in the selected spectrum.</p>
                                </div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}
