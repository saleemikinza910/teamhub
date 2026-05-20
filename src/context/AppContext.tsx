import {createContext, useContext, ReactNode, useState, useEffect} from 'react';
import {useTheme} from '../hooks/useTheme';

export interface User {
  username: string;
  name: string;
  role: 'admin' | 'operative';
  avatar: string;
}

export interface Notification {
  id: string;
  title: string;
  desc: string;
  time: string;
  color: string;
  read: boolean;
}

interface AppContextType {
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  accentColor: string;
  setAccentColor: (color: string) => void;
  user: User | null;
  login: (username: string) => void;
  logout: () => void;
  notifications: Notification[];
  markAsRead: (id: string) => void;
  addNotification: (notif: Omit<Notification, 'id' | 'read' | 'time'>) => void;
  isListening: boolean;
  setIsListening: (val: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({children}: {children: ReactNode}) {
  const {theme, toggleTheme} = useTheme();
  const [accentColor, setAccentColor] = useState(localStorage.getItem('teamhub-accent') || '#f97316');
  const [isListening, setIsListening] = useState(false);
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('teamhub-user');
    return saved ? JSON.parse(saved) : null;
  });

  const [notifications, setNotifications] = useState<Notification[]>([
    {id: '1', title: 'System Security Audit', desc: 'Sector 7 firewall blocked a 404 attack.', time: 'Just now', color: 'bg-red-500', read: false},
    {id: '2', title: 'New Policy Update', desc: 'Nexus Dynamics has updated operational rules.', time: '12m ago', color: 'bg-blue-500', read: false},
    {id: '3', title: 'Sync Complete', desc: 'Global operative data is now synchronized.', time: '1h ago', color: 'bg-green-500', read: false}
  ]);

  useEffect(() => {
    localStorage.setItem('teamhub-accent', accentColor);
    document.documentElement.style.setProperty('--accent-color', accentColor);
    
    // Calculate RGB for transparency support
    const hex = accentColor.replace('#', '');
    const r = parseInt(hex.substring(0, 2), 16);
    const g = parseInt(hex.substring(2, 4), 16);
    const b = parseInt(hex.substring(4, 6), 16);
    document.documentElement.style.setProperty('--accent-rgb', `${r}, ${g}, ${b}`);
  }, [accentColor]);

  const login = (username: string) => {
    const newUser: User = {
      username,
      name: username === 'admin' ? 'Elite Commander' : username,
      role: username === 'admin' ? 'admin' : 'operative',
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${username}`
    };
    setUser(newUser);
    localStorage.setItem('teamhub-user', JSON.stringify(newUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('teamhub-user');
  };

  const markAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? {...n, read: true} : n));
  };

  const addNotification = (notif: Omit<Notification, 'id' | 'read' | 'time'>) => {
    const newNotif: Notification = {
      ...notif,
      id: Date.now().toString(),
      read: false,
      time: 'Just now'
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      const messages = [
        {title: 'Intrusion Detected', desc: 'Attempt blocked from IP 192.168.0.45', color: 'bg-red-500'},
        {title: 'Node Status', desc: 'Central Nexus node has expanded storage.', color: 'bg-blue-500'},
        {title: 'New Operative', desc: 'A new agent has joined the mesh network.', color: 'bg-green-500'},
        {title: 'Sync Warning', desc: 'Sector 4 reporting minor clock drift.', color: 'bg-orange-500'},
      ];
      
      // Randomly add a notification (15% chance every 45s)
      if (Math.random() < 0.15) {
        const randomMsg = messages[Math.floor(Math.random() * messages.length)];
        addNotification(randomMsg);
      }
    }, 45000);

    return () => clearInterval(interval);
  }, []);

  return (
    <AppContext.Provider value={{
      theme, 
      toggleTheme, 
      accentColor, 
      setAccentColor, 
      user, 
      login, 
      logout,
      notifications,
      markAsRead,
      addNotification,
      isListening,
      setIsListening
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppContext must be used within AppProvider');
  return context;
}
