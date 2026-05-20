import {useState} from 'react';
import {motion, AnimatePresence} from 'motion/react';
import {
  FileText,
  Shield,
  Lock,
  Download,
  Eye,
  Search,
  Filter,
  Clock,
  ChevronRight,
  Database,
  Globe
} from 'lucide-react';
import {cn} from '../lib/utils';

interface Document {
  id: string;
  title: string;
  category: 'Strategic' | 'Tactical' | 'Technical' | 'Sensitive';
  date: string;
  size: string;
  clearance: 'Level 1' | 'Level 3' | 'Level 5';
  status: 'Draft' | 'Published' | 'Archived';
}

const docs: Document[] = [
  {id: 'D001', title: 'Nexus Global Architecture v4.2', category: 'Technical', date: '2026-05-15', size: '1.2MB', clearance: 'Level 5', status: 'Published'},
  {id: 'D002', title: 'Sector 7 Operative Distribution', category: 'Strategic', date: '2026-05-12', size: '450KB', clearance: 'Level 3', status: 'Published'},
  {id: 'D003', title: 'Operation Nightfall Protocol', category: 'Sensitive', date: '2026-05-10', size: '890KB', clearance: 'Level 5', status: 'Archived'},
  {id: 'D004', title: 'UI Refactor Development Roadmap', category: 'Technical', date: '2026-05-18', size: '2.1MB', clearance: 'Level 1', status: 'Draft'},
  {id: 'D005', title: 'Quarterly Infrastructure Analysis', category: 'Tactical', date: '2026-05-01', size: '3.4MB', clearance: 'Level 3', status: 'Published'},
  {id: 'D006', title: 'Operative Onboarding Manual', category: 'Tactical', date: '2026-04-20', size: '1.1MB', clearance: 'Level 1', status: 'Published'},
];

