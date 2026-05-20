import {Link} from 'react-router-dom';
import {motion} from 'motion/react';
import {Ghost, ArrowLeft, Home} from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center text-center px-6">
      <motion.div
        animate={{
          y: [0, -20, 0],
          opacity: [0.5, 1, 0.5]
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="text-slate-200 dark:text-white/5 mb-8"
      >
        <Ghost size={160} />
      </motion.div>
      
      <h1 className="text-8xl font-black tracking-tighter uppercase italic mb-4">404</h1>
      <h2 className="text-2xl font-black uppercase tracking-widest text-orange-500 mb-8">Signal Lost in Void</h2>
      
      <p className="text-slate-500 font-bold max-w-md mb-12 text-lg">
        The coordinate you are attempting to reach does not exist in the Nexus mesh network. It may have been purged or relocated.
      </p>
      
      <div className="flex flex-wrap items-center justify-center gap-6">
        <Link 
          to="/"
          className="flex items-center gap-3 px-8 py-4 bg-orange-500 text-white rounded-[2rem] font-black text-sm uppercase tracking-widest shadow-2xl shadow-orange-500/20 hover:scale-105 active:scale-95 transition-all"
        >
          <Home size={18} /> RETURN BASE
        </Link>
        <button 
          onClick={() => window.history.back()}
          className="flex items-center gap-3 px-8 py-4 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-[2rem] font-black text-sm uppercase tracking-widest hover:border-orange-500 transition-all"
        >
          <ArrowLeft size={18} /> GO BACK
        </button>
      </div>
    </div>
  );
}
