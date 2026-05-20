import {useState} from 'react';
import {motion, AnimatePresence} from 'motion/react';
import {
  User,
  Shield,
  Bell,
  Lock,
  Globe,
  Monitor,
  Cpu,
  Save,
  RefreshCw,
  Fingerprint
} from 'lucide-react';
import {useAppContext} from '../context/AppContext';
import {cn} from '../lib/utils';

export default function Settings() {
  const {user, theme, toggleTheme, accentColor, setAccentColor} = useAppContext();
  const [activeTab, setActiveTab] = useState<'profile' | 'security' | 'system'>('profile');
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => setIsSaving(false), 1500);
  };

  const tabs = [
    {id: 'profile', label: 'Operative Profile', icon: User},
    {id: 'security', label: 'SecOps Config', icon: Shield},
    {id: 'system', label: 'Nexus System', icon: Cpu},
  ] as const;

  return (
    <div className="max-w-5xl mx-auto space-y-10 pb-20">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-4xl font-black italic uppercase tracking-tighter">Admin <span className="text-accent">Terminal</span></h2>
          <p className="text-slate-500 font-bold">Configure operative parameters and system protocols.</p>
        </div>
        <button 
          onClick={handleSave}
          disabled={isSaving}
          className="flex items-center gap-2 px-8 py-4 bg-accent text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg shadow-black/10 hover:scale-105 active:scale-95 transition-all disabled:opacity-50"
        >
          {isSaving ? <RefreshCw size={16} className="animate-spin" /> : <Save size={16} />}
          {isSaving ? 'Synchronizing...' : 'Commit Changes'}
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <aside className="space-y-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "w-full flex items-center gap-3 p-4 rounded-2xl font-bold text-sm transition-all",
                activeTab === tab.id 
                  ? "bg-accent text-white shadow-xl shadow-accent/20" 
                  : "hover:bg-slate-100 dark:hover:bg-white/5 text-slate-500"
              )}
            >
              <tab.icon size={18} />
              {tab.label}
            </button>
          ))}
        </aside>

        <main className="lg:col-span-3 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-[3rem] p-10 shadow-xl overflow-hidden relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{opacity: 0, y: 10}}
              animate={{opacity: 1, y: 0}}
              exit={{opacity: 0, y: -10}}
              className="space-y-8"
            >
              {activeTab === 'profile' && (
                <div className="space-y-8">
                  <div className="flex items-center gap-6 p-6 bg-slate-50 dark:bg-black/20 rounded-[2rem] border border-slate-100 dark:border-white/5">
                    <div className="relative group">
                        <img src={user?.avatar} className="w-24 h-24 rounded-3xl object-cover shadow-lg group-hover:scale-105 transition-transform" alt="Avatar" />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 rounded-3xl flex items-center justify-center transition-opacity cursor-pointer">
                            <span className="text-[10px] font-black text-white uppercase">Replace</span>
                        </div>
                    </div>
                    <div>
                        <p className="text-2xl font-black uppercase italic">{user?.name}</p>
                        <p className="text-xs font-black text-slate-400 uppercase tracking-widest mt-1">ID: {user?.username} • ROLE: {user?.role}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <InputField label="Operational Name" defaultValue={user?.name} />
                    <InputField label="Intel Signature" defaultValue={user?.username} />
                    <div className="md:col-span-2">
                        <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 px-1">Mission Directive</label>
                        <textarea className="w-full p-4 bg-slate-50 dark:bg-black/20 border border-slate-200 dark:border-white/10 rounded-2xl outline-none focus:border-accent font-bold text-sm min-h-[100px]" defaultValue="Ensuring global synchronization of Nexus cluster nodes and operative directory integrity." />
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'security' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between p-6 bg-slate-50 dark:bg-black/20 rounded-3xl border border-slate-100 dark:border-white/5">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-accent/10 text-accent rounded-xl">
                            <Fingerprint size={24} />
                        </div>
                        <div>
                            <p className="font-black text-sm uppercase">Biometric Authorization</p>
                            <p className="text-xs text-slate-400 font-bold">Use local hardware for Nexus entry.</p>
                        </div>
                    </div>
                    <Toggle enabled={true} />
                  </div>
                  <div className="flex items-center justify-between p-6 bg-slate-50 dark:bg-black/20 rounded-3xl border border-slate-100 dark:border-white/5">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-red-500/10 text-red-500 rounded-xl">
                            <Lock size={24} />
                        </div>
                        <div>
                            <p className="font-black text-sm uppercase">Auto-Wipe on Failure</p>
                            <p className="text-xs text-slate-400 font-bold">Terminate session after 3 failed attempts.</p>
                        </div>
                    </div>
                    <Toggle enabled={false} />
                  </div>
                </div>
              )}

              {activeTab === 'system' && (
                <div className="space-y-10">
                  <div>
                    <header className="mb-6">
                        <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 mb-2">Tactical Spectrum</h4>
                        <p className="text-xs font-bold text-slate-500">Select a core accent color for the Nexus environment.</p>
                    </header>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {[
                            {name: 'Operative', color: '#f97316'},
                            {name: 'Emerald', color: '#10b981'},
                            {name: 'Nexus', color: '#3b82f6'},
                            {name: 'Ghost', color: '#8b5cf6'},
                            {name: 'Alert', color: '#f43f5e'},
                            {name: 'Solar', color: '#f59e0b'},
                            {name: 'Mesh', color: '#06b6d4'},
                            {name: 'Sync', color: '#6366f1'}
                        ].map(p => (
                            <button 
                                key={p.color}
                                onClick={() => setAccentColor(p.color)}
                                className={cn(
                                    "flex items-center gap-3 p-4 rounded-2xl border transition-all hover:scale-[1.02] active:scale-[0.98]",
                                    accentColor === p.color 
                                        ? "bg-white dark:bg-white/10 border-accent shadow-xl shadow-accent/10" 
                                        : "bg-slate-50 dark:bg-black/20 border-transparent text-slate-500"
                                )}
                            >
                                <div className="w-4 h-4 rounded-full shadow-lg" style={{backgroundColor: p.color}} />
                                <span className={cn("text-[10px] font-black uppercase tracking-widest", accentColor === p.color ? "text-accent" : "")}>
                                    {p.name}
                                </span>
                            </button>
                        ))}
                    </div>
                  </div>

                  <div className="p-6 bg-slate-50 dark:bg-black/20 rounded-[2.5rem] border border-slate-100 dark:border-white/5">
                      <div className="flex items-center justify-between gap-6">
                          <div>
                              <h4 className="text-[10px] font-black uppercase tracking-widest mb-1">Custom Signature</h4>
                              <p className="text-xs text-slate-500 font-bold italic">Define a unique HEX coordinate for your terminal.</p>
                          </div>
                          <div className="flex items-center gap-4">
                              <input 
                                  type="text" 
                                  value={accentColor.toUpperCase()}
                                  onChange={(e) => setAccentColor(e.target.value)}
                                  className="w-24 px-3 py-2 bg-white dark:bg-black/40 border border-slate-200 dark:border-white/10 rounded-xl text-[10px] font-mono font-black outline-none focus:border-accent text-center"
                              />
                              <div className="relative w-12 h-12 rounded-2xl border-4 border-white dark:border-slate-800 shadow-2xl overflow-hidden cursor-pointer group">
                                  <input 
                                      type="color" 
                                      value={accentColor}
                                      onChange={(e) => setAccentColor(e.target.value)}
                                      className="absolute inset-0 w-[200%] h-[200%] -translate-x-1/4 -translate-y-1/4 cursor-pointer"
                                  />
                              </div>
                          </div>
                      </div>
                  </div>

                  <div className="pt-10 border-t border-slate-200 dark:border-white/5">
                      <div className="flex items-center justify-between">
                         <div className="flex items-center gap-4">
                            <div className="p-3 bg-slate-100 dark:bg-white/5 rounded-2xl text-slate-400">
                                <Monitor size={24} />
                            </div>
                            <div>
                                <p className="font-black text-sm uppercase">Chromesthesia Mode</p>
                                <p className="text-xs text-slate-400 font-bold italic">Toggle between High-Alert (Dark) and Surveillance (Light) schemas.</p>
                            </div>
                         </div>
                         <button 
                            onClick={toggleTheme}
                            className="bg-slate-900 dark:bg-white text-white dark:text-black px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-xl hover:scale-105 active:scale-95 transition-all"
                         >
                            {theme === 'dark' ? 'Activate Light Schema' : 'Activate Dark Schema'}
                         </button>
                      </div>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}

function InputField({label, defaultValue}: {label: string, defaultValue: string}) {
    return (
        <div>
            <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 px-1">{label}</label>
            <input 
                type="text" 
                defaultValue={defaultValue}
                className="w-full p-4 bg-slate-50 dark:bg-black/20 border border-slate-200 dark:border-white/10 rounded-2xl outline-none focus:border-accent font-bold text-sm"
            />
        </div>
    )
}

function Toggle({enabled}: {enabled: boolean}) {
    const [isOn, setIsOn] = useState(enabled);
    return (
        <button 
            onClick={() => setIsOn(!isOn)}
            className={cn(
                "w-12 h-6 rounded-full transition-colors relative",
                isOn ? "bg-accent" : "bg-slate-300 dark:bg-white/10"
            )}
        >
            <motion.div 
                animate={{x: isOn ? 24 : 4}}
                className="absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm"
            />
        </button>
    )
}
