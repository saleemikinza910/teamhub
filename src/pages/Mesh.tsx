import {useMemo, useRef, useState, useEffect} from 'react';
import ForceGraph3D from 'react-force-graph-3d';
import ForceGraph2D from 'react-force-graph-2d';
import {motion} from 'motion/react';
import {Shield, Activity, Globe, Zap} from 'lucide-react';
import {useNavigate} from 'react-router-dom';
import {isWebGLAvailable} from '../lib/webgl';

export default function Mesh() {
  const navigate = useNavigate();
  const graphRef = useRef<any>(null);
  const [webglSupported, setWebglSupported] = useState(() => isWebGLAvailable());

  useEffect(() => {
    // Re-check on mount to be sure
    setWebglSupported(isWebGLAvailable());
  }, []);

  // Generate tactical node data
  const data = useMemo(() => {
    const nodes = [];
    const links = [];
    
    // Main Sectors
    for (let i = 0; i < 5; i++) {
        nodes.push({ id: `sector-${i}`, name: `Sector ${i+1}`, val: 20, type: 'sector' });
        if (i > 0) links.push({ source: `sector-${0}`, target: `sector-${i}` });
    }

    // Operative Nodes
    for (let i = 0; i < 40; i++) {
        const sectorId = Math.floor(Math.random() * 5);
        nodes.push({ id: `op-${i}`, name: `Agent ${i+100}`, val: 5, type: 'agent' });
        links.push({ source: `sector-${sectorId}`, target: `op-${i}` });
    }

    return { nodes, links };
  }, []);

  const commonProps = {
    ref: graphRef,
    graphData: data,
    backgroundColor: "#000000",
    nodeLabel: "name",
    nodeColor: (node: any) => node.type === 'sector' ? '#f97316' : '#3b82f6',
    linkColor: () => '#ffffff10',
    onNodeClick: (node: any) => {
        if (webglSupported) {
            // Focus on node in 3D
            const distance = 80;
            const distRatio = 1 + distance/Math.hypot(node.x, node.y, node.z);
            graphRef.current.cameraPosition(
                { x: node.x * distRatio, y: node.y * distRatio, z: node.z * distRatio },
                node,
                2000
            );
        } else {
            // Center on node in 2D
            graphRef.current.centerAt(node.x, node.y, 1000);
            graphRef.current.zoom(3, 1000);
        }
    }
  };

  return (
    <div className="relative h-[calc(100vh-160px)] w-full bg-black rounded-[3rem] overflow-hidden border border-white/5">
      {webglSupported ? (
        <ForceGraph3D
          {...commonProps}
          nodeRelSize={4}
        />
      ) : (
        <ForceGraph2D
          {...commonProps}
          nodeRelSize={6}
        />
      )}

      {/* Futuristic HUD Overlays */}
      <div className="absolute top-10 left-10 pointer-events-none space-y-4">
        <motion.div 
            initial={{opacity: 0, x: -20}}
            animate={{opacity: 1, x: 0}}
            className="p-6 bg-black/40 backdrop-blur-xl border border-white/10 rounded-3xl"
        >
            <h2 className="text-4xl font-black italic uppercase tracking-tighter text-white">Mesh <span className="text-orange-500 underline decoration-orange-500/30">Network</span></h2>
            <p className="text-[10px] font-black tracking-[0.3em] text-white/40 uppercase mt-2">Tactical Node Visualization v4.2</p>
        </motion.div>

        <div className="flex gap-4">
            <StatSmall label="Synchronized Nodes" value="45" icon={Shield} color="text-blue-500" />
            <StatSmall label="Signal Latency" value="14ms" icon={Zap} color="text-orange-500" />
        </div>
      </div>

      <div className="absolute bottom-10 right-10 flex flex-col items-end gap-4">
         <motion.div 
            initial={{opacity: 0, y: 20}}
            animate={{opacity: 1, y: 0}}
            className="bg-black/60 backdrop-blur-md p-6 rounded-[2rem] border border-white/10 max-w-xs"
         >
            <div className="flex items-center gap-3 mb-4">
                <Activity className="text-orange-500 animate-pulse" />
                <span className="text-[10px] font-black text-white uppercase tracking-widest">Real-time Feedback</span>
            </div>
            <p className="text-[11px] font-medium text-white/60 leading-relaxed italic">
                Clusters are generated based on active operative session affinity. Left-click to rotate, right-click to pan, scroll to zoom.
            </p>
         </motion.div>
         
         <button 
           onClick={() => navigate('/dashboard')}
           className="px-8 py-3 bg-white text-black rounded-full font-black text-xs uppercase tracking-widest hover:bg-orange-500 hover:text-white transition-all shadow-2xl"
         >
            Close Feed
         </button>
      </div>

      {/* Decorative Grid Lines */}
      <div className="absolute inset-0 pointer-events-none border border-white/5 opacity-20 bg-[radial-gradient(#ffffff11_1px,transparent_1px)] [background-size:40px_40px]" />
    </div>
  );
}

function StatSmall({label, value, icon: Icon, color}: {label: string, value: string, icon: any, color: string}) {
    return (
        <div className="px-5 py-3 bg-black/60 border border-white/10 rounded-2xl flex items-center gap-4">
            <Icon size={16} className={color} />
            <div>
                <p className="text-[8px] font-black text-white/30 uppercase tracking-widest">{label}</p>
                <p className="text-xs font-black text-white uppercase">{value}</p>
            </div>
        </div>
    )
}
