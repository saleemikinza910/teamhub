import {useState, useEffect} from 'react';
import {motion} from 'motion/react';
import {
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell,
  AreaChart,
  Area,
  ScatterChart,
  Scatter,
  ZAxis
} from 'recharts';
import {
  Terminal as TerminalIcon,
  Cpu,
  Shield,
  Command,
  ChevronRight,
  TrendingUp, 
  Users as UsersIcon, 
  Activity, 
  Target, 
  Zap, 
  ArrowUpRight, 
  ArrowDownRight,
  RefreshCcw,
  Box,
  MessageSquare,
  Map as MapIcon,
  Globe,
  BrainCircuit,
  MoreVertical
} from 'lucide-react';
import {cn} from '../lib/utils';
import {Canvas, useFrame} from '@react-three/fiber';
import {useRef} from 'react';
import * as THREE from 'three';
import {Responsive, WidthProvider} from 'react-grid-layout/legacy';
import {MapContainer, TileLayer, Marker, Popup} from 'react-leaflet';
import L from 'leaflet';
import 'react-grid-layout/css/styles.css';
import 'react-resizable/css/styles.css';

import SystemCore from '../components/SystemCore';
import {PerspectiveCamera} from '@react-three/drei';
import {isWebGLAvailable} from '../lib/webgl';

const ResponsiveGridLayout = WidthProvider(Responsive);

// Fix Leaflet icons
const icon = L.icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

const data = [
  {name: 'Jan', users: 400, active: 240},
  {name: 'Feb', users: 300, active: 139},
  {name: 'Mar', users: 200, active: 980},
  {name: 'Apr', users: 278, active: 390},
  {name: 'May', users: 189, active: 480},
  {name: 'Jun', users: 239, active: 380},
  {name: 'Jul', users: 349, active: 430},
];

const categoryData = [
  {name: 'Engineering', value: 400, color: '#f97316'},
  {name: 'Operations', value: 300, color: '#ec4899'},
  {name: 'Research', value: 300, color: '#8b5cf6'},
  {name: 'Admin', value: 200, color: '#3b82f6'},
];

const operatives = [
  {name: 'London', lat: 51.505, lng: -0.09, count: 12},
  {name: 'New York', lat: 40.7128, lng: -74.006, count: 24},
  {name: 'Tokyo', lat: 35.6895, lng: 139.6917, count: 18},
  {name: 'Berlin', lat: 52.52, lng: 13.405, count: 7},
  {name: 'Sydney', lat: -33.8688, lng: 151.2093, count: 5},
];

function WebGLFallback() {
  return (
    <div className="flex flex-col items-center justify-center h-full">
      <motion.div
        animate={{ 
          rotate: 360,
          scale: [1, 1.1, 1] 
        }}
        transition={{ 
          duration: 4, 
          repeat: Infinity, 
          ease: "linear" 
        }}
        className="w-16 h-16 border-2 border-dashed border-accent rounded-xl mb-4"
      />
      <span className="text-[10px] font-black text-accent/50 uppercase tracking-[0.2em]">2D Mode Active</span>
    </div>
  );
}

const clusterData = [
    {x: 10, y: 30, z: 20, cluster: 'Cluster A'},
    {x: 15, y: 35, z: 25, cluster: 'Cluster A'},
    {x: 12, y: 32, z: 22, cluster: 'Cluster A'},
    {x: 40, y: 60, z: 50, cluster: 'Cluster B'},
    {x: 45, y: 65, z: 55, cluster: 'Cluster B'},
    {x: 42, y: 62, z: 52, cluster: 'Cluster B'},
    {x: 70, y: 20, z: 30, cluster: 'Cluster C'},
    {x: 75, y: 25, z: 35, cluster: 'Cluster C'},
    {x: 72, y: 22, z: 32, cluster: 'Cluster C'},
];

