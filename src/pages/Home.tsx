import {motion} from 'motion/react';
import {ArrowRight, Play, Award, Globe, Zap} from 'lucide-react';
import {Link} from 'react-router-dom';
import HeroScene from '../components/HeroScene';

export default function Home() {
  return (
    <div className="relative w-full h-[calc(100vh-160px)] flex flex-col items-center justify-center overflow-hidden rounded-[3rem] bg-slate-950 shadow-2xl">
      {/* 3D Scene Layer */}
      <HeroScene />

      {/* Content Layer */}
      <div className="relative z-10 text-center px-4 max-w-4xl">
        <motion.div
          initial={{opacity: 0, scale: 0.8}}
          animate={{opacity: 1, scale: 1}}
          transition={{duration: 1, ease: [0.16, 1, 0.3, 1]}}
        >
          <span className="inline-block px-5 py-2 mb-8 text-[11px] font-black tracking-[0.2em] text-orange-500 uppercase bg-orange-500/10 border border-orange-500/20 rounded-2xl backdrop-blur-md">
            Revolutionizing Group Operations
          </span>
          <h1 className="text-6xl md:text-9xl font-black tracking-tighter text-white mb-8 leading-[0.85]">
            TEAM<span className="text-orange-500">HUB</span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-400 mb-12 max-w-2xl mx-auto font-bold leading-relaxed">
            The next-generation command center for distributed teams. 
            Integrated 3D analytics, real-time sync, and immersive UI.
          </p>
        </motion.div>

        <motion.div 
          className="flex flex-wrap items-center justify-center gap-6"
          initial={{opacity: 0, y: 20}}
          animate={{opacity: 1, y: 0}}
          transition={{delay: 0.5, duration: 0.8}}
        >
          <Link 
            to="/users" 
            className="group relative px-10 py-5 bg-orange-500 text-white rounded-[2rem] font-black flex items-center gap-3 overflow-hidden shadow-[0_20px_50px_rgba(249,115,22,0.3)] transition-all hover:scale-105 active:scale-95"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/30 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
            Launch Directory <ArrowRight size={22} className="group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link 
            to="/dashboard" 
            className="px-10 py-5 bg-white/5 hover:bg-white/10 text-white border border-white/10 rounded-[2rem] font-black flex items-center gap-3 backdrop-blur-xl transition-all hover:scale-105 active:scale-95"
          >
            <Play size={22} fill="currentColor" /> System Briefing
          </Link>
        </motion.div>

        <motion.div 
          className="grid grid-cols-3 gap-12 mt-24"
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          transition={{delay: 1, duration: 1}}
        >
          {[
            {icon: Globe, label: "Core Sync", value: "Realtime"},
            {icon: Zap, label: "Efficiency", value: "+340%"},
            {icon: Award, label: "Visuals", value: "Tier A"}
          ].map((stat, i) => (
            <div key={i} className="flex flex-col items-center gap-3 group">
              <div className="w-14 h-14 rounded-[2rem] bg-white/5 border border-white/10 flex items-center justify-center text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition-all duration-500 group-hover:rotate-[360deg]">
                <stat.icon size={28} />
              </div>
              <div className="flex flex-col items-center">
                <span className="text-[10px] uppercase font-black tracking-[0.2em] text-slate-500 mb-1">{stat.label}</span>
                <span className="text-2xl font-black text-white">{stat.value}</span>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Decorative Blur */}
      <div className="absolute -top-48 -left-48 w-[600px] h-[600px] bg-orange-600/30 blur-[160px] rounded-full pointer-events-none" />
      <div className="absolute -bottom-48 -right-48 w-[600px] h-[600px] bg-rose-600/20 blur-[160px] rounded-full pointer-events-none" />
    </div>
  );
}
