import {useState, useEffect} from 'react';
import {Link, useLocation, useNavigate} from 'react-router-dom';
import {useTranslation} from 'react-i18next';
import {
  LayoutDashboard, 
  Users, 
  Home, 
  Settings, 
  Shield,
  Moon, 
  Sun, 
  Search, 
  Command as CommandIcon,
  MessageSquare,
  Bell,
  Layers,
  LogOut,
  Palette,
  ChevronRight,
  MoreVertical,
  Languages,
  Globe,
  Zap
} from 'lucide-react';
import {useAppContext} from '../context/AppContext';
import {cn} from '../lib/utils';
import {motion, AnimatePresence} from 'motion/react';
import CommandPalette from './CommandPalette';
import Breadcrumbs from './Breadcrumbs';
import Logo3D from './Logo3D';
import NexusBackground from './NexusBackground';
import {isWebGLAvailable} from '../lib/webgl';

export default function Layout({children}: {children: React.ReactNode}) {
  const {t, i18n} = useTranslation();
  const {
    theme, 
    toggleTheme, 
    user, 
    logout, 
    notifications, 
    markAsRead,
    accentColor,
    setAccentColor,
    isListening
  } = useAppContext();
  
  const location = useLocation();
  const navigate = useNavigate();
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showAccentPicker, setShowAccentPicker] = useState(false);
  const [showLangMenu, setShowLangMenu] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Feature 14: Voice Commands Logic
  useEffect(() => {
    if (!isListening) return;

    const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).speechRecognition;
    if (!SpeechRecognition) {
      console.warn('Speech recognition not supported in this browser.');
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = false;
    recognition.lang = i18n.language === 'en' ? 'en-US' : (i18n.language === 'es' ? 'es-ES' : 'en-US');

    recognition.onresult = (event: any) => {
      const transcript = event.results[event.results.length - 1][0].transcript.toLowerCase();
      
      if (transcript.includes('dashboard') || transcript.includes('analytics')) {
        navigate('/dashboard');
      } else if (transcript.includes('users') || transcript.includes('team')) {
        navigate('/users');
      } else if (transcript.includes('settings') || transcript.includes('config')) {
        navigate('/settings');
      } else if (transcript.includes('theme') || transcript.includes('dark') || transcript.includes('light')) {
        toggleTheme();
      } else if (transcript.includes('intel') || transcript.includes('archive')) {
        navigate('/intel');
      }
    };

    recognition.start();
    return () => recognition.stop();
  }, [isListening, navigate, toggleTheme, i18n.language]);

  const navItems = [
    {href: '/', icon: Home, label: t('home')},
    {href: '/users', icon: Users, label: t('users')},
    {href: '/mesh', icon: Globe, label: 'Mesh'},
    {href: '/dashboard', icon: LayoutDashboard, label: t('analytics')},
    {href: '/projects', icon: Layers, label: t('projects')},
    {href: '/intel', icon: Shield, label: 'Intel'},
    {href: '/messages', icon: MessageSquare, label: t('messages')},
  ];

  const breadcrumbs = location.pathname.split('/').filter(x => x);
  const unreadCount = notifications.filter(n => !n.read).length;

  const accentPresets = [
    {name: 'Operative', color: '#f97316'},
    {name: 'Emerald', color: '#10b981'},
    {name: 'Nexus', color: '#3b82f6'},
    {name: 'Ghost', color: '#8b5cf6'},
    {name: 'Alert', color: '#f43f5e'},
    {name: 'Solar', color: '#f59e0b'},
    {name: 'Mesh', color: '#06b6d4'},
    {name: 'Sync', color: '#6366f1'}
  ];

  const [activeGlobalEvent, setActiveGlobalEvent] = useState<string | null>(null);

  // Feature 21: Global Tactical Events
  useEffect(() => {
    const events = [
      "CRITICAL: Sector 7 Node Synchronization successful.",
      "ALERT: Sub-Dermal Encryption detected in North-Atlantic mesh.",
      "INFO: New Operative 'Sierra-4' has joined the Ghost Network.",
      "NOTICE: Nexus Core backup starting in T-minus 10 seconds.",
      "SECURITY: Unauthorized ping blocked at Firewall Node A9."
    ];

    const showEvent = () => {
      const randomEvent = events[Math.floor(Math.random() * events.length)];
      setActiveGlobalEvent(randomEvent);
      setTimeout(() => setActiveGlobalEvent(null), 5000);
    };

    const interval = setInterval(showEvent, 15000 + Math.random() * 20000);
    return () => clearInterval(interval);
  }, []);

  const languages = [
    {code: 'en', name: 'English'},
    {code: 'ur', name: 'اردو'},
    {code: 'es', name: 'Español'}
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0a0a0a] text-slate-900 dark:text-slate-100 transition-colors duration-300 font-sans">
      <style>{`
        :root { --accent-color: ${accentColor}; }
        .bg-accent { background-color: var(--accent-color); }
        .text-accent { color: var(--accent-color); }
        .border-accent { border-color: var(--accent-color); }
        .ring-accent { --tw-ring-color: var(--accent-color); }
      `}</style>
      
      <CommandPalette isOpen={isCommandPaletteOpen} onClose={() => setIsCommandPaletteOpen(false)} />
      
      <NexusBackground />

      {/* Voice Visualizer Overlay */}
      <AnimatePresence>
        {isListening && (
          <motion.div
            initial={{opacity: 0, scale: 0.9, y: 50}}
            animate={{opacity: 1, scale: 1, y: 0}}
            exit={{opacity: 0, scale: 0.9, y: 50}}
            className="fixed bottom-28 md:bottom-10 left-1/2 -translate-x-1/2 z-[200] bg-black/90 text-white px-8 py-4 rounded-[2rem] border border-accent/30 shadow-[0_0_50px_rgba(var(--accent-rgb),0.3)] flex items-center gap-6 backdrop-blur-xl"
          >
            <div className="flex items-center gap-1.5 h-8">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <motion.div
                  key={i}
                  animate={{
                    height: [10, 32, 12, 28, 16],
                  }}
                  transition={{
                    duration: 0.8,
                    repeat: Infinity,
                    delay: i * 0.1,
                  }}
                  className="w-1.5 bg-accent rounded-full"
                />
              ))}
            </div>
            <div className="text-left">
               <p className="text-[10px] font-black uppercase tracking-[0.2em] text-accent">Ghost Protocol</p>
               <p className="text-xs font-black uppercase">Listening for commands...</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 h-full w-20 xl:w-64 border-r border-slate-200 dark:border-white/10 p-4 z-50 bg-white/5 dark:bg-black/20 backdrop-blur-xl hidden md:flex flex-col overflow-y-auto custom-scrollbar">
        <div className="flex items-center gap-3 px-2 mb-10">
          {isWebGLAvailable() ? (
            <Logo3D />
          ) : (
            <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center shadow-lg shadow-black/20">
                <span className="text-white font-black text-xl">T</span>
            </div>
          )}
          <span className="hidden xl:block font-black text-2xl tracking-tighter italic">TEAM<span className="text-accent">HUB</span></span>
        </div>

        <nav className="space-y-2 flex-1">
          {navItems.map((item) => {
            const isActive = location.pathname === item.href;
            return (
              <Link
                key={item.href}
                to={item.href}
                className={cn(
                  "flex items-center gap-3 p-3 rounded-xl transition-all duration-300 group relative overflow-hidden",
                  isActive 
                    ? "text-white shadow-lg shadow-black/10" 
                    : "hover:bg-slate-200 dark:hover:bg-white/5 text-slate-500 dark:text-slate-400"
                )}
              >
                <item.icon size={22} className={cn("shrink-0 z-10", !isActive && "group-hover:scale-110 transition-transform")} />
                <span className="hidden xl:block font-bold z-10">{item.label}</span>
                {isActive && (
                    <motion.div 
                        layoutId="active-pill"
                        className="absolute inset-0 bg-accent"
                        transition={{type: 'spring', bounce: 0.2, duration: 0.6}}
                    />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="space-y-4 pt-4 border-t border-slate-200 dark:border-white/10">
          <button
            onClick={() => setShowLangMenu(!showLangMenu)}
            className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-slate-200 dark:hover:bg-white/5 transition-all text-slate-500"
          >
            <Languages size={20} />
            <span className="hidden xl:block font-bold">Language</span>
          </button>

          <button
            onClick={() => setShowAccentPicker(!showAccentPicker)}
            className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-slate-200 dark:hover:bg-white/5 transition-all text-slate-500"
          >
            <Palette size={20} />
            <span className="hidden xl:block font-bold">{t('accent')}</span>
          </button>

          <button
            onClick={toggleTheme}
            className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-slate-200 dark:hover:bg-white/5 transition-all group text-slate-500"
          >
            {theme === 'dark' ? <Sun size={20} className="text-yellow-500" /> : <Moon size={20} className="text-blue-500" />}
            <span className="hidden xl:block font-bold">{t('theme')}</span>
          </button>
          
          <div className="hidden xl:block p-4 bg-orange-500/5 rounded-2xl border border-orange-500/10">
             <p className="text-[10px] font-black text-accent uppercase mb-1">{t('status')}</p>
             <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <p className="text-xs font-bold">{t('online')}</p>
             </div>
          </div>
        </div>
      </aside>

      {/* Language Picker Popover */}
      <AnimatePresence>
        {showLangMenu && (
          <>
            <div className="fixed inset-0 z-[60]" onClick={() => setShowLangMenu(false)} />
            <motion.div 
              initial={{opacity: 0, x: -10}}
              animate={{opacity: 1, x: 0}}
              exit={{opacity: 0, x: -10}}
              className="fixed left-24 bottom-28 p-4 bg-white dark:bg-[#1a1a1a] border border-slate-200 dark:border-white/10 rounded-2xl shadow-2xl z-[70] w-48"
            >
              <p className="text-[10px] font-black uppercase mb-4 tracking-widest opacity-50">Select Language</p>
              <div className="grid grid-cols-1 gap-2">
                {languages.map(l => (
                  <button 
                    key={l.code}
                    onClick={() => { i18n.changeLanguage(l.code); setShowLangMenu(false); }}
                    className="flex items-center justify-between p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-white/5 transition-all text-left"
                  >
                    <span className="text-xs font-bold">{l.name}</span>
                    {i18n.language === l.code && <span className="w-1.5 h-1.5 rounded-full bg-accent" />}
                  </button>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Accent Picker Popover */}
      <AnimatePresence>
        {showAccentPicker && (
          <>
            <div className="fixed inset-0 z-[60]" onClick={() => setShowAccentPicker(false)} />
            <motion.div 
              initial={{opacity: 0, x: -10}}
              animate={{opacity: 1, x: 0}}
              exit={{opacity: 0, x: -10}}
              className="fixed left-24 bottom-24 p-4 bg-white dark:bg-[#1a1a1a] border border-slate-200 dark:border-white/10 rounded-2xl shadow-2xl z-[70] w-48"
            >
              <p className="text-[10px] font-black uppercase mb-4 tracking-widest opacity-50">Choose Theme</p>
              <div className="grid grid-cols-2 gap-2">
                {accentPresets.map(p => (
                  <button 
                    key={p.name}
                    onClick={() => { setAccentColor(p.color); setShowAccentPicker(false); }}
                    className="flex flex-col items-center gap-2 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-white/5 transition-all text-center group"
                  >
                    <div className="w-8 h-8 rounded-full shadow-lg group-hover:scale-110 transition-transform" style={{backgroundColor: p.color}} />
                    <span className="text-[10px] font-black uppercase tracking-tighter truncate w-full">{p.name}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="md:pl-20 xl:pl-64 pb-24 md:pb-0">
        {/* Navbar */}
        <header className="h-20 border-b border-slate-200 dark:border-white/10 px-4 md:px-8 flex items-center justify-between sticky top-0 bg-white/70 dark:bg-black/70 backdrop-blur-md z-40">
          <div className="flex items-center gap-4">
             <div className="md:hidden w-10 h-10 rounded-xl bg-accent flex items-center justify-center">
                <span className="text-white font-black">T</span>
             </div>
             <button 
                onClick={() => setIsCommandPaletteOpen(true)}
                className="flex items-center bg-slate-100 dark:bg-white/5 px-4 py-2.5 rounded-2xl border border-slate-200 dark:border-white/10 w-40 md:w-80 lg:w-96 group hover:border-accent/50 transition-all text-left"
              >
                <Search size={18} className="text-slate-400 mr-3" />
                <span className="text-xs md:text-sm font-bold text-slate-400 flex-1 truncate">Search or jump to...</span>
                <div className="hidden sm:flex items-center gap-1 bg-white dark:bg-white/10 px-2 py-1 rounded-lg border border-slate-200 dark:border-white/20 shadow-sm">
                  <CommandIcon size={12} className="text-slate-500" />
                  <span className="text-[10px] font-black text-slate-500">K</span>
                </div>
              </button>
          </div>

          <div className="flex items-center gap-3 md:gap-6">
            <div className="relative hidden sm:block">
              <button 
                onClick={() => setShowLangMenu(!showLangMenu)}
                className="p-2.5 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-500 hover:text-accent hover:border-accent/50 transition-all flex items-center gap-2"
              >
                <Languages size={20} />
                <span className="text-[10px] font-black uppercase tracking-widest">{i18n.language}</span>
              </button>
            </div>

            <div className="relative">
              <button 
                onClick={() => setShowNotifications(!showNotifications)}
                className="p-2.5 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-500 hover:text-accent hover:border-accent/50 transition-all relative"
              >
                <Bell size={20} />
                {unreadCount > 0 && (
                  <span className="absolute top-2 right-2 w-2 h-2 bg-accent rounded-full border-2 border-white dark:border-[#0a0a0a]" />
                )}
              </button>
              
              <AnimatePresence>
                {showNotifications && (
                  <>
                    <div className="fixed inset-0 z-[60]" onClick={() => setShowNotifications(false)} />
                    <motion.div 
                      initial={{opacity: 0, y: 10, scale: 0.95}}
                      animate={{opacity: 1, y: 0, scale: 1}}
                      exit={{opacity: 0, y: 10, scale: 0.95}}
                      className="absolute right-0 mt-4 w-80 bg-white dark:bg-[#1a1a1a] border border-slate-200 dark:border-white/10 rounded-3xl shadow-2xl z-[70] overflow-hidden"
                    >
                      <div className="p-4 border-b border-slate-200 dark:border-white/10 flex items-center justify-between bg-slate-50/50 dark:bg-white/5">
                         <h4 className="font-black text-[10px] uppercase tracking-[0.2em] opacity-50">Transmissions</h4>
                         {unreadCount > 0 && (
                            <span className="text-[10px] bg-accent text-white px-2 py-0.5 rounded-full font-black">{unreadCount} New</span>
                         )}
                      </div>
                      <div className="max-h-96 overflow-y-auto">
                         {notifications.length > 0 ? notifications.map((notif) => (
                           <div 
                            key={notif.id} 
                            onClick={() => markAsRead(notif.id)}
                            className={cn(
                                "p-4 hover:bg-slate-50 dark:hover:bg-white/5 cursor-pointer border-b border-slate-100 dark:border-white/5 last:border-0 transition-colors",
                                !notif.read && "bg-accent/5"
                            )}
                           >
                              <div className="flex items-center gap-2 mb-1">
                                 <div className={cn("w-2 h-2 rounded-full", notif.color)} />
                                 <p className="font-black text-sm tracking-tight">{notif.title}</p>
                              </div>
                              <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1 font-bold">{notif.desc}</p>
                              <p className="text-[8px] font-black text-slate-400 uppercase mt-2">{notif.time}</p>
                           </div>
                         )) : (
                            <div className="p-10 text-center text-slate-400">
                                <Bell size={32} className="mx-auto mb-2 opacity-20" />
                                <p className="text-[10px] font-black uppercase tracking-widest">No Alerts detected</p>
                            </div>
                         )}
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>

            <div className="hidden lg:flex flex-col items-end">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                <span className="text-[9px] font-black text-accent uppercase tracking-widest">{user?.role} Tier</span>
              </div>
              <span className="text-sm font-black uppercase truncate max-w-[120px]">{user?.name}</span>
            </div>
            
            <div className="relative">
                <button 
                    onClick={() => setShowProfileMenu(!showProfileMenu)}
                    className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-accent to-rose-500 p-0.5 shadow-lg shadow-black/10 active:scale-95 transition-transform overflow-hidden"
                >
                    <img 
                      src={user?.avatar} 
                      alt="Avatar" 
                      className="w-full h-full rounded-[14px] bg-slate-100 object-cover"
                    />
                </button>

                <AnimatePresence>
                    {showProfileMenu && (
                        <>
                            <div className="fixed inset-0 z-[60]" onClick={() => setShowProfileMenu(false)} />
                            <motion.div 
                                initial={{opacity: 0, y: 10, scale: 0.95}}
                                animate={{opacity: 1, y: 0, scale: 1}}
                                exit={{opacity: 0, y: 10, scale: 0.95}}
                                className="absolute right-0 mt-4 w-56 bg-white dark:bg-[#1a1a1a] border border-slate-200 dark:border-white/10 rounded-2xl shadow-2xl z-[70] overflow-hidden"
                            >
                                <div className="p-4 border-b border-slate-200 dark:border-white/10 text-center">
                                    <p className="font-black text-sm">{user?.name}</p>
                                    <p className="text-[10px] font-black uppercase text-slate-400 mt-1 tracking-widest">{user?.username}</p>
                                </div>
                                <div className="p-2">
                                    <button 
                                        onClick={() => navigate('/settings')}
                                        className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-white/5 transition-all text-xs font-bold"
                                    >
                                        <Settings size={16} /> Admin Settings
                                    </button>
                                    <button 
                                        onClick={() => { logout(); navigate('/login'); }}
                                        className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-red-50 dark:hover:bg-red-500/10 transition-all text-xs font-bold text-red-500"
                                    >
                                        <LogOut size={16} /> Terminate Session
                                    </button>
                                </div>
                            </motion.div>
                        </>
                    )}
                </AnimatePresence>
            </div>
          </div>
        </header>

        {/* Feature 17: Breadcrumbs */}
        <div className="px-4 md:px-8 pt-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <Breadcrumbs />
            
            <AnimatePresence>
                {activeGlobalEvent && (
                    <motion.div 
                        initial={{opacity: 0, x: 20}}
                        animate={{opacity: 1, x: 0}}
                        exit={{opacity: 0, x: 20}}
                        className="bg-black/80 dark:bg-orange-500/10 backdrop-blur-md border border-orange-500/20 px-4 py-2 rounded-xl flex items-center gap-3 shadow-2xl"
                    >
                        <Zap size={14} className="text-orange-500 animate-pulse" />
                        <span className="text-[10px] font-black text-white dark:text-orange-500 uppercase tracking-widest">{activeGlobalEvent}</span>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>

        <section className="p-4 md:p-8 min-h-[calc(100vh-140px)] max-w-[1600px] mx-auto">
          {children}
        </section>

        {/* Feature 18: Mobile Bottom Nav */}
        <nav className="md:hidden fixed bottom-0 left-0 right-0 h-20 bg-white/80 dark:bg-black/80 backdrop-blur-xl border-t border-slate-200 dark:border-white/10 flex items-center justify-around px-4 z-[100]">
            {navItems.map((item) => {
                const isActive = location.pathname === item.href;
                return (
                    <Link key={item.href} to={item.href} className="relative p-3">
                        <item.icon size={24} className={isActive ? "text-accent" : "text-slate-400"} />
                        {isActive && <motion.div layoutId="mobile-bar" className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-accent" />}
                    </Link>
                );
            })}
            <button onClick={toggleTheme} className="p-3">
                {theme === 'dark' ? <Sun size={24} className="text-yellow-500" /> : <Moon size={24} className="text-slate-400" />}
            </button>
        </nav>
      </main>
    </div>
  );
}