export default function Dashboard() {
  const [webglSupported, setWebglSupported] = useState(() => isWebGLAvailable());
  const [layouts, setLayouts] = useState(() => {
    const saved = localStorage.getItem('teamhub-dash-layout');
    return saved ? JSON.parse(saved) : {
      lg: [
        {i: 'stats', x: 0, y: 0, w: 12, h: 2, static: true},
        {i: 'growth', x: 0, y: 2, w: 8, h: 4},
        {i: 'map', x: 8, y: 2, w: 4, h: 4},
        {i: 'terminal', x: 0, y: 6, w: 6, h: 3},
        {i: 'integrity', x: 6, y: 6, w: 3, h: 3},
        {i: 'drain', x: 9, y: 6, w: 3, h: 3},
        {i: 'ai', x: 0, y: 9, w: 12, h: 3},
      ]
    };
  });

  useEffect(() => {
    // Re-verify WebGL support after hydration/mount
    setWebglSupported(isWebGLAvailable());
  }, []);

  const onLayoutChange = (currentLayout: any, allLayouts: any) => {
    setLayouts(allLayouts);
    localStorage.setItem('teamhub-dash-layout', JSON.stringify(allLayouts));
  };

  return (
    <div className="space-y-10 pb-20">
      {/* Welcome Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-4 border-b border-slate-200 dark:border-white/10">
        <div>
          <h2 className="text-4xl font-black tracking-tighter uppercase italic">Strategic <span className="text-accent">Overview</span></h2>
          <p className="text-slate-500 font-bold text-lg">Nexus Command Center • Level 5 Authorization Verified</p>
        </div>
        <div className="flex items-center gap-4">
          <button className="flex items-center gap-2 px-6 py-3 bg-accent text-white rounded-[1.5rem] font-black shadow-lg shadow-black/20 hover:scale-105 active:scale-95 transition-all">
            <Zap size={18} fill="currentColor" /> GENERATE INTEL
          </button>
        </div>
      </div>

      <ResponsiveGridLayout
        className="layout"
        layouts={layouts}
        breakpoints={{lg: 1200, md: 996, sm: 768, xs: 480, xxs: 0}}
        cols={{lg: 12, md: 10, sm: 6, xs: 4, xxs: 2}}
        rowHeight={100}
        draggableHandle=".drag-handle"
        onLayoutChange={onLayoutChange}
      >
        <div key="stats">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 h-full">
                <StatCard icon={UsersIcon} label="Operatives" value="1,284" trend="+12%" isPositive={true} />
                <StatCard icon={Activity} label="Nexus Sync" value="84.2 GB/s" trend="+5.4%" isPositive={true} />
                <StatCard icon={Target} label="Success Rate" value="99.9%" trend="-0.1%" isPositive={false} />
                <StatCard icon={TrendingUp} label="Expansion" value="2.4x" trend="+42%" isPositive={true} />
            </div>
        </div>

        <div key="growth">
            <ChartContainer title="Growth Velocity" subtitle="Active operative scaling Q2" className="h-full">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data}>
                    <defs>
                        <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="var(--accent-color)" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="var(--accent-color)" stopOpacity={0}/>
                        </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(0,0,0,0.05)" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 10, fontWeight: 900}} dy={15} />
                    <YAxis axisLine={false} tickLine={false} tick={{fontSize: 10, fontWeight: 900}} />
                    <Tooltip contentStyle={{borderRadius: '24px', border: 'none', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)', fontWeight: '900', padding: '16px'}} />
                    <Area type="monotone" dataKey="users" stroke="var(--accent-color)" strokeWidth={4} fillOpacity={1} fill="url(#colorUsers)" />
                    </AreaChart>
                </ResponsiveContainer>
            </ChartContainer>
        </div>

        <div key="map">
            <ChartContainer title="Global Deployment" subtitle="Clustered operative presence" className="h-full">
                <div className="h-full min-h-[300px] rounded-3xl overflow-hidden relative border border-slate-200 dark:border-white/10">
                    <MapContainer center={[20, 0]} zoom={2} scrollWheelZoom={false} className="h-full w-full">
                        <TileLayer url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" />
                        {operatives.map((op, i) => (
                            <Marker key={i} position={[op.lat, op.lng]} icon={icon}>
                                <Popup>
                                    <div className="p-1">
                                        <p className="font-black text-xs uppercase">{op.name}</p>
                                        <p className="text-[10px] font-bold text-slate-500">{op.count} Active Units</p>
                                    </div>
                                </Popup>
                            </Marker>
                        ))}
                    </MapContainer>
                </div>
            </ChartContainer>
        </div>

        <div key="terminal">
            <Terminal />
        </div>

        <div key="integrity">
            <ChartContainer title="System Integrity" subtitle={webglSupported ? "3D health visualizer" : "System health heartbeat"} className="h-full">
                <div className="h-full relative cursor-move">
                    {webglSupported ? (
                        <Canvas>
                            <PerspectiveCamera makeDefault position={[0, 0, 7]} />
                            <ambientLight intensity={0.5} />
                            <pointLight position={[10, 10, 10]} />
                            <SystemCore />
                        </Canvas>
                    ) : (
                        <WebGLFallback />
                    )}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none text-center">
                         <p className="text-[10px] font-black text-accent uppercase tracking-widest leading-none">Health</p>
                         <p className="text-3xl font-black italic">OPTIMAL</p>
                    </div>
                </div>
            </ChartContainer>
        </div>

        <div key="drain">
            <ChartContainer title="Unit Allocation" subtitle="Sectors distribution" className="h-full">
               <div className="flex h-full items-center justify-center relative">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie data={categoryData} cx="50%" cy="50%" innerRadius="60%" outerRadius="85%" paddingAngle={8} dataKey="value">
                                {categoryData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                            </Pie>
                            <Tooltip />
                        </PieChart>
                    </ResponsiveContainer>
                    <div className="absolute flex flex-col items-center">
                        <span className="text-[8px] font-black text-slate-400">UNITS</span>
                        <span className="text-2xl font-black">1.2K</span>
                    </div>
                </div>
            </ChartContainer>
        </div>

        <div key="ai">
            <ChartContainer title="AI Intelligence" subtitle="Feature 15: User Behavior Clustering" className="h-full">
                <div className="flex flex-col h-full">
                    <div className="flex-1 min-h-[200px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <ScatterChart margin={{top: 20, right: 20, bottom: 20, left: 20}}>
                                <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.1} />
                                <XAxis type="number" dataKey="x" hide />
                                <YAxis type="number" dataKey="y" hide />
                                <ZAxis type="number" dataKey="z" range={[50, 400]} />
                                <Tooltip cursor={{strokeDasharray: '3 3'}} content={({active, payload}) => {
                                    if (active && payload && payload.length) {
                                        return (
                                            <div className="bg-slate-900 text-white p-3 rounded-2xl border border-white/10 shadow-2xl font-black text-[10px] uppercase">
                                                {payload[0].payload.cluster}
                                            </div>
                                        );
                                    }
                                    return null;
                                }} />
                                <Scatter name="A" data={clusterData.filter(d => d.cluster === 'Cluster A')} fill="#f97316" />
                                <Scatter name="B" data={clusterData.filter(d => d.cluster === 'Cluster B')} fill="#3b82f6" />
                                <Scatter name="C" data={clusterData.filter(d => d.cluster === 'Cluster C')} fill="#10b981" />
                            </ScatterChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="pt-6 border-t border-slate-100 dark:border-white/5 mt-4">
                        <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-2">
                                <BrainCircuit size={18} className="text-accent" />
                                <span className="text-[10px] font-black uppercase tracking-widest leading-none">Nexus Predictor</span>
                            </div>
                            <span className="text-[10px] font-black text-green-500">READY</span>
                        </div>
                        <p className="text-[11px] font-bold text-slate-500 leading-relaxed">
                            Simulated grouping based on operative city/company metadata. Predictive model suggests <span className="text-accent underline underline-offset-4 decoration-accent/30 tracking-tight">high correlation</span> between Sector 7 and Tokyo nodes.
                        </p>
                    </div>
                </div>
            </ChartContainer>
        </div>
      </ResponsiveGridLayout>

    </div>
  );
}

function Terminal() {
    const [history, setHistory] = useState<string[]>(['[OK] System initialized', '[AUTH] Sector 7 cleared', 'Type "help" for commands.']);
    const [input, setInput] = useState('');
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }, [history]);

    const handleCommand = (e: React.FormEvent) => {
        e.preventDefault();
        const cmd = input.toLowerCase().trim();
        if (!cmd) return;

        let response = `[ERR] Command "${cmd}" unknown.`;
        if (cmd === 'help') response = '[INFO] Available: help, status, clear, pulse, ping';
        else if (cmd === 'status') response = '[OK] All systems operational. Latency 14ms.';
        else if (cmd === 'clear') { setHistory([]); setInput(''); return; }
        else if (cmd === 'pulse') response = '[CMD] Global pulse sent. Operatives responding.';
        else if (cmd === 'ping') response = 'PONG (Sector 7 Echo)';

        setHistory(prev => [...prev, `> ${input}`, response]);
        setInput('');
    };

    return (
        <ChartContainer title="Mission Terminal" subtitle="Manual override & kernel shell" className="h-full bg-slate-900 border-none shadow-2xl">
            <div className="flex flex-col h-full font-mono text-[11px] text-green-500 overflow-hidden pb-4">
                <div ref={scrollRef} className="flex-1 overflow-y-auto space-y-1 mb-4 scrollbar-hide">
                    {history.map((line, i) => (
                        <p key={i} className={cn(
                            line.startsWith('>') ? "text-white opacity-40" : 
                            line.includes('[ERR]') ? "text-red-500" : 
                            line.includes('[OK]') ? "text-green-500" : "text-green-400"
                        )}>
                            {line}
                        </p>
                    ))}
                    <p className="animate-pulse">_</p>
                </div>
                <form onSubmit={handleCommand} className="flex items-center gap-2 border-t border-white/10 pt-4">
                    <ChevronRight size={14} className="text-white/30" />
                    <input 
                        type="text" 
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        className="flex-1 bg-transparent border-none outline-none focus:ring-0 p-0 text-white font-mono"
                        placeholder="Nexus command..."
                        autoFocus
                    />
                </form>
            </div>
        </ChartContainer>
    );
}

function StatCard({icon: Icon, label, value, trend, isPositive}: {icon: any, label: string, value: string, trend: string, isPositive: boolean}) {
  return (
    <div className="bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 p-8 rounded-[2.5rem] transition-all hover:scale-[1.05] hover:shadow-2xl hover:shadow-black/10 group cursor-default shadow-lg">
      <div className="flex items-center justify-between mb-6">
        <div className="w-14 h-14 rounded-2xl bg-slate-100 dark:bg-white/5 flex items-center justify-center text-slate-500 group-hover:bg-accent group-hover:text-white transition-all shadow-inner group-hover:rotate-6">
          <Icon size={30} />
        </div>
        <div className={cn(
          "flex items-center gap-1 px-3 py-1.5 rounded-full text-[10px] font-black border",
          isPositive ? "bg-green-500/10 text-green-500 border-green-500/20" : "bg-red-500/10 text-red-500 border-red-500/20"
        )}>
          {isPositive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
          {trend}
        </div>
      </div>
      <div>
        <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2">{label}</p>
        <h4 className="text-3xl font-black tracking-tighter leading-none">{value}</h4>
      </div>
    </div>
  );
}

function ChartContainer({title, subtitle, children, className}: {title: string, subtitle: string, children: React.ReactNode, className?: string}) {
  return (
    <div className={cn("bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-[3rem] p-10 shadow-xl relative overflow-hidden group flex flex-col", className)}>
      <div className="mb-8 drag-handle cursor-move flex items-center justify-between">
         <div className="flex-1">
            <h3 className="text-xl font-black tracking-tight group-hover:text-accent transition-colors uppercase italic mb-1">{title}</h3>
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{subtitle}</p>
         </div>
         <MoreVertical size={16} className="text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>
      <div className="flex-1 relative">
        {children}
      </div>
      {/* Background decoration */}
      <div className="absolute top-0 right-0 p-10 opacity-[0.02] pointer-events-none group-hover:scale-110 transition-transform duration-1000">
         <Box size={200} />
      </div>
    </div>
  );
}
