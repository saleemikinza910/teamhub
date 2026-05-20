import {useState, useEffect} from 'react';
import {motion, AnimatePresence} from 'motion/react';
import {Search, User, LayoutDashboard, Home, Command, X, MessageSquare, Mic, MicOff, Activity, Palette, Settings} from 'lucide-react';
import {useNavigate} from 'react-router-dom';
import {cn} from '../lib/utils';

import {useAppContext} from '../context/AppContext';

export default function CommandPalette({isOpen, onClose}: {isOpen: boolean; onClose: () => void}) {
  const {isListening, setIsListening} = useAppContext();
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const speak = (text: string) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1.1;
    utterance.pitch = 1.2;
    window.speechSynthesis.speak(utterance);
  };

  const startVoiceCommand = () => {
    const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;
    if (!SpeechRecognition) {
      alert("Voice recognition not supported in this browser.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    
    recognition.onresult = (event: any) => {
      const speechToText = event.results[0][0].transcript.toLowerCase();
      setQuery(speechToText);

      if (speechToText.includes('go to users') || speechToText.includes('users')) {
        handleNavigation('/users', 'Accessing Operative Directory');
      } else if (speechToText.includes('go home') || speechToText.includes('home')) {
        handleNavigation('/', 'Returning to Home Terminal');
      } else if (speechToText.includes('dashboard')) {
        handleNavigation('/dashboard', 'Synchronizing Strategic Analytics');
      }
    };

    recognition.start();
  };

  const handleNavigation = (path: string, speechText: string) => {
    speak(speechText);
    navigate(path);
    onClose();
  };

  const results = [
    {id: 'home', title: 'Home Terminal', icon: Home, path: '/'},
    {id: 'users', title: 'Team Directory', icon: User, path: '/users'},
    {id: 'dashboard', title: 'Strategic Analytics', icon: LayoutDashboard, path: '/dashboard'},
    {id: 'logs', title: 'Kernel Logs (System)', icon: Activity, path: '/logs'},
    {id: 'style', title: 'Design System (StyleGuide)', icon: Palette, path: '/style-guide'},
    {id: 'projects', title: 'Mission Board (Kanban)', icon: Command, path: '/projects'},
    {id: 'messages', title: 'Comms Hub (Chat)', icon: MessageSquare, path: '/messages'},
    {id: 'settings', title: 'Admin Terminal (Settings)', icon: Settings, path: '/settings'},
  ].filter(item => item.title.toLowerCase().includes(query.toLowerCase()));

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[15vh] px-4">
        <motion.div
           initial={{opacity: 0}}
           animate={{opacity: 1}}
           exit={{opacity: 0}}
           onClick={onClose}
           className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        />
        
        <motion.div
          initial={{opacity: 0, scale: 0.9, y: -20}}
          animate={{opacity: 1, scale: 1, y: 0}}
          exit={{opacity: 0, scale: 0.9, y: 10}}
          className="relative w-full max-w-xl bg-white dark:bg-[#1a1a1a] rounded-3xl shadow-2xl border border-slate-200 dark:border-white/10 overflow-hidden"
        >
          <div className="flex items-center px-4 py-4 border-b border-slate-200 dark:border-white/10">
            <Search className="text-slate-400 mr-3" size={20} />
            <input
              autoFocus
              type="text"
              placeholder="Type a command or search..."
              className="flex-1 bg-transparent border-none focus:ring-0 text-lg outline-none font-bold"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button 
              onClick={startVoiceCommand}
              className={cn(
                "p-2 rounded-xl transition-all mr-2",
                isListening ? "bg-red-500 text-white animate-pulse" : "bg-slate-100 dark:bg-white/5 text-slate-400 hover:text-orange-500"
              )}
            >
              {isListening ? <Mic size={20} /> : <MicOff size={20} />}
            </button>
            <div className="flex items-center gap-1 bg-slate-100 dark:bg-white/5 px-2 py-1 rounded-lg border border-slate-200 dark:border-white/10 text-[10px] font-bold text-slate-500">
              ESC
            </div>
          </div>

          <div className="max-h-[60vh] overflow-y-auto p-2">
            {results.length > 0 ? (
              <div className="space-y-1">
                <p className="px-3 py-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">Suggestions</p>
                {results.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleNavigation(item.path, `Navigating to ${item.title}`)}
                    className="w-full flex items-center gap-3 px-3 py-3 rounded-2xl hover:bg-orange-500 hover:text-white transition-all group group text-left"
                  >
                    <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-white/5 flex items-center justify-center group-hover:bg-white/20 transition-colors">
                      <item.icon size={18} />
                    </div>
                    <span className="font-bold">{item.title}</span>
                    <div className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity">
                       <Command size={14} />
                    </div>
                  </button>
                ))}
              </div>
            ) : (
                <div className="py-12 text-center text-slate-500">
                    <p className="font-bold">No results found for "{query}"</p>
                    <p className="text-sm">Try searching for 'users' or 'dashboard'</p>
                </div>
            )}
          </div>

          <div className="px-4 py-3 bg-slate-50 dark:bg-black/20 border-t border-slate-200 dark:border-white/10 flex items-center justify-between text-[11px] font-bold text-slate-400">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1"><Mic size={12} /> Voice commands: "users", "theme", "dashboard"</span>
            </div>
            <span>TEAMHUB CMD</span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
