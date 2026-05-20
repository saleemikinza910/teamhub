import {useState, useRef} from 'react';
import {motion, AnimatePresence} from 'motion/react';
import {
  Plus, 
  MoreHorizontal, 
  Calendar, 
  CheckCircle2, 
  Clock, 
  MessageSquare,
  X,
  Columns,
  Activity,
  AlertTriangle
} from 'lucide-react';
import {cn} from '../lib/utils';
import * as THREE from 'three';
import {Canvas, useFrame} from '@react-three/fiber';

type Priority = 'low' | 'medium' | 'high';
type Status = 'todo' | 'in-progress' | 'review' | 'done';

interface Task {
  id: string;
  title: string;
  description: string;
  priority: Priority;
  assignee: string;
  comments: number;
}

const initialTasks: Record<Status, Task[]> = {
  'todo': [
    {id: '1', title: 'System Security Audit', description: 'Run full penetration testing on Sector 7 nodes.', priority: 'high', assignee: 'Leanne Graham', comments: 4},
    {id: '2', title: 'Update Protocol XT-90', description: 'Deploy latest encryption patches to all operatives.', priority: 'medium', assignee: 'Ervin Howell', comments: 12}
  ],
  'in-progress': [
    {id: '3', title: 'User Interface Refactor', description: 'Migrate legacy CSS to high-performance Tailwind utility system.', priority: 'medium', assignee: 'Clementine Bauch', comments: 8}
  ],
  'review': [
    {id: '4', title: 'Database Optimization', description: 'Index core transmission tables for 40% faster latency.', priority: 'low', assignee: 'Patricia Lebsack', comments: 3}
  ],
  'done': [
    {id: '5', title: 'Nexus Genesis Launch', description: 'Established the primary command center connection.', priority: 'high', assignee: 'Chelsey Dietrich', comments: 45}
  ]
};

const ACTIVE_ASSIGNEES = [
  'Leanne Graham',
  'Ervin Howell',
  'Clementine Bauch',
  'Patricia Lebsack',
  'Chelsey Dietrich'
];

