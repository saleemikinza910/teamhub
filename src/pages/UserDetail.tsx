import {useParams, useNavigate} from 'react-router-dom';
import {useState, useEffect} from 'react';
import {User} from '../hooks/useUsers';
import {motion, AnimatePresence} from 'motion/react';
import {
  ArrowLeft, 
  Mail, 
  Phone, 
  Globe, 
  MapPin, 
  Building, 
  CheckCircle2, 
  MessageSquare, 
  FileText, 
  Image as ImageIcon,
  ChevronRight,
  ExternalLink,
  Map as MapIcon,
  Activity,
  GripVertical,
  Download
} from 'lucide-react';
import ProfileScene from '../components/ProfileScene';
import {cn} from '../lib/utils';
import {DragDropContext, Droppable, Draggable} from '@hello-pangea/dnd';
import {jsPDF} from 'jspdf';
import autoTable from 'jspdf-autotable';

type Tab = 'posts' | 'todos' | 'albums';

interface Task {
    id: number;
    title: string;
    completed: boolean;
    status: 'backlog' | 'in-progress' | 'done';
}

export default function UserDetail() {
  const {id} = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<Tab>('posts');
  const [content, setContent] = useState<any[]>([]);
  const [kanbanTasks, setKanbanTasks] = useState<Task[]>([]);

  useEffect(() => {
    async function fetchData() {
      try {
        const userRes = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
        const userData = await userRes.json();
        const roles: ('admin' | 'operative' | 'analyst' | 'security specialist' | 'system analyst')[] = [
          'admin', 'operative', 'analyst', 'security specialist', 'system analyst'
        ];
        setUser({
          ...userData,
          role: roles[userData.id % roles.length]
        });

        const contentRes = await fetch(`https://jsonplaceholder.typicode.com/users/${id}/${activeTab}`);
        const contentData = await contentRes.json();
        setContent(contentData);

        if (activeTab === 'todos') {
            const tasks: Task[] = contentData.map((t: any) => ({
                ...t,
                status: t.completed ? 'done' : (t.id % 2 === 0 ? 'in-progress' : 'backlog')
            }));
            setKanbanTasks(tasks);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [id, activeTab]);

  const onDragEnd = (result: any) => {
    if (!result.destination) return;
    const {source, destination, draggableId} = result;
    const taskId = parseInt(draggableId);
    
    setKanbanTasks(prev => prev.map(task => {
        if (task.id === taskId) {
            return {
                ...task,
                status: destination.droppableId as any,
                completed: destination.droppableId === 'done'
            };
        }
        return task;
    }));
  };

  const generateReport = () => {
    const doc = new jsPDF();
    doc.setFontSize(22);
    doc.text('Operational Task Report', 14, 20);
    doc.setFontSize(12);
    doc.text(`Operative: ${user?.name}`, 14, 30);
    doc.text(`Sector: ${user?.company.name}`, 14, 37);
    doc.text(`Date: ${new Date().toLocaleDateString()}`, 14, 44);

    autoTable(doc, {
        startY: 55,
        head: [['ID', 'Operational Task', 'Status', 'Completion']],
        body: kanbanTasks.map(t => [
            t.id, 
            t.title, 
            t.status.toUpperCase(), 
            t.completed ? 'SUCCESS' : 'PENDING'
        ]),
        theme: 'striped',
        headStyles: {fillColor: [249, 115, 22]},
    });
    
    doc.save(`report_${user?.username}_${Date.now()}.pdf`);
  };

  if (loading || !user) return <div className="h-96 flex items-center justify-center font-black text-orange-500 animate-pulse text-2xl tracking-tighter">SYNCHRONIZING TEAM DATA...</div>;

  const tabs: {id: Tab; label: string; icon: any}[] = [
    {id: 'posts', label: 'Journal Logs', icon: MessageSquare},
    {id: 'todos', label: 'Kanban Board', icon: CheckCircle2},
    {id: 'albums', label: 'Archives', icon: ImageIcon},
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-20">
      {/* Back Button */}
      <div className="flex items-center justify-between">
        <button 
            onClick={() => navigate('/users')}
            className="flex items-center gap-2 text-slate-500 hover:text-orange-500 font-black tracking-tight transition-colors group"
        >
            <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" /> TERMINAL ENTRY DIRECTORY
        </button>
        {activeTab === 'todos' && (
            <button 
                onClick={generateReport}
                className="flex items-center gap-2 px-6 py-3 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl font-black text-xs uppercase tracking-widest hover:border-orange-500 hover:text-orange-500 transition-all shadow-sm"
            >
                <Download size={16} /> GENERATE SLIP
            </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: 3D Visualization & Basic Info */}
        <div className="lg:col-span-5 space-y-8">
          <motion.div 
            initial={{opacity: 0, x: -50}}
            animate={{opacity: 1, x: 0}}
            className="group perspective bg-slate-900 rounded-[3rem] overflow-hidden border border-white/5 relative shadow-2xl"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-orange-500/20 to-transparent pointer-events-none" />
            <div className="transition-transform duration-700 preserve-3d group-hover:rotate-y-12">
               <ProfileScene avatarUrl={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.username}`} name={user.name} />
            </div>
            <div className="p-10 relative z-10 -mt-12 bg-slate-900/80 backdrop-blur-xl rounded-t-[3rem] border-t border-white/5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-4xl font-black text-white tracking-tighter leading-none">{user.name}</h2>
                <div className="w-4 h-4 rounded-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)]" title="Online" />
              </div>
              <p className="text-orange-500 font-black uppercase tracking-[0.2em] text-[10px] mb-8 bg-orange-500/5 px-3 py-1 rounded-full border border-orange-500/20 inline-block">TEAMHUB {user.role}</p>
              
              <div className="grid grid-cols-1 gap-4">
                 <InfoItem icon={Mail} label="DIRECT TRANSMISSION" value={user.email} />
                 <InfoItem icon={Phone} label="ENCRYPTED COMM-LINK" value={user.phone} />
                 <InfoItem icon={Globe} label="PUBLIC PORTAL" value={user.website} />
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{opacity: 0, y: 20}}
            animate={{opacity: 1, y: 0}}
            transition={{delay: 0.2}}
            className="bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-[3rem] p-10 space-y-8 shadow-xl"
          >
            <div className="flex items-center gap-3">
               <div className="w-12 h-12 rounded-2xl bg-orange-500 text-white flex items-center justify-center">
                  <Building size={24} />
               </div>
               <h3 className="text-2xl font-black tracking-tight">Deployment Data</h3>
            </div>
            <div className="space-y-6">
               <div className="bg-slate-100 dark:bg-white/5 p-5 rounded-2xl border border-slate-200 dark:border-white/10">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 block">Assigned Sector</label>
                  <p className="font-black text-xl text-orange-500">{user.company.name.toUpperCase()}</p>
               </div>
               <div className="px-5">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Operational Brief</label>
                  <p className="text-slate-500 font-bold leading-relaxed italic text-lg">"{user.company.catchPhrase}"</p>
               </div>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Interactive Content */}
        <div className="lg:col-span-7 space-y-8">
          {/* Tabs */}
          <div className="flex items-center gap-3 p-3 bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-[2rem] shadow-inner">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "flex-1 flex items-center justify-center gap-3 py-4 rounded-[1.5rem] font-black transition-all text-sm uppercase tracking-wider",
                  activeTab === tab.id 
                    ? "bg-white dark:bg-slate-800 text-orange-500 shadow-2xl shadow-black/10 scale-105 border border-orange-500/10" 
                    : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
                )}
              >
                <tab.icon size={20} />
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Content Area */}
          <div className={cn(
              "bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-[3rem] shadow-xl overflow-hidden",
              activeTab === 'todos' ? "p-4" : "p-8"
          )}>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{opacity: 0, y: 30}}
                animate={{opacity: 1, y: 0}}
                exit={{opacity: 0, y: -30}}
                transition={{duration: 0.5, ease: [0.16, 1, 0.3, 1]}}
                className="space-y-4"
              >
                {activeTab === 'todos' ? (
                  <DragDropContext onDragEnd={onDragEnd}>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {(['backlog', 'in-progress', 'done'] as const).map(status => (
                        <Droppable key={status} droppableId={status}>
                          {(provided) => (
                            <div 
                              {...provided.droppableProps}
                              ref={provided.innerRef}
                              className="bg-slate-50 dark:bg-black/20 rounded-[2rem] p-4 border border-slate-200 dark:border-white/5 min-h-[500px] flex flex-col"
                            >
                              <div className="flex items-center justify-between mb-6 px-2">
                                <h5 className="font-black text-[10px] uppercase tracking-[0.2em] text-slate-400">{status.replace('-', ' ')}</h5>
                                <span className="text-[10px] font-black bg-slate-200 dark:bg-white/10 px-2 py-0.5 rounded-full">
                                  {kanbanTasks.filter(t => t.status === status).length}
                                </span>
                              </div>
                              <div className="space-y-4 flex-1">
                                {kanbanTasks.filter(t => t.status === status).map((task, index) => (
                                  <Draggable key={task.id} draggableId={task.id.toString()} index={index}>
                                    {(provided, snapshot) => (
                                      <div
                                        ref={provided.innerRef}
                                        {...provided.draggableProps}
                                        {...provided.dragHandleProps}
                                        style={{...provided.draggableProps.style}}
                                        className={cn(
                                          "p-5 rounded-2xl bg-white dark:bg-white/5 border shadow-sm transition-all group/task",
                                          snapshot.isDragging ? "rotate-3 shadow-2xl scale-105 border-orange-500 z-50" : "border-slate-100 dark:border-white/5 hover:border-orange-500/50"
                                        )}
                                      >
                                        <div className="flex items-start gap-3">
                                          <GripVertical size={14} className="text-slate-300 mt-1 opacity-0 group-hover/task:opacity-100 transition-opacity" />
                                          <p className="text-xs font-bold leading-tight capitalize">{task.title}</p>
                                        </div>
                                        <div className="mt-4 pt-4 border-t border-slate-50 dark:border-white/5 flex items-center justify-between">
                                          <span className="text-[8px] font-black uppercase text-slate-400">#OP-{task.id}</span>
                                          {task.completed && <CheckCircle2 size={12} className="text-green-500" />}
                                        </div>
                                      </div>
                                    )}
                                  </Draggable>
                                ))}
                                {provided.placeholder}
                              </div>
                            </div>
                          )}
                        </Droppable>
                      ))}
                    </div>
                  </DragDropContext>
                ) : (
                  content.map((item, i) => (
                    <motion.div
                      key={item.id}
                      initial={{opacity: 0, x: 20}}
                      animate={{opacity: 1, x: 0}}
                      transition={{delay: i * 0.05}}
                      className={cn(
                        "group p-8 rounded-[2rem] border transition-all cursor-default",
                        "bg-slate-50 dark:bg-white/5 border-slate-200 dark:border-white/10",
                        "hover:border-orange-500/50 hover:shadow-lg hover:shadow-orange-500/5"
                      )}
                    >
                      {activeTab === 'posts' && (
                        <>
                          <div className="flex items-start justify-between mb-4">
                            <h4 className="text-2xl font-black group-hover:text-orange-500 transition-colors capitalize leading-none tracking-tight">{item.title}</h4>
                            <span className="text-[10px] font-black text-slate-400 bg-slate-200 dark:bg-white/10 px-2 py-1 rounded">LOG #{item.id}</span>
                          </div>
                          <p className="text-slate-500 font-bold leading-relaxed mb-6 text-lg">{item.body}</p>
                          <div className="flex items-center gap-6 pt-6 border-t border-slate-200 dark:border-white/10">
                            <button className="flex items-center gap-2 text-xs font-black text-slate-400 hover:text-orange-500 transition-colors">
                              <MessageSquare size={16} /> 12 TRANSMISSIONS
                            </button>
                            <button className="flex items-center gap-2 text-xs font-black text-slate-400 hover:text-orange-500 transition-colors">
                              <ExternalLink size={16} /> OPEN PROTOCOL
                            </button>
                          </div>
                        </>
                      )}
                      {activeTab === 'albums' && (
                        <div className="flex items-center gap-6">
                          <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-rose-500 rounded-3xl flex items-center justify-center text-white shadow-lg shadow-orange-500/20 group-hover:scale-110 transition-transform">
                            <ImageIcon size={32} />
                          </div>
                          <div className="flex-1">
                            <h4 className="text-xl font-black capitalize tracking-tight group-hover:text-orange-500 transition-colors">{item.title}</h4>
                            <p className="text-xs text-slate-400 font-black mt-1 tracking-widest uppercase">Archive Node • 24 Encrypted Assets</p>
                          </div>
                          <div className="w-12 h-12 rounded-2xl bg-white dark:bg-white/10 border border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-400 group-hover:text-orange-500 group-hover:bg-orange-500/10 transition-all">
                            <ChevronRight size={24} className="group-hover:translate-x-1 transition-transform" />
                          </div>
                        </div>
                      )}
                    </motion.div>
                  ))
                )}
              </motion.div>
            </AnimatePresence>
            {content.length === 0 && (
                <div className="h-64 flex flex-col items-center justify-center text-slate-400">
                    <Activity size={48} className="mb-4 animate-pulse" />
                    <p className="font-black tracking-widest text-xs uppercase">No active streams detected</p>
                </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoItem({icon: Icon, label, value}: {icon: any, label: string, value: string}) {
  return (
    <div className="flex items-center gap-4 p-4 bg-white/5 border border-white/5 rounded-2xl group hover:bg-white/10 transition-colors">
      <div className="w-10 h-10 rounded-xl bg-orange-500/10 text-orange-500 flex items-center justify-center group-hover:scale-110 transition-transform">
        <Icon size={20} />
      </div>
      <div>
        <label className="text-[10px] font-black text-slate-500 uppercase tracking-tighter">{label}</label>
        <p className="text-sm font-bold text-slate-100">{value}</p>
      </div>
    </div>
  );
}
