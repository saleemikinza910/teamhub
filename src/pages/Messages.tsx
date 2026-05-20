import {useState, useRef, useEffect} from 'react';
import {motion, AnimatePresence} from 'motion/react';
import {
  Send, 
  Search, 
  MoreVertical, 
  Phone, 
  Video, 
  Paperclip, 
  Smile, 
  CheckCheck,
  Zap,
  Info,
  ShieldCheck
} from 'lucide-react';
import {cn} from '../lib/utils';

interface Chat {
  id: string;
  name: string;
  lastMessage: string;
  time: string;
  unread: number;
  online: boolean;
  avatar: string;
}

const chats: Chat[] = [
  {id: '1', name: 'Leanne Graham', lastMessage: 'The Sector 7 nodes are now secured.', time: '2m', unread: 2, online: true, avatar: 'Leanne'},
  {id: '2', name: 'Ervin Howell', lastMessage: 'I updated the protocol patches as requested.', time: '14m', unread: 0, online: true, avatar: 'Ervin'},
  {id: '3', name: 'Clementine Bauch', lastMessage: 'Can you review the UI refactor changes?', time: '1h', unread: 0, online: false, avatar: 'Clementine'},
  {id: '4', name: 'Patricia Lebsack', lastMessage: 'Nexus transmission is holding steady at 80%.', time: '3h', unread: 0, online: true, avatar: 'Patricia'},
  {id: '5', name: 'Chelsey Dietrich', lastMessage: 'Strategic report for Q2 is ready.', time: '5h', unread: 0, online: false, avatar: 'Chelsey'},
];

interface Message {
  id: number;
  text: string;
  sent: boolean;
  time: string;
  isGhost?: boolean;
  timeLeft?: number;
}