export default function Projects() {
  const [tasks, setTasks] = useState(initialTasks);
  const [priorityFilter, setPriorityFilter] = useState<'all' | 'low' | 'medium' | 'high'>('all');
  const [sortOrder, setSortOrder] = useState<'none' | 'desc' | 'asc'>('none');
  const [viewMode, setViewMode] = useState<'board' | 'timeline'>('board');
  const [draggingTaskId, setDraggingTaskId] = useState<string | null>(null);
  const [activeDropCol, setActiveDropCol] = useState<Status | null>(null);

  // Task Creator Modal States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalStatus, setModalStatus] = useState<Status>('todo');
  const [newTitle, setNewTitle] = useState('');
  const [newDescription, setNewDescription] = useState('');
  const [newPriority, setNewPriority] = useState<Priority>('medium');
  const [newAssignee, setNewAssignee] = useState(ACTIVE_ASSIGNEES[0]);

  const PRIORITY_VALUES: Record<Priority, number> = {
    high: 3,
    medium: 2,
    low: 1,
  };

  const getFilteredAndSortedTasks = (status: Status) => {
    let list = tasks[status];

    if (priorityFilter !== 'all') {
      list = list.filter(t => t.priority === priorityFilter);
    }

    if (sortOrder !== 'none') {
      list = [...list].sort((a, b) => {
        const valA = PRIORITY_VALUES[a.priority];
        const valB = PRIORITY_VALUES[b.priority];
        return sortOrder === 'desc' ? valB - valA : valA - valB;
      });
    }

    return list;
  };

  const handleAddTaskSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const newTask: Task = {
      id: Math.random().toString(36).substr(2, 9),
      title: newTitle.trim(),
      description: newDescription.trim() || 'No description provided for this operational directive.',
      priority: newPriority,
      assignee: newAssignee,
      comments: 0
    };

    setTasks(prev => {
      const updated = {...prev};
      updated[modalStatus] = [...updated[modalStatus], newTask];
      return updated;
    });

    // Reset Form & Close
    setNewTitle('');
    setNewDescription('');
    setNewPriority('medium');
    setNewAssignee(ACTIVE_ASSIGNEES[0]);
    setIsModalOpen(false);
  };

  const openAddTaskModal = (status: Status) => {
    setModalStatus(status);
    setIsModalOpen(true);
  };

  const moveTask = (taskId: string, targetStatus: Status) => {
    let taskToMove: Task | null = null;
    let originalStatus: Status | null = null;

    Object.entries(tasks).forEach(([status, list]) => {
      const found = list.find(t => t.id === taskId);
      if (found) {
        taskToMove = found;
        originalStatus = status as Status;
      }
    });

    if (taskToMove && originalStatus && originalStatus !== targetStatus) {
      setTasks(prev => {
        const newTasks = {...prev};
        newTasks[originalStatus!] = prev[originalStatus!].filter(t => t.id !== taskId);
        newTasks[targetStatus] = [...prev[targetStatus], taskToMove!];
        return newTasks;
      });
    }
  };

  return (
    <div className="space-y-10 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
        <div className="space-y-2">
           <h2 className="text-4xl font-black tracking-tighter uppercase italic">Mission <span className="text-orange-500">Board</span></h2>
           <p className="text-slate-500 font-bold text-lg">Managing cross-sector operations and high-priority deployments.</p>
        </div>
        <div className="flex items-center gap-4">
           <button 
             onClick={() => setViewMode(viewMode === 'board' ? 'timeline' : 'board')}
             className={cn(
               "flex items-center gap-2 px-6 py-3 border rounded-[1.5rem] font-black transition-all shadow-sm",
               viewMode === 'timeline' 
                ? "bg-slate-900 border-orange-500/30 text-orange-500 shadow-orange-500/10" 
                : "border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 hover:bg-slate-50 dark:hover:bg-white/10 text-slate-700 dark:text-white"
             )}
           >
             {viewMode === 'timeline' ? <Columns size={18} /> : <Calendar size={18} />}
             {viewMode === 'timeline' ? 'KANBAN BOARD' : 'TIMELINE'}
           </button>
           <button 
             onClick={() => { setModalStatus('todo'); setIsModalOpen(true); }}
             className="flex items-center gap-2 px-6 py-3 bg-orange-500 text-white rounded-[1.5rem] font-black shadow-2xl shadow-orange-500/30 hover:scale-105 active:scale-95 transition-all"
           >
             <Plus size={18} /> NEW MISSION
           </button>
        </div>
      </div>

      {/* Tactical Filter & Sorting Panel */}
      <div className="flex flex-col lg:flex-row lg:items-center gap-6 justify-between border-y border-slate-200 dark:border-white/10 py-6">
        <div className="flex flex-wrap items-center gap-4">
          <span className="text-[10px] font-black text-slate-500 tracking-widest uppercase">Filter Priority:</span>
          <div className="flex flex-wrap items-center gap-2 p-1 bg-slate-100 dark:bg-white/5 rounded-2xl border border-slate-200 dark:border-white/5">
            {['all', 'low', 'medium', 'high'].map((p) => (
              <button
                key={p}
                onClick={() => setPriorityFilter(p as any)}
                className={cn(
                  "px-4 py-1.5 text-xs font-black uppercase tracking-wider rounded-xl transition-all",
                  priorityFilter === p
                    ? p === 'high'
                      ? "bg-red-500 text-white shadow-lg shadow-red-500/20"
                      : p === 'medium'
                        ? "bg-orange-500 text-white shadow-lg shadow-orange-500/20"
                        : p === 'low'
                          ? "bg-blue-500 text-white shadow-lg shadow-blue-500/20"
                          : "bg-slate-800 dark:bg-white text-white dark:text-black shadow-lg shadow-slate-800/20 dark:shadow-white/20"
                    : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white"
                )}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <span className="text-[10px] font-black text-slate-500 tracking-widest uppercase">Sort Order:</span>
          <div className="flex flex-wrap items-center gap-2 p-1 bg-slate-100 dark:bg-white/5 rounded-2xl border border-slate-200 dark:border-white/5">
            {[
              { id: 'none', label: 'Default' },
              { id: 'desc', label: 'Priority: High → Low' },
              { id: 'asc', label: 'Priority: Low → High' }
            ].map((opt) => (
              <button
                key={opt.id}
                onClick={() => setSortOrder(opt.id as any)}
                className={cn(
                  "px-4 py-1.5 text-xs font-black uppercase tracking-wider rounded-xl transition-all",
                  sortOrder === opt.id
                    ? "bg-orange-500 text-white shadow-lg shadow-orange-500/20"
                    : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white"
                )}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {viewMode === 'board' ? (
          <motion.div 
            key="board-view"
            initial={{opacity: 0, y: 15}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: -15}}
            className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 items-start"
          >
            {(Object.keys(tasks) as Status[]).map((status) => {
              const displayedTasks = getFilteredAndSortedTasks(status);
              const isOverThisCol = activeDropCol === status;
              return (
                <div 
                  key={status} 
                  onDragOver={(e) => {
                    e.preventDefault();
                    if (activeDropCol !== status) {
                      setActiveDropCol(status);
                    }
                  }}
                  onDragLeave={() => {
                    setActiveDropCol(null);
                  }}
                  onDrop={() => {
                    if (draggingTaskId) {
                      moveTask(draggingTaskId, status);
                    }
                    setDraggingTaskId(null);
                    setActiveDropCol(null);
                  }}
                  className={cn(
                    "bg-slate-100/50 dark:bg-white/5 rounded-[2.5rem] border p-4 min-h-[500px] transition-all duration-300 relative",
                    isOverThisCol 
                      ? "border-orange-500 bg-orange-500/5 shadow-[0_0_25px_rgba(249,115,22,0.15)] scale-[1.01]" 
                      : "border-slate-200 dark:border-white/5"
                  )}
                >
                  <div className="flex items-center justify-between px-3 py-4 mb-4">
                     <div className="flex items-center gap-3">
                        <div className={cn(
                          "w-2.5 h-2.5 rounded-full",
                          status === 'todo' && "bg-slate-400",
                          status === 'in-progress' && "bg-orange-500",
                          status === 'review' && "bg-blue-500",
                          status === 'done' && "bg-green-500"
                        )} />
                        <h3 className="font-black uppercase tracking-widest text-[11px] text-slate-500">{status.replace('-', ' ')}</h3>
                     </div>
                     <span className="text-[10px] font-black bg-slate-200 dark:bg-white/10 px-2.5 py-1 rounded-full">{displayedTasks.length}</span>
                  </div>

                  <div className="space-y-4">
                    <AnimatePresence>
                      {displayedTasks.map((task) => (
                        <TaskCard 
                          key={task.id} 
                          task={task} 
                          status={status} 
                          onMove={moveTask} 
                          isDragging={draggingTaskId === task.id}
                          onDragStart={(e) => {
                            e.dataTransfer.setData('text/plain', task.id);
                            e.dataTransfer.effectAllowed = 'move';
                            setDraggingTaskId(task.id);
                          }}
                          onDragEnd={() => {
                            setDraggingTaskId(null);
                            setActiveDropCol(null);
                          }}
                        />
                      ))}
                    </AnimatePresence>

                    {draggingTaskId && (
                      <div className={cn(
                        "border-2 border-dashed rounded-[1.5rem] py-10 flex flex-col items-center justify-center gap-2 transition-all duration-300",
                        isOverThisCol
                          ? "border-orange-500 bg-orange-500/10 text-orange-500 shadow-md scale-102"
                          : "border-slate-300 dark:border-white/10 text-slate-400"
                      )}>
                         <span className="text-[10px] font-black uppercase tracking-widest text-center">
                            {isOverThisCol ? "🚀 RELEASE TO DIRECT DEPLOY" : "DRAG AND DROP TARGET ZONE"}
                         </span>
                      </div>
                    )}
                    
                    <button 
                      onClick={() => openAddTaskModal(status)}
                      className="w-full py-4 rounded-[1.5rem] border-2 border-dashed border-slate-200 dark:border-white/5 text-slate-400 hover:text-orange-500 hover:border-orange-500/50 hover:bg-orange-500/5 transition-all flex items-center justify-center gap-2 text-xs font-black uppercase tracking-widest"
                    >
                       <Plus size={16} /> Add Task
                    </button>
                  </div>
                </div>
              );
            })}
          </motion.div>
        ) : (
          <motion.div
            key="timeline-view"
            initial={{opacity: 0, y: 15}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: -15}}
            className="bg-slate-100/30 dark:bg-white/5 border border-slate-200 dark:border-white/5 rounded-[2.5rem] p-8 space-y-8"
          >
             <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/5 pb-6">
                <div className="flex items-center gap-3">
                    <Activity className="text-orange-500 animate-pulse" size={24} />
                    <h3 className="font-black text-2xl uppercase tracking-tighter italic">Operational Timeline Chronogram</h3>
                </div>
                <div className="text-right">
                    <span className="text-[10px] font-black tracking-widest text-[#f97316] uppercase">SYS_TIME: SYNCED</span>
                </div>
             </div>

             <div className="space-y-6">
                {(['todo', 'in-progress', 'review', 'done'] as Status[]).map((status) => {
                    const statusTasks = getFilteredAndSortedTasks(status);
                    if (statusTasks.length === 0) return null;
                    return (
                        <div key={status} className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-center bg-white dark:bg-[#151515] p-6 rounded-[2rem] border border-slate-200 dark:border-white/5 shadow-xl">
                            <div className="flex items-center gap-3 lg:col-span-1">
                                <div className={cn(
                                  "w-3 h-3 rounded-full",
                                  status === 'todo' && "bg-slate-400",
                                  status === 'in-progress' && "bg-orange-500",
                                  status === 'review' && "bg-blue-500",
                                  status === 'done' && "bg-green-500"
                                )} />
                                <h4 className="font-black text-sm uppercase tracking-wider text-slate-700 dark:text-slate-300">{status}</h4>
                            </div>

                            <div className="lg:col-span-3 space-y-4">
                                {statusTasks.map((t) => (
                                    <div key={t.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/5 rounded-xl">
                                        <div className="space-y-1">
                                            <h5 className="font-black text-sm text-slate-900 dark:text-white uppercase tracking-tight">{t.title}</h5>
                                            <p className="text-xs text-slate-500 dark:text-slate-400">{t.description}</p>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <div className="h-2 w-24 bg-slate-200 dark:bg-white/10 rounded-full overflow-hidden">
                                                <div 
                                                    className={cn(
                                                        "h-full rounded-full",
                                                        status === 'todo' && "w-[25%] bg-slate-400",
                                                        status === 'in-progress' && "w-[55%] bg-orange-500",
                                                        status === 'review' && "w-[80%] bg-blue-500",
                                                        status === 'done' && "w-full bg-green-500"
                                                    )} 
                                                />
                                            </div>
                                            <span className="text-[10px] font-black text-orange-500 tracking-wider uppercase bg-orange-500/10 px-2 py-0.5 rounded border border-orange-500/20">{t.priority}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    );
                })}
             </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Pristine Interactive Task Creation Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            {/* Backdrop filter */}
            <motion.div 
              initial={{opacity: 0}}
              animate={{opacity: 1}}
              exit={{opacity: 0}}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-md" 
            />

            {/* Modal Body */}
            <motion.div 
              initial={{opacity: 0, scale: 0.95, y: 20}}
              animate={{opacity: 1, scale: 1, y: 0}}
              exit={{opacity: 0, scale: 0.95, y: 20}}
              className="relative w-full max-w-xl bg-white dark:bg-[#1a1a1a] border border-slate-200 dark:border-white/10 rounded-[2.5rem] shadow-2xl p-8 overflow-hidden z-10"
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/5 pb-6 mb-6">
                 <div className="flex items-center gap-3">
                    <AlertTriangle className="text-orange-500 animate-pulse" size={20} />
                    <h3 className="text-2xl font-black uppercase tracking-tighter italic">Add New Mission Task</h3>
                 </div>
                 <button 
                   type="button"
                   onClick={() => setIsModalOpen(false)}
                   className="p-2 bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl hover:text-red-500 hover:border-red-500/30 transition-all text-slate-400"
                 >
                    <X size={16} />
                 </button>
              </div>

              {/* Form content */}
              <form onSubmit={handleAddTaskSubmit} className="space-y-6">
                 <div className="space-y-2">
                    <label className="text-[10px] font-black tracking-widest text-slate-400 uppercase">Task Directive Title</label>
                    <input 
                      type="text" 
                      required
                      placeholder="e.g. Deploy Edge Router XT"
                      value={newTitle}
                      onChange={(e) => setNewTitle(e.target.value)}
                      className="w-full px-5 py-4 bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-[1.2rem] text-sm outline-none focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10 font-bold"
                    />
                 </div>

                 <div className="space-y-2">
                    <label className="text-[10px] font-black tracking-widest text-slate-400 uppercase">Operational Directive description</label>
                    <textarea 
                      rows={3}
                      placeholder="Input the technical specifics of this deployment..."
                      value={newDescription}
                      onChange={(e) => setNewDescription(e.target.value)}
                      className="w-full px-5 py-4 bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-[1.2rem] text-sm outline-none focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10 font-bold resize-none"
                    />
                 </div>

                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     <div className="space-y-2">
                        <label className="text-[10px] font-black tracking-widest text-slate-400 uppercase">Assigned Operative</label>
                        <select 
                          value={newAssignee}
                          onChange={(e) => setNewAssignee(e.target.value)}
                          className="w-full px-5 py-4 bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-[1.2rem] text-sm outline-none focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10 font-bold"
                        >
                          {ACTIVE_ASSIGNEES.map((person) => (
                             <option key={person} value={person}>{person}</option>
                          ))}
                        </select>
                     </div>

                     <div className="space-y-2">
                        <label className="text-[10px] font-black tracking-widest text-slate-400 uppercase">Grid Status Column</label>
                        <select 
                          value={modalStatus}
                          onChange={(e) => setModalStatus(e.target.value as Status)}
                          className="w-full px-5 py-4 bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-[1.2rem] text-sm outline-none focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10 font-bold"
                        >
                          <option value="todo">To Do</option>
                          <option value="in-progress">In Progress</option>
                          <option value="review">Under Review</option>
                          <option value="done">Completed Directive</option>
                        </select>
                     </div>
                 </div>

                 <div className="space-y-2">
                    <label className="text-[10px] font-black tracking-widest text-slate-400 uppercase">Threat Level Priority</label>
                    <div className="grid grid-cols-3 gap-3">
                      {(['low', 'medium', 'high'] as Priority[]).map((p) => (
                         <button
                           type="button"
                           key={p}
                           onClick={() => setNewPriority(p)}
                           className={cn(
                             "py-3 rounded-xl border font-black uppercase text-xs tracking-wider transition-all",
                             newPriority === p
                               ? p === 'high' 
                                 ? "bg-red-500 text-white border-red-500 shadow-lg shadow-red-500/20"
                                 : p === 'medium'
                                   ? "bg-orange-500 text-white border-orange-500 shadow-lg shadow-orange-500/20"
                                   : "bg-blue-500 text-white border-blue-500 shadow-lg shadow-blue-500/20"
                               : "bg-slate-50 dark:bg-white/5 text-slate-500 dark:text-slate-400 border-slate-200 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-white/10"
                           )}
                         >
                            {p}
                         </button>
                      ))}
                    </div>
                 </div>

                 {/* Actions */}
                 <div className="flex gap-4 border-t border-slate-200 dark:border-white/5 pt-6 mt-6">
                    <button
                      type="button"
                      onClick={() => setIsModalOpen(false)}
                      className="flex-1 py-4 border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 text-slate-500 hover:text-slate-800 dark:hover:text-white rounded-[1.5rem] font-black uppercase tracking-wider text-xs transition-all"
                    >
                       ABORT MISSION
                    </button>
                    <button
                      type="submit"
                      className="flex-1 py-4 bg-orange-500 text-white rounded-[1.5rem] font-black uppercase tracking-wider text-xs shadow-2xl shadow-orange-500/30 hover:scale-102 transition-all"
                    >
                       COMMIT DIRECTIVE
                    </button>
                 </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function PriorityVisual3D({ priority }: { priority: Priority }) {
  const meshRef = useRef<THREE.Mesh>(null!);
  const ringRef = useRef<THREE.Mesh>(null!);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.x = t * 0.4;
      meshRef.current.rotation.y = t * 0.6;
    }
    if (ringRef.current) {
      ringRef.current.rotation.x = -t * 0.2;
      ringRef.current.rotation.y = t * 0.3;
    }
  });

  if (priority === 'high') {
    return (
      <group>
        {/* Core Octahedron */}
        <mesh ref={meshRef}>
          <octahedronGeometry args={[1.2, 0]} />
          <meshStandardMaterial 
            color="#ef4444" 
            emissive="#ef4444" 
            emissiveIntensity={1.5} 
            wireframe={false} 
          />
        </mesh>
        {/* Orbital ring */}
        <mesh ref={ringRef}>
          <torusGeometry args={[1.8, 0.05, 8, 32]} />
          <meshStandardMaterial 
            color="#f97316" 
            emissive="#f97316" 
            emissiveIntensity={0.8} 
            wireframe 
          />
        </mesh>
      </group>
    );
  }

  if (priority === 'medium') {
    return (
      <group>
        {/* Core TorusKnot */}
        <mesh ref={meshRef}>
          <torusKnotGeometry args={[0.7, 0.2, 64, 8]} />
          <meshStandardMaterial 
            color="#f97316" 
            emissive="#f97316" 
            emissiveIntensity={1.2} 
            wireframe
          />
        </mesh>
      </group>
    );
  }

  // Low priority
  return (
    <group>
      {/* Core Sphere */}
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[1.0, 1]} />
        <meshStandardMaterial 
          color="#3b82f6" 
          emissive="#3b82f6" 
          emissiveIntensity={1.0} 
          wireframe 
        />
      </mesh>
    </group>
  );
}

function TaskCard({
  task, 
  status, 
  onMove,
  isDragging,
  onDragStart,
  onDragEnd
}: {
  task: Task;
  status: Status;
  onMove: (id: string, s: Status) => void;
  isDragging: boolean;
  onDragStart: (e: React.DragEvent) => void;
  onDragEnd: () => void;
}) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    // Relative coordinates
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    // Percentages for the shine gradient
    const xPct = (mouseX / width) * 100;
    const yPct = (mouseY / height) * 100;
    setMousePos({ x: xPct, y: yPct });

    // Multipliers for tilt angle (max 12 degrees)
    const rotateXPercent = -((mouseY - height / 2) / (height / 2)) * 12;
    const rotateYPercent = ((mouseX - width / 2) / (width / 2)) * 12;

    setTilt({ x: rotateXPercent, y: rotateYPercent });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ x: 0, y: 0 });
  };

  return (
    <motion.div
      layoutId={task.id}
      initial={{opacity: 0, scale: 0.9}}
      animate={{opacity: 1, scale: 1}}
      exit={{opacity: 0, scale: 0.9}}
      className={cn(
        "relative rounded-[2rem] select-none",
        isDragging && "opacity-40"
      )}
    >
      <div
        draggable="true"
        onDragStart={onDragStart}
        onDragEnd={onDragEnd}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{
          transformStyle: "preserve-3d",
          transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale3d(${isHovered ? 1.03 : 1}, ${isHovered ? 1.03 : 1}, 1)`,
          transition: isHovered 
            ? "transform 0.05s ease-out, box-shadow 0.2s ease" 
            : "transform 0.4s cubic-bezier(0.25, 1, 0.5, 1), box-shadow 0.2s ease",
          boxShadow: isHovered 
            ? "0 25px 50px -12px rgba(0, 0, 0, 0.35), 0 0 25px rgba(249, 115, 22, 0.12)" 
            : "0 10px 15px -3px rgba(0, 0, 0, 0.08), 0 4px 6px -2px rgba(0, 0, 0, 0.03)",
        }}
        className={cn(
          "bg-white dark:bg-[#1a1a1a] p-6 rounded-[2rem] border relative overflow-hidden group cursor-grab active:cursor-grabbing transition-colors duration-200",
          task.priority === 'high' ? 'border-red-500/10 dark:border-red-500/20' : 
          task.priority === 'medium' ? 'border-orange-500/10 dark:border-orange-500/20' : 
          'border-blue-500/10 dark:border-blue-500/20'
        )}
      >
        {/* Glowing highlight sheen */}
        {isHovered && (
          <div 
            className="absolute inset-0 pointer-events-none rounded-[2rem] z-10 opacity-40 transition-opacity duration-300"
            style={{
              background: `radial-gradient(circle at ${mousePos.x}% ${mousePos.y}%, rgba(249, 115, 22, 0.15) 0%, rgba(255,255,255,0) 65%)`
            }}
          />
        )}

        <div className="flex justify-between items-start mb-4 relative z-20" style={{ transform: "translateZ(20px)" }}>
          <span className={cn(
            "text-[8px] font-black uppercase tracking-widest px-2 py-0.5 rounded border",
            task.priority === 'high' && "bg-red-500/10 text-red-500 border-red-500/20",
            task.priority === 'medium' && "bg-orange-500/10 text-orange-500 border-orange-500/20",
            task.priority === 'low' && "bg-blue-500/10 text-blue-500 border-blue-500/20"
          )}>
             {task.priority} Priority
          </span>
          <button className="text-slate-300 hover:text-orange-500 transition-colors">
            <MoreHorizontal size={16} />
          </button>
        </div>

        {/* 3D Visualizer + Text Side-by-Side */}
        <div className="flex gap-4 items-center relative z-20 min-h-[80px]" style={{ transform: "translateZ(30px)" }}>
          <div className="flex-1 min-w-0">
            <h4 className="font-black text-base tracking-tight mb-2 group-hover:text-orange-500 transition-colors truncate">{task.title}</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-bold line-clamp-2 leading-relaxed">{task.description}</p>
          </div>
          <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-black/5 dark:bg-[#0f0f0f] border border-slate-200 dark:border-white/5 overflow-hidden relative shadow-inner">
            <Canvas camera={{ position: [0, 0, 4.3] }}>
              <ambientLight intensity={1.5} />
              <pointLight position={[10, 10, 10]} intensity={1.5} />
              <PriorityVisual3D priority={task.priority} />
            </Canvas>
          </div>
        </div>

        <div className="flex items-center justify-between pt-6 border-t border-slate-100 dark:border-white/5 mt-4 relative z-20" style={{ transform: "translateZ(20px)" }}>
           <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-white/10 flex items-center justify-center border border-white/10 overflow-hidden">
                 <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${task.assignee}`} alt="assignee" />
              </div>
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-tighter truncate max-w-[60px]">{task.assignee.split(' ')[0]}</span>
           </div>
           <div className="flex items-center gap-3 text-slate-400">
              <div className="flex items-center gap-1.5 font-black text-[10px]">
                 <MessageSquare size={14} /> {task.comments}
              </div>
              {status === 'done' ? (
                  <CheckCircle2 size={16} className="text-green-500" />
              ) : (
                  <Clock size={16} className="text-orange-500" />
              )}
           </div>
        </div>
        
        {/* Interaction overlay: fallback status shifter for mobile or touch interactions */}
        <div className="mt-4 flex gap-1 pt-4 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0 relative z-20" style={{ transform: "translateZ(25px)" }}>
            {(['todo', 'in-progress', 'review', 'done'] as Status[]).filter(s => s !== status).map(s => (
                <button 
                  key={s}
                  onClick={() => onMove(task.id, s)}
                  className="flex-1 text-[8px] font-black py-1 px-1 bg-slate-100 dark:bg-white/5 hover:bg-orange-500 hover:text-white rounded uppercase tracking-tighter transition-all cursor-pointer"
                >
                  {s.split('-')[0]}
                </button>
            ))}
        </div>
      </div>
    </motion.div>
  );
}
