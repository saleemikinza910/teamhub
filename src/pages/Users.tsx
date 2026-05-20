import {useState, useEffect} from 'react';
import {useUsers} from '../hooks/useUsers';
import {motion, AnimatePresence} from 'motion/react';
import {
  Search, 
  SlidersHorizontal, 
  MapPin, 
  Building, 
  Globe, 
  Mail, 
  ChevronRight, 
  Download,
  FileText,
  History,
  X
} from 'lucide-react';
import {Link} from 'react-router-dom';
import {cn} from '../lib/utils';
import {useDebounce} from '../hooks/useDebounce';
import Papa from 'papaparse';
import {jsPDF} from 'jspdf';
import autoTable from 'jspdf-autotable';

export default function Users() {
  const {users, loading, error} = useUsers();
  const [searchTerm, setSearchTerm] = useState('');
  const [searchHistory, setSearchHistory] = useState<string[]>(() => {
    return JSON.parse(localStorage.getItem('teamhub-user-history') || '[]');
  });
  const [showHistory, setShowHistory] = useState(false);
  const debouncedSearch = useDebounce(searchTerm, 300);
  const [sortBy, setSortBy] = useState<'name' | 'city' | 'company'>('name');

  useEffect(() => {
    if (debouncedSearch && !searchHistory.includes(debouncedSearch)) {
      const newHistory = [debouncedSearch, ...searchHistory.slice(0, 4)];
      setSearchHistory(newHistory);
      localStorage.setItem('teamhub-user-history', JSON.stringify(newHistory));
    }
  }, [debouncedSearch]);

  const filteredUsers = users
    .filter(user => 
      user.name.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
      user.email.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
      user.address.city.toLowerCase().includes(debouncedSearch.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      if (sortBy === 'city') return a.address.city.localeCompare(b.address.city);
      if (sortBy === 'company') return a.company.name.localeCompare(b.company.name);
      return 0;
    });

  const exportCSV = () => {
    const data = filteredUsers.map(u => ({
      ID: u.id,
      Name: u.name,
      Username: u.username,
      Email: u.email,
      Role: u.role,
      City: u.address.city,
      Company: u.company.name
    }));
    const csv = Papa.unparse(data);
    const blob = new Blob([csv], {type: 'text/csv;charset=utf-8;'});
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `operatives_export_${Date.now()}.csv`;
    link.click();
  };

  const exportPDF = () => {
    const doc = new jsPDF();
    doc.text('TeamHub Operatives Directory', 14, 15);
    autoTable(doc, {
        head: [['ID', 'Name', 'Email', 'Role', 'City', 'Company']],
        body: filteredUsers.map(u => [u.id, u.name, u.email, u.role, u.address.city, u.company.name]),
        startY: 20,
    });
    doc.save(`operatives_report_${Date.now()}.pdf`);
  };

  const clearHistory = () => {
    setSearchHistory([]);
    localStorage.removeItem('teamhub-user-history');
  };

  if (error) return (
    <div className="flex flex-col items-center justify-center h-[60vh] text-center">
      <div className="w-24 h-24 bg-red-500/10 text-red-500 rounded-[2.5rem] flex items-center justify-center mb-8 border border-red-500/20 shadow-2xl">
        <SlidersHorizontal size={40} />
      </div>
      <h3 className="text-3xl font-black mb-4 tracking-tighter uppercase italic">Signal Lost</h3>
      <p className="text-slate-500 font-bold max-w-sm">{error}</p>
      <button 
        onClick={() => window.location.reload()}
        className="mt-8 px-8 py-4 bg-orange-500 text-white rounded-2xl font-black shadow-lg"
      >
        RE-ESTABLISH LINK
      </button>
    </div>
  );

  return (
    <div className="space-y-12 pb-20">
      {/* Header */}
      <div className="flex flex-col 2xl:flex-row 2xl:items-end justify-between gap-10">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
             <div className="w-3 h-10 bg-orange-500 rounded-full" />
             <h2 className="text-5xl font-black tracking-tighter uppercase italic">Team <span className="text-orange-500">Directory</span></h2>
          </div>
          <p className="text-slate-500 font-bold text-lg pl-6">Managing {users.length} active operatives across multiple global sectors.</p>
        </div>

        <div className="flex flex-wrap items-center gap-4 pl-6 2xl:pl-0">
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-orange-500 transition-colors" size={20} />
            <input 
              type="text" 
              placeholder="Filter by name, email, or city..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onFocus={() => setShowHistory(true)}
              className="pl-12 pr-6 py-4 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-[1.5rem] text-sm w-72 md:w-96 outline-none focus:border-orange-500 focus:ring-8 focus:ring-orange-500/5 transition-all font-black"
            />
            <AnimatePresence>
                {showHistory && searchHistory.length > 0 && (
                    <>
                        <div className="fixed inset-0 z-40" onClick={() => setShowHistory(false)} />
                        <motion.div 
                            initial={{opacity: 0, y: 10}}
                            animate={{opacity: 1, y: 0}}
                            exit={{opacity: 0, y: 10}}
                            className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-[#1a1a1a] border border-slate-200 dark:border-white/10 rounded-2xl shadow-2xl z-50 overflow-hidden"
                        >
                            <div className="p-3 border-b border-slate-100 dark:border-white/5 flex items-center justify-between">
                                <span className="text-[10px] font-black uppercase text-slate-400 tracking-widest flex items-center gap-2">
                                    <History size={12} /> Recent intel
                                </span>
                                <button onClick={clearHistory} className="text-[10px] font-black text-red-500 hover:underline">CLEAR</button>
                            </div>
                            <div className="p-2">
                                {searchHistory.map((h, i) => (
                                    <button 
                                        key={i}
                                        onClick={() => { setSearchTerm(h); setShowHistory(false); }}
                                        className="w-full text-left p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-white/5 text-sm font-bold flex items-center justify-between group"
                                    >
                                        {h}
                                        <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                                    </button>
                                ))}
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
          </div>

          <div className="flex items-center gap-2 bg-slate-100 dark:bg-white/5 p-1 rounded-[1.5rem] border border-slate-200 dark:border-white/10">
            {(['name', 'city', 'company'] as const).map((key) => (
                <button
                    key={key}
                    onClick={() => setSortBy(key)}
                    className={cn(
                        "px-6 py-3 rounded-[1.25rem] text-[10px] font-black uppercase tracking-widest transition-all",
                        sortBy === key 
                            ? "bg-white dark:bg-slate-800 text-orange-500 shadow-xl" 
                            : "text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                    )}
                >
                    {key}
                </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button 
                onClick={exportCSV}
                className="p-4 rounded-2xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-500 hover:text-orange-500 hover:border-orange-500 transition-all active:scale-95 shadow-sm"
                title="Export CSV"
            >
                <Download size={20} />
            </button>
            <button 
                onClick={exportPDF}
                className="p-4 rounded-2xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-500 hover:text-orange-500 hover:border-orange-500 transition-all active:scale-95 shadow-sm"
                title="Export PDF"
            >
                <FileText size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-8">
        <AnimatePresence mode="popLayout">
          {loading ? (
            Array.from({length: 8}).map((_, i) => (
              <div key={i} className="h-80 rounded-[3rem] bg-slate-200 dark:bg-white/5 animate-pulse border border-slate-300 dark:border-white/5" />
            ))
          ) : (
            filteredUsers.map((user) => (
              <motion.div
                key={user.id}
                layout
                initial={{opacity: 0, y: 20}}
                animate={{opacity: 1, y: 0}}
                exit={{opacity: 0, scale: 0.9}}
                whileHover={{y: -12, scale: 1.02}}
                className="group relative bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-[3rem] p-8 transition-all duration-500 hover:shadow-[0_40px_80px_-20px_rgba(249,115,22,0.15)] hover:border-orange-500/50 cursor-pointer overflow-hidden shadow-xl"
              >
                {/* Visual Flair */}
                <div className="absolute top-0 left-0 w-2 h-0 group-hover:h-full bg-orange-500 transition-all duration-700" />
                <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-12 h-12 rounded-2xl bg-orange-500 text-white flex items-center justify-center shadow-lg shadow-orange-500/40">
                        <ChevronRight size={24} />
                    </div>
                </div>

                <div className="flex items-start gap-5 mb-8">
                  <div className="w-20 h-20 rounded-[2rem] bg-gradient-to-br from-orange-400 to-rose-600 p-0.5 shadow-2xl shadow-orange-500/20 transform group-hover:rotate-12 transition-transform duration-500">
                    <div className="w-full h-full rounded-[1.9rem] bg-white dark:bg-slate-900 flex items-center justify-center overflow-hidden">
                       <img 
                          src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.username}`} 
                          alt={user.name}
                          className="w-16 h-16 object-cover"
                       />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-2xl font-black tracking-tight group-hover:text-orange-500 transition-colors leading-tight mb-1">{user.name}</h3>
                    <div className="flex flex-wrap items-center gap-2 mt-1">
                      <div className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-slate-100 dark:bg-white/10 rounded text-[9px] font-black tracking-[0.2em] text-slate-500 uppercase">
                          @{user.username}
                      </div>
                      <div className={cn(
                        "inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[9px] font-black tracking-[0.2em] uppercase border",
                        user.role === 'admin' 
                          ? "bg-red-500/10 text-red-500 border-red-500/20" 
                          : user.role === 'security specialist'
                            ? "bg-purple-500/10 text-purple-500 border-purple-500/20"
                            : user.role === 'analyst'
                              ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20"
                              : user.role === 'system analyst'
                                ? "bg-cyan-500/10 text-cyan-500 border-cyan-500/20"
                                : "bg-blue-500/10 text-blue-500 border-blue-500/20"
                      )}>
                          {user.role}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4 mb-8">
                  <UserLinkItem icon={Mail} value={user.email} />
                  <UserLinkItem icon={Building} value={user.company.name} />
                  <UserLinkItem icon={MapPin} value={user.address.city} />
                </div>

                <Link 
                  to={`/user/${user.id}`}
                  className="w-full h-14 flex items-center justify-center gap-2 rounded-[1.5rem] font-black text-sm tracking-widest uppercase bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 group-hover:bg-orange-500 group-hover:text-white group-hover:border-orange-500 group-hover:shadow-xl group-hover:shadow-orange-500/20 transition-all active:scale-95 shadow-inner"
                >
                  FULL INTEL <Globe size={18} />
                </Link>

                {/* Decorative background number */}
                <span className="absolute -bottom-10 -right-4 text-9xl font-black text-slate-100 dark:text-white/5 pointer-events-none group-hover:text-orange-500/5 transition-colors">
                    {user.id.toString().padStart(2, '0')}
                </span>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>

      {filteredUsers.length === 0 && !loading && (
        <div className="flex flex-col items-center justify-center py-32 bg-slate-100 dark:bg-white/5 rounded-[4rem] border-4 border-dashed border-slate-300 dark:border-white/5">
          <div className="w-20 h-20 rounded-full bg-slate-200 dark:bg-white/5 flex items-center justify-center mb-6">
             <Search size={32} className="text-slate-400" />
          </div>
          <h3 className="text-2xl font-black uppercase italic tracking-tighter">No Targets Identified</h3>
          <p className="text-slate-500 font-bold mt-2">The search parameters '{searchTerm}' yielded zero results.</p>
          <button 
            onClick={() => setSearchTerm('')}
            className="mt-8 text-orange-500 font-black uppercase tracking-widest text-[10px] hover:underline"
          >
            RESET OPERATIONAL PARAMETERS
          </button>
        </div>
      )}
    </div>
  );
}

function UserLinkItem({icon: Icon, value}: {icon: any, value: string}) {
    return (
        <div className="flex items-center gap-3 text-sm text-slate-500 dark:text-slate-400 font-bold lg:text-xs xl:text-sm truncate">
            <div className="w-8 h-8 rounded-xl bg-orange-500/5 text-orange-500 flex items-center justify-center group-hover:bg-orange-500 group-hover:text-white transition-all">
                <Icon size={16} />
            </div>
            <span className="truncate">{value}</span>
        </div>
    )
}