export default function Messages() {
  const [selectedChat, setSelectedChat] = useState<Chat>(chats[0]);
  const [message, setMessage] = useState('');
  const [isGhostMode, setIsGhostMode] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {id: 1, text: 'Hello! Have you checked the latest system status?', sent: false, time: '10:15 AM'},
    {id: 2, text: 'Yes, everything looks optimal. Sector 7 is green.', sent: true, time: '10:17 AM'},
    {id: 3, text: 'Excellent. I am uploading the new architecture drafts now.', sent: false, time: '10:20 AM'},
  ]);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Self-destruct logic for Ghost Messages
  useEffect(() => {
    const timer = setInterval(() => {
      setMessages(prev => {
        const updated = prev.map(msg => {
          if (msg.isGhost && msg.timeLeft !== undefined) {
             return {...msg, timeLeft: msg.timeLeft - 1};
          }
          return msg;
        }).filter(msg => msg.timeLeft === undefined || msg.timeLeft > 0);
        return updated;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
        scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = () => {
    if (!message.trim()) return;
    const newMessage: Message = {
        id: Date.now(), 
        text: message, 
        sent: true, 
        time: new Date().toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'}),
        isGhost: isGhostMode,
        timeLeft: isGhostMode ? 10 : undefined
    };

    setMessages([...messages, newMessage]);
    setMessage('');
    
    // Auto-reply simulation
    setTimeout(() => {
      setMessages(prev => [...prev, {
        id: Date.now() + 1, 
        text: 'Acknowledged. Node has successfully captured the transmission data.', 
        sent: false, 
        time: new Date().toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'})
      }]);
    }, 1500);
  };

  return (
    <div className="h-[calc(100vh-180px)] bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-[3rem] overflow-hidden flex shadow-2xl relative">
      {/* Sidebar */}
      <aside className="w-80 border-r border-slate-200 dark:border-white/10 flex flex-col bg-slate-50/50 dark:bg-black/20">
        <div className="p-6 border-b border-slate-200 dark:border-white/10">
          <h2 className="text-2xl font-black tracking-tighter uppercase italic mb-6">Comms <span className="text-orange-500 underline decoration-orange-500/20">Hub</span></h2>
          <div className="relative group">
             <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-orange-500 transition-colors" />
             <input 
                type="text" 
                placeholder="Find teammate..." 
                className="w-full pl-10 pr-4 py-3 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl text-xs font-bold outline-none focus:border-orange-500 transition-all shadow-inner"
             />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-2 custom-scrollbar">
            {chats.map((chat) => (
                <button
                    key={chat.id}
                    onClick={() => setSelectedChat(chat)}
                    className={cn(
                        "w-full flex items-center gap-4 p-4 rounded-[1.5rem] transition-all group relative overflow-hidden",
                        selectedChat.id === chat.id 
                            ? "bg-white dark:bg-slate-800 shadow-xl shadow-black/10" 
                            : "hover:bg-slate-100 dark:hover:bg-white/5"
                    )}
                >
                    <AnimatePresence>
                        {selectedChat.id === chat.id && (
                            <motion.div 
                                layoutId="chat-active"
                                className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-orange-500 rounded-full" 
                            />
                        )}
                    </AnimatePresence>
                    <div className="relative shrink-0">
                        <div className="w-12 h-12 rounded-2xl bg-slate-200 overflow-hidden border border-slate-200 dark:border-white/10">
                           <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${chat.avatar}`} alt={chat.name} />
                        </div>
                        {chat.online && <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-white dark:border-slate-800 animate-pulse" />}
                    </div>
                    <div className="flex-1 text-left overflow-hidden">
                        <div className="flex items-center justify-between mb-1">
                            <span className="font-black text-sm tracking-tight">{chat.name}</span>
                            <span className="text-[9px] font-black text-slate-400 uppercase">{chat.time}</span>
                        </div>
                        <p className={cn("text-xs font-bold truncate", chat.unread > 0 ? "text-slate-800 dark:text-slate-100" : "text-slate-500")}>
                            {chat.lastMessage}
                        </p>
                    </div>
                    {chat.unread > 0 && (
                        <div className="w-5 h-5 bg-orange-500 rounded-full flex items-center justify-center text-[10px] font-black text-white shrink-0 shadow-lg shadow-orange-500/20">
                            {chat.unread}
                        </div>
                    )}
                </button>
            ))}
        </div>
      </aside>

      {/* Main Chat Area */}
      <main className="flex-1 flex flex-col bg-white dark:bg-[#060606]/90 relative">
        {/* Ghost Mode HUD Background */}
        <AnimatePresence>
            {isGhostMode && (
                <motion.div 
                    initial={{opacity: 0}}
                    animate={{opacity: 1}}
                    exit={{opacity: 0}}
                    className="absolute inset-0 pointer-events-none border-2 border-orange-500 animate-pulse opacity-10 mix-blend-overlay z-0"
                />
            )}
        </AnimatePresence>

        {/* Header */}
        <header className="px-8 py-4 border-b border-slate-200 dark:border-white/10 flex items-center justify-between bg-white/50 dark:bg-black/20 backdrop-blur-md relative z-10">
            <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl overflow-hidden border border-slate-200 dark:border-white/10">
                    <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${selectedChat.avatar}`} alt={selectedChat.name} />
                </div>
                <div>
                   <h3 className="font-black text-lg tracking-tight leading-none">{selectedChat.name}</h3>
                   <div className="flex items-center gap-1.5 mt-1">
                      <div className={cn("w-1.5 h-1.5 rounded-full", selectedChat.online ? "bg-green-500" : "bg-slate-400")} />
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                         {selectedChat.online ? 'Tactical Sync Active' : 'Offline Mode'}
                      </span>
                   </div>
                </div>
            </div>
            <div className="flex items-center gap-3">
               <button 
                 onClick={() => setIsGhostMode(!isGhostMode)}
                 className={cn(
                    "px-4 py-2 rounded-xl flex items-center gap-2 font-black text-[10px] uppercase tracking-widest transition-all border",
                    isGhostMode 
                        ? "bg-orange-500 border-orange-500 text-white shadow-lg shadow-orange-500/30" 
                        : "bg-slate-100 dark:bg-white/5 border-transparent text-slate-400 hover:text-orange-500"
                 )}
               >
                  <Zap size={14} /> {isGhostMode ? 'Ghost Mode ON' : 'Whisper Mode'}
               </button>
               <div className="h-8 w-px bg-slate-200 dark:bg-white/10 mx-2" />
               <button className="p-3 rounded-2xl bg-slate-100 dark:bg-white/5 text-slate-500 hover:text-orange-500 transition-all border border-transparent hover:border-orange-500/50">
                  <Phone size={18} />
               </button>
               <button className="p-3 rounded-2xl bg-slate-100 dark:bg-white/5 text-slate-500 hover:text-orange-500 transition-all border border-transparent hover:border-orange-500/50">
                  <Video size={18} />
               </button>
            </div>
        </header>

        {/* Messages List */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto p-8 space-y-6 bg-slate-50/20 dark:bg-transparent relative z-10 custom-scrollbar">
            <AnimatePresence>
                {messages.map((msg) => (
                    <motion.div
                        layout
                        initial={{opacity: 0, scale: 0.9, y: 20}}
                        animate={{opacity: 1, scale: 1, y: 0}}
                        exit={{opacity: 0, scale: 0.8, filter: 'blur(10px)'}}
                        key={msg.id}
                        className={cn(
                            "flex flex-col max-w-[70%]",
                            msg.sent ? "ml-auto items-end" : "mr-auto items-start"
                        )}
                    >
                        <div className={cn(
                            "p-5 rounded-[2.5rem] text-sm font-bold shadow-sm relative overflow-hidden group transition-all",
                            msg.sent 
                                ? (msg.isGhost ? "bg-slate-900 border border-orange-500 text-orange-500" : "bg-orange-500 text-white shadow-orange-500/10") 
                                : "bg-white dark:bg-white/5 border border-slate-200 dark:border-white/5",
                            msg.sent ? "rounded-tr-none" : "rounded-tl-none"
                        )}>
                            <p className="relative z-10 leading-relaxed font-sans">{msg.text}</p>
                            {msg.isGhost && (
                                <div className="mt-2 flex items-center justify-end gap-2">
                                    <div className="w-full h-0.5 bg-orange-500/10 rounded-full overflow-hidden">
                                        <motion.div 
                                            initial={{width: '100%'}}
                                            animate={{width: '0%'}}
                                            transition={{duration: 10, ease: 'linear'}}
                                            className="h-full bg-orange-500 shadow-[0_0_8px_rgba(249,115,22,1)]"
                                        />
                                    </div>
                                    <span className="text-[9px] font-black">{msg.timeLeft}s</span>
                                </div>
                            )}
                        </div>
                        <div className="flex items-center gap-2 mt-2 px-1">
                            <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{msg.time}</span>
                            {msg.sent && <CheckCheck size={12} className={cn(msg.isGhost ? "text-orange-500/50" : "text-orange-500")} />}
                        </div>
                    </motion.div>
                ))}
            </AnimatePresence>
        </div>

        {/* Footer / Input */}
        <footer className="p-6 border-t border-slate-200 dark:border-white/10 bg-white/50 dark:bg-black/20 backdrop-blur-md relative z-10">
            <div className={cn(
                "flex items-center gap-4 p-2 rounded-[2.5rem] border transition-all shadow-inner",
                isGhostMode ? "bg-orange-500/5 border-orange-500/40" : "bg-white dark:bg-white/5 border-slate-200 dark:border-white/10 focus-within:border-orange-500"
            )}>
                <button className="p-3 text-slate-400 hover:text-orange-500 transition-colors">
                    <Smile size={22} />
                </button>
                <input 
                    type="text" 
                    placeholder={isGhostMode ? "Ghost transmission active..." : "Type your mission report..."} 
                    className="flex-1 bg-transparent border-none focus:ring-0 text-sm font-bold outline-none h-12 px-2 placeholder:text-slate-500"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                />
                <button 
                    onClick={handleSend}
                    className={cn(
                        "w-12 h-12 rounded-full flex items-center justify-center transition-all bg-orange-500 text-white shadow-xl shadow-orange-500/20 active:scale-90",
                        isGhostMode && "animate-pulse"
                    )}
                >
                    <Send size={20} />
                </button>
            </div>
            <div className="mt-4 px-4 flex items-center justify-between">
                <div className="flex items-center gap-4 text-[9px] font-black text-slate-400 tracking-[0.2em] uppercase">
                    <span className="flex items-center gap-1"><ShieldCheck size={12} className="text-orange-500" /> End-to-end Encrypted</span>
                    <span className="hidden sm:inline-block">•</span>
                    <span className="hidden sm:inline-block">Sector 7 Secure Node</span>
                </div>
                <div className="text-[9px] font-black text-slate-400 uppercase tracking-widest">
                   Latency: <span className="text-orange-500">12ms</span>
                </div>
            </div>
        </footer>
      </main>
    </div>
  );
}
