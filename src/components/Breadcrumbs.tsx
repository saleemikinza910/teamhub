import {Link, useLocation} from 'react-router-dom';
import {ChevronRight, Home} from 'lucide-react';
import {motion} from 'motion/react';

export default function Breadcrumbs() {
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter((x) => x);

  if (location.pathname === '/') return null;

  return (
    <nav className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-widest text-slate-400 mb-6 overflow-x-auto whitespace-nowrap pb-2 scrollbar-hide">
      <Link to="/" className="hover:text-orange-500 transition-colors flex items-center gap-1.5 group">
        <Home size={12} className="group-hover:scale-110 transition-transform" />
        HOME
      </Link>
      
      {pathnames.map((value, index) => {
        const last = index === pathnames.length - 1;
        const to = `/${pathnames.slice(0, index + 1).join('/')}`;

        return (
          <motion.div 
            key={to} 
            initial={{opacity: 0, x: -10}}
            animate={{opacity: 1, x: 0}}
            className="flex items-center space-x-2"
          >
            <ChevronRight size={10} className="text-slate-300" />
            {last ? (
              <span className="text-orange-500 italic">{value.replace(/-/g, ' ')}</span>
            ) : (
              <Link to={to} className="hover:text-orange-500 transition-colors hover:underline">
                {value.replace(/-/g, ' ')}
              </Link>
            )}
          </motion.div>
        );
      })}
    </nav>
  );
}
