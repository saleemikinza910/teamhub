import {useState, useRef} from 'react';
import {motion, AnimatePresence} from 'motion/react';
import {useNavigate} from 'react-router-dom';
import {useAppContext} from '../context/AppContext';
import {
  Lock, 
  User, 
  ChevronRight, 
  ShieldCheck, 
  Scan, 
  AlertCircle
} from 'lucide-react';

export default function Login() {
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('admin123');
  const [isLoading, setIsLoading] = useState(false);
  const [isBioScanning, setIsBioScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const navigate = useNavigate();
  const {login} = useAppContext();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    // Initial credentials check
    setTimeout(() => {
      if (username === 'admin' && password === 'admin123') {
        setIsBioScanning(true);
        startCamera();
      } else {
        setError('UNAUTHORIZED: Invalid Credentials Signature');
        setIsLoading(false);
      }
    }, 1200);
  };

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({video: true});
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      
      // Simulate scanning
      let progress = 0;
      const interval = setInterval(() => {
        progress += 1.5;
        setScanProgress(Math.min(progress, 100));
        
        if (progress >= 100) {
          clearInterval(interval);
          completeLogin(stream);
        }
      }, 50);
    } catch (err) {
      console.error(err);
      // Fallback: Continue without camera if failed (for browsers without camera)
      let progress = 0;
      const interval = setInterval(() => {
        progress += 5;
        setScanProgress(Math.min(progress, 100));
        if (progress >= 100) {
          clearInterval(interval);
          completeLogin(null);
        }
      }, 50);
    }
  };

  const completeLogin = (stream: MediaStream | null) => {
    setTimeout(() => {
      if (stream) stream.getTracks().forEach(t => t.stop());
      login(username);
      navigate('/');
    }, 800);
  };

  return (
    <div className="min-h-screen bg-[#020617] flex items-center justify-center p-6 font-sans relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,#f9731610,transparent:70%)]" />
      <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/micro-carbon.png')]" />

      <motion.div 
        initial={{opacity: 0, scale: 0.95}}
        animate={{opacity: 1, scale: 1}}
        className="relative w-full max-w-lg"
      >
        <div className="bg-slate-900/40 backdrop-blur-3xl border border-white/10 rounded-[3rem] p-10 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.6)] overflow-hidden">
            {!isBioScanning ? (
                <>
                    <header className="mb-10 text-center">
                        <div className="inline-flex p-4 bg-orange-500/10 text-orange-500 rounded-3xl mb-6 shadow-glow">
                            <ShieldCheck size={40} className="drop-shadow-[0_0_10px_rgba(249,115,22,0.5)]" />
                        </div>
                        <h1 className="text-4xl font-black italic uppercase tracking-tighter text-white">Nexus <span className="text-orange-500 underline decoration-orange-500/30">Auth</span></h1>
                        <p className="text-slate-500 font-bold uppercase text-[10px] tracking-[0.4em] mt-2">Level 7 Operative Terminal</p>
                    </header>

                    <form onSubmit={handleLogin} className="space-y-6">
                        <AnimatePresence mode="wait">
                            {error && (
                                <motion.div 
                                    initial={{opacity: 0, y: -10}}
                                    animate={{opacity: 1, y: 0}}
                                    exit={{opacity: 0, y: -10}}
                                    className="p-4 bg-red-500/10 border border-red-500/20 rounded-2xl flex items-center gap-3 text-red-500 text-xs font-black uppercase"
                                >
                                    <AlertCircle size={16} />
                                    {error}
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <div className="space-y-4">
                            <div className="relative group">
                                <User className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-orange-500 transition-colors" size={20} />
                                <input 
                                    type="text" 
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    placeholder="Operative ID"
                                    className="w-full pl-14 pr-6 py-5 bg-black/40 border border-white/5 rounded-2xl text-white font-bold outline-none focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10 transition-all placeholder:text-slate-700 placeholder:uppercase placeholder:text-[10px] placeholder:tracking-widest"
                                />
                            </div>
                            <div className="relative group">
                                <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-orange-500 transition-colors" size={20} />
                                <input 
                                    type="password" 
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Encryption Key"
                                    className="w-full pl-14 pr-6 py-5 bg-black/40 border border-white/5 rounded-2xl text-white font-bold outline-none focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10 transition-all placeholder:text-slate-700 placeholder:uppercase placeholder:text-[10px] placeholder:tracking-widest"
                                />
                            </div>
                        </div>

                        <button 
                            type="submit"
                            disabled={isLoading}
                            className="w-full py-5 bg-orange-500 text-white rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-2xl shadow-orange-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 relative group overflow-hidden"
                        >
                            <span className="relative z-10 flex items-center justify-center gap-2">
                                {isLoading ? (
                                    <motion.div 
                                        animate={{rotate: 360}}
                                        transition={{duration: 1, repeat: Infinity, ease: 'linear'}}
                                        className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                                    />
                                ) : (
                                    <>Authorize Access <ChevronRight size={16} /></>
                                )}
                            </span>
                            <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 skew-x-12" />
                        </button>
                    </form>

                    <p className="mt-10 text-center text-[10px] font-black text-slate-600 uppercase tracking-widest">
                        Tip: use "admin" / "admin123"
                    </p>
                </>
            ) : (
                <div className="flex flex-col items-center">
                    <div className="relative w-64 h-64 mb-10 group">
                        <div className="absolute inset-0 rounded-full border-4 border-orange-500/20 animate-ping shadow-[0_0_30px_rgba(249,115,22,0.3)]" />
                        
                        <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-orange-500 shadow-2xl bg-black flex items-center justify-center">
                            <video 
                                ref={videoRef} 
                                autoPlay 
                                playsInline 
                                className="w-full h-full object-cover scale-x-[-1]"
                            />
                            
                            {/* Scanning Line */}
                            <motion.div 
                                animate={{top: ['0%', '100%']}}
                                transition={{duration: 2, repeat: Infinity, ease: "linear"}}
                                className="absolute left-0 w-full h-0.5 bg-orange-400 shadow-[0_0_15px_rgba(249,115,22,1)] z-10"
                            />
                            
                            {/* HUD Overlays */}
                            <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                                <div className="text-[8px] font-black text-orange-500 uppercase flex flex-col items-center gap-1">
                                    <div className="flex gap-1 animate-pulse">
                                        <Scan size={32} />
                                    </div>
                                    <span className="bg-black/60 px-2 py-0.5 rounded tracking-tighter">Biometric Scan Active</span>
                                </div>
                            </div>
                        </div>

                        {/* Scanner Decoration */}
                        <div className="absolute -top-4 -left-4 p-4 border-l-2 border-t-2 border-orange-500 rounded-tl-2xl" />
                        <div className="absolute -top-4 -right-4 p-4 border-r-2 border-t-2 border-orange-500 rounded-tr-2xl" />
                        <div className="absolute -bottom-4 -left-4 p-4 border-l-2 border-b-2 border-orange-500 rounded-bl-2xl" />
                        <div className="absolute -bottom-4 -right-4 p-4 border-r-2 border-b-2 border-orange-500 rounded-br-2xl" />
                    </div>

                    <div className="w-full max-w-xs space-y-4 text-center">
                        <div className="flex justify-between items-end mb-2">
                            <span className="text-[10px] font-black text-orange-400 uppercase tracking-widest">Processing Bio-ID</span>
                            <span className="text-xl font-black italic text-orange-500">{Math.round(scanProgress)}%</span>
                        </div>
                        <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                            <motion.div 
                                animate={{width: `${scanProgress}%`}}
                                className="h-full bg-orange-500 shadow-[0_0_10px_rgba(249,115,22,1)]"
                            />
                        </div>
                    </div>
                </div>
            )}
        </div>
      </motion.div>
    </div>
  );
}