export default function Intel() {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [decipheringDoc, setDecipheringDoc] = useState<Document | null>(null);
  const [isDeciphered, setIsDeciphered] = useState(false);

  const handleDocClick = (doc: Document) => {
    setDecipheringDoc(doc);
    setIsDeciphered(false);
    
    // Simulate decryption
    setTimeout(() => {
      setIsDeciphered(true);
    }, 2500);
  };

  const filteredDocs = docs.filter(doc => {
    const matchesQuery = doc.title.toLowerCase().includes(query.toLowerCase());
    const matchesCategory = !selectedCategory || doc.category === selectedCategory;
    return matchesQuery && matchesCategory;
  });

  const categories = ['Strategic', 'Tactical', 'Technical', 'Sensitive'];

  return (
    <div className="space-y-10 pb-20 relative">
      <AnimatePresence>
        {decipheringDoc && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-6">
            <motion.div 
               initial={{opacity: 0}}
               animate={{opacity: 1}}
               exit={{opacity: 0}}
               className="fixed inset-0 bg-black/95 backdrop-blur-3xl" 
               onClick={() => setDecipheringDoc(null)}
            />
            
            <motion.div 
              initial={{scale: 0.9, opacity: 0}}
              animate={{scale: 1, opacity: 1}}
              exit={{scale: 0.9, opacity: 0}}
              className="relative w-full max-w-4xl bg-black border border-orange-500/30 rounded-[3rem] p-10 overflow-hidden"
            >
              {!isDeciphered ? (
                <div className="flex flex-col items-center justify-center py-10 space-y-8">
                    <div className="relative w-32 h-32">
                        <motion.div 
                            animate={{rotate: 360}}
                            transition={{duration: 4, repeat: Infinity, ease: 'linear'}}
                            className="absolute inset-0 border-4 border-dashed border-orange-500 rounded-full opacity-50"
                        />
                        <div className="absolute inset-0 flex items-center justify-center">
                            <Lock size={48} className="text-orange-500 animate-pulse" />
                        </div>
                    </div>
                    <div className="text-center">
                        <h3 className="text-2xl font-black text-white italic uppercase tracking-[0.2em] mb-2 animate-glitch">Deciphering Internal Intel</h3>
                        <p className="text-xs font-black text-orange-500 uppercase tracking-[0.5em] animate-pulse">Ghost Protocol Active</p>
                    </div>
                    <div className="w-full max-w-sm h-1 bg-white/5 rounded-full overflow-hidden">
                        <motion.div 
                            initial={{width: 0}}
                            animate={{width: '100%'}}
                            transition={{duration: 2.5}}
                            className="h-full bg-orange-500 shadow-[0_0_15px_rgba(249,115,22,1)]"
                        />
                    </div>
                </div>
              ) : (
                <motion.div 
                    initial={{opacity: 0, y: 20}}
                    animate={{opacity: 1, y: 0}}
                    className="space-y-8"
                >
                    <header className="flex items-start justify-between">
                        <div>
                            <span className="inline-block px-3 py-1 bg-orange-500 text-white rounded-lg text-[9px] font-black uppercase tracking-widest mb-4">CONFIDENTIAL: {decipheringDoc.clearance}</span>
                            <h2 className="text-5xl font-black italic uppercase tracking-tighter text-white leading-none">{decipheringDoc.title}</h2>
                            <p className="text-orange-500/60 font-black text-[10px] uppercase tracking-widest mt-4">Node: Archangel-9 • Sector 7 Origin</p>
                        </div>
                        <button 
                            onClick={() => setDecipheringDoc(null)}
                            className="p-4 bg-white/5 hover:bg-orange-500 text-white rounded-full transition-colors"
                        >
                            <Lock size={20} />
                        </button>
                    </header>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="md:col-span-2 space-y-6">
                            <div className="p-8 bg-white/5 border border-white/10 rounded-[2rem] font-mono text-sm text-slate-400 leading-relaxed max-h-[300px] overflow-y-auto custom-scrollbar">
                                <p className="mb-4 text-orange-500/50">[ACCESS GRANTED AT {new Date().toLocaleTimeString()}]</p>
                                <p className="mb-4">SUMMARY: This report outlines the strategic deployment of operative assets across the Sector 7 mesh network. Data correlation suggests a high affinity between Tier 1 agents and recent node expansions in Neo-Tokyo.</p>
                                <p className="mb-4 font-black text-white">KEY DIRECTIVE: All level 5 clearance protocols are to remain under active Ghost encryption until the Q4 sync window is fully operational.</p>
                                <p>RISK ASSESSMENT: Low. Intrusion attempts have been mitigated by the Nexus Firewall v4.2 override.</p>
                            </div>
                        </div>
                        <div className="space-y-6">
                            <div className="p-6 bg-white/5 border border-white/10 rounded-[2rem] h-full flex flex-col justify-center text-center">
                                <div className="w-16 h-16 bg-orange-500/10 rounded-2xl flex items-center justify-center text-orange-500 mx-auto mb-4">
                                    <Globe size={32} className="animate-spin-slow" />
                                </div>
                                <h4 className="text-xs font-black text-white uppercase tracking-widest">Geospatial Focus</h4>
                                <p className="text-[10px] text-slate-500 font-bold mt-2">SECTOR 7 COORDINATES: 35.6762° N, 139.6503° E</p>
                            </div>
                        </div>
                    </div>

                    <div className="pt-8 border-t border-white/10 flex justify-between items-center">
                        <div className="flex gap-4">
                            <button className="px-6 py-3 bg-white text-black font-black text-[10px] uppercase tracking-widest rounded-xl hover:bg-orange-500 hover:text-white transition-all">Download Archive</button>
                            <button className="px-6 py-3 bg-white/5 text-white font-black text-[10px] uppercase tracking-widest rounded-xl border border-white/10 hover:border-orange-500 transition-all">Report Error</button>
                        </div>
                        <span className="text-[9px] font-black text-white/20 uppercase tracking-[0.2em]">End of transmission</span>
                    </div>
                </motion.div>
              )}
              
              {/* Matrix Background Effect */}
              <div className="absolute inset-0 opacity-10 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-0" />
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 relative z-10">
        <div>
          <h2 className="text-4xl font-black italic uppercase tracking-tighter">Intel <span className="text-orange-500 underline decoration-orange-500/20">Archive</span></h2>
          <p className="text-slate-500 font-bold">Secure repository for mission reports and operative protocols.</p>
        </div>
        <div className="flex items-center gap-4">
           <button className="flex items-center gap-2 px-6 py-3 border border-slate-200 dark:border-white/10 rounded-2xl font-black text-xs uppercase tracking-widest bg-white dark:bg-white/5 hover:bg-slate-50 transition-all">
              <Download size={16} /> Export All
           </button>
           <button className="flex items-center gap-2 px-6 py-3 bg-orange-500 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg shadow-black/10 hover:scale-105 transition-all">
              <Database size={16} /> New Intel
           </button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 relative z-10">
        <aside className="space-y-8">
            <div className="relative group">
                <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-orange-500 transition-colors" />
                <input 
                    type="text" 
                    placeholder="Search archives..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-[2rem] text-sm font-bold outline-none focus:border-orange-500 transition-all shadow-inner"
                />
            </div>

            <div className="space-y-2">
                <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-4 px-1">Classification</h4>
                <button 
                   onClick={() => setSelectedCategory(null)}
                   className={cn(
                       "w-full flex items-center justify-between p-4 rounded-2xl font-bold text-sm transition-all",
                       !selectedCategory ? "bg-orange-500 text-white shadow-xl shadow-orange-500/20" : "hover:bg-slate-100 dark:hover:bg-white/5 text-slate-500"
                   )}
                >
                   All Documents
                   {!selectedCategory && <ChevronRight size={16} />}
                </button>
                {categories.map(cat => (
                    <button 
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={cn(
                            "w-full flex items-center justify-between p-4 rounded-2xl font-bold text-sm transition-all text-left",
                            selectedCategory === cat ? "bg-orange-500 text-white shadow-xl shadow-orange-500/20" : "hover:bg-slate-100 dark:hover:bg-white/5 text-slate-500"
                        )}
                    >
                        {cat}
                        {selectedCategory === cat && <ChevronRight size={16} />}
                    </button>
                ))}
            </div>

            <div className="p-6 bg-slate-900 rounded-[2.5rem] border border-white/10 space-y-4 shadow-2xl">
                <div className="flex items-center gap-3">
                    <Globe size={24} className="text-orange-500 animate-pulse" />
                    <span className="text-xs font-black text-white uppercase tracking-widest">Live Node Status</span>
                </div>
                <div className="space-y-1">
                    <StatusItem label="Nexus Central" status="ONLINE" color="bg-green-500" />
                    <StatusItem label="Archive Sync" status="SYNCED" color="bg-blue-500" />
                    <StatusItem label="Encryption" status="LOCKED" color="bg-orange-500" />
                </div>
            </div>
        </aside>

        <main className="lg:col-span-3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <AnimatePresence>
                    {filteredDocs.map((doc) => (
                        <motion.div
                            key={doc.id}
                            initial={{opacity: 0, scale: 0.95}}
                            animate={{opacity: 1, scale: 1}}
                            exit={{opacity: 0, scale: 0.95}}
                            onClick={() => handleDocClick(doc)}
                            className="bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-[2.5rem] p-8 shadow-xl hover:shadow-2xl transition-all group overflow-hidden relative cursor-pointer active:scale-95"
                        >
                            <div className="flex justify-between items-start mb-6">
                                <div className={cn(
                                    "p-4 rounded-3xl transition-transform group-hover:rotate-12",
                                    doc.category === 'Sensitive' ? "bg-red-500/10 text-red-500" :
                                    doc.category === 'Technical' ? "bg-blue-500/10 text-blue-500" :
                                    doc.category === 'Strategic' ? "bg-orange-500/10 text-orange-500" :
                                    "bg-slate-500/10 text-slate-500"
                                )}>
                                    <FileText size={24} />
                                </div>
                                <span className={cn(
                                    "text-[9px] font-black uppercase tracking-widest px-3 py-1 rounded-full border",
                                    doc.clearance === 'Level 5' ? "bg-red-500/10 text-red-500 border-red-500/20" : "bg-slate-100 dark:bg-white/5 text-slate-400 border-transparent"
                                )}>
                                    {doc.clearance}
                                </span>
                            </div>

                            <h4 className="text-xl font-black tracking-tight mb-2 group-hover:text-orange-500 transition-colors uppercase leading-tight">{doc.title}</h4>
                            <div className="flex items-center gap-4 text-[10px] font-black text-slate-400 uppercase tracking-widest mb-8">
                                <span className="flex items-center gap-1.5"><Clock size={12} /> {doc.date}</span>
                                <span>•</span>
                                <span>{doc.size}</span>
                            </div>

                            <div className="flex items-center gap-3 border-t border-slate-100 dark:border-white/5 pt-6">
                                <div className="flex-1 flex items-center justify-center gap-2 py-3 bg-slate-50/50 dark:bg-black/20 group-hover:bg-orange-500 group-hover:text-white rounded-xl transition-all font-black text-[10px] uppercase tracking-widest">
                                    <Eye size={14} /> Open Intel
                                </div>
                                <button className="p-3 bg-slate-50/50 dark:bg-black/20 hover:bg-orange-500 hover:text-white rounded-xl transition-all">
                                    <Download size={16} />
                                </button>
                            </div>
                            
                            {/* Decorative ID */}
                            <span className="absolute -bottom-2 -right-2 text-6xl font-black text-slate-500/5 rotate-12 pointer-events-none select-none">{doc.id}</span>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
            
            {filteredDocs.length === 0 && (
                <div className="py-20 text-center bg-slate-50 dark:bg-white/5 rounded-[3rem] border border-slate-200 dark:border-white/5">
                    <Shield size={64} className="mx-auto mb-6 text-slate-200 opacity-50" />
                    <p className="text-xl font-black italic uppercase text-slate-400">No Intel matches search parameters</p>
                </div>
            )}
        </main>
      </div>
    </div>
  );
}

function StatusItem({label, status, color}: {label: string, status: string, color: string}) {
    return (
        <div className="flex items-center justify-between py-2">
            <span className="text-[10px] font-bold text-slate-500 uppercase">{label}</span>
            <div className="flex items-center gap-2">
                <span className={cn("w-1.5 h-1.5 rounded-full animate-pulse", color)} />
                <span className="text-[9px] font-black text-white/50">{status}</span>
            </div>
        </div>
    )
}
