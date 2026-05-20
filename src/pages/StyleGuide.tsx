import {motion} from 'motion/react';
import {
  Palette,
  Type,
  Layout,
  Shapes,
  Component,
  Zap,
  Target,
  Box
} from 'lucide-react';
import {cn} from '../lib/utils';
import {useAppContext} from '../context/AppContext';

export default function StyleGuide() {
    const {accentColor} = useAppContext();

    const colors = [
        {name: 'Primary Accent', hex: accentColor, class: 'bg-accent'},
        {name: 'Success', hex: '#22c55e', class: 'bg-green-500'},
        {name: 'Warning', hex: '#f97316', class: 'bg-orange-500'},
        {name: 'Error', hex: '#ef4444', class: 'bg-red-500'},
        {name: 'Selection', hex: '#6366f1', class: 'bg-indigo-500'},
    ];

    return (
        <div className="space-y-16 pb-20">
            <header className="space-y-4">
                <div className="flex items-center gap-3">
                    <Palette className="text-accent" size={32} />
                    <h2 className="text-4xl font-black italic uppercase tracking-tighter">System <span className="text-accent">Style Guide</span></h2>
                </div>
                <p className="text-slate-500 font-bold text-lg">Project Nexus operational design standards and core tokens.</p>
            </header>

            {/* Colors */}
            <section className="space-y-8">
                <div className="flex items-center gap-3 border-b border-slate-200 dark:border-white/10 pb-4">
                    <Shapes className="text-slate-400" size={20} />
                    <h3 className="text-xl font-black uppercase tracking-widest italic">Color Spectrum</h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
                    {colors.map((c) => (
                        <div key={c.name} className="group cursor-pointer">
                            <div className={cn("h-32 rounded-[2rem] shadow-lg mb-4 transition-transform group-hover:rotate-3", c.class)} />
                            <p className="font-black text-xs uppercase tracking-widest text-slate-800 dark:text-white">{c.name}</p>
                            <p className="font-mono text-[10px] text-slate-400">{c.hex.toUpperCase()}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Typography */}
            <section className="space-y-8">
                <div className="flex items-center gap-3 border-b border-slate-200 dark:border-white/10 pb-4">
                    <Type className="text-slate-400" size={20} />
                    <h3 className="text-xl font-black uppercase tracking-widest italic">Typography Units</h3>
                </div>
                <div className="space-y-10 bg-white dark:bg-white/5 p-12 rounded-[3.5rem] border border-slate-200 dark:border-white/10">
                    <div>
                        <p className="text-[10px] font-black text-slate-400 mb-2 uppercase tracking-widest">Display Lg / Inter Black Italic</p>
                        <h4 className="text-6xl font-black italic tracking-tighter uppercase">Nexus Directive</h4>
                    </div>
                    <div>
                        <p className="text-[10px] font-black text-slate-400 mb-2 uppercase tracking-widest">Heading Md / Inter Black</p>
                        <h4 className="text-2xl font-black tracking-tight">STRATEGIC COMMAND OPERATIONS</h4>
                    </div>
                    <div>
                        <p className="text-[10px] font-black text-slate-400 mb-2 uppercase tracking-widest">Body Default / Inter Bold</p>
                        <p className="text-lg font-bold text-slate-600 dark:text-slate-400 max-w-2xl">
                            The primary mission of the Nexus system is to provide real-time strategic intelligence and operative management for global security protocols.
                        </p>
                    </div>
                </div>
            </section>

            {/* Components Gallery */}
            <section className="space-y-8">
                <div className="flex items-center gap-3 border-b border-slate-200 dark:border-white/10 pb-4">
                    <Component className="text-slate-400" size={20} />
                    <h3 className="text-xl font-black uppercase tracking-widest italic">Component Tokens</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Buttons */}
                    <div className="bg-slate-50 dark:bg-black/20 p-10 rounded-[3rem] border border-slate-200 dark:border-white/5 space-y-6">
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] text-center mb-6">Interaction States</p>
                        <div className="flex flex-wrap items-center justify-center gap-4">
                            <button className="px-8 py-4 bg-accent text-white font-black rounded-2xl shadow-lg hover:scale-105 active:scale-95 transition-all uppercase tracking-widest text-xs">Primary Call</button>
                            <button className="px-8 py-4 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 font-black rounded-2xl hover:border-accent transition-all uppercase tracking-widest text-xs">Ghost Entry</button>
                            <button className="p-4 bg-red-500/10 text-red-500 rounded-2xl border border-red-500/20"><Box size={20} /></button>
                        </div>
                    </div>
                    {/* Cards */}
                    <div className="bg-slate-50 dark:bg-black/20 p-10 rounded-[3rem] border border-slate-200 dark:border-white/5">
                        <div className="bg-white dark:bg-white/10 p-8 rounded-[2.5rem] shadow-xl border border-slate-200 dark:border-white/10 group cursor-pointer hover:border-accent transition-all">
                            <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center text-accent mb-6 group-hover:rotate-6 transition-transform">
                                <Zap size={24} />
                            </div>
                            <h5 className="font-black text-xl italic uppercase tracking-tighter mb-2">High-Tech Card</h5>
                            <p className="text-xs font-bold text-slate-500">Encapsulated architecture for strategic data visualization.</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
