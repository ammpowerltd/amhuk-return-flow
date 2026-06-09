import { useApp } from '../context/AppContext';
import { notifications } from '../data/mockData';
import {
  Menu, Search, Bell, Sun, Moon, Plus, ChevronDown
} from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

const pageTitles: Record<string, string> = {
  dashboard: 'Dashboard',
  returns: 'Return Requests',
  exchanges: 'Exchange Requests',
  pickups: 'Pickup Management',
  refunds: 'Refund Management',
  'customer-portal': 'Customer Portal',
  shopify: 'Shopify Connection',
  analytics: 'Analytics & Reports',
  settings: 'Settings',
  profile: 'Profile',
};

export default function TopNav() {
  const { currentPage, toggleSidebar, darkMode, toggleDarkMode, searchQuery, setSearchQuery } = useApp();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showQuickActions, setShowQuickActions] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);
  const quickRef = useRef<HTMLDivElement>(null);

  const unread = notifications.filter(n => !n.read).length;

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) setShowNotifications(false);
      if (quickRef.current && !quickRef.current.contains(e.target as Node)) setShowQuickActions(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <header className={`sticky top-0 z-30 h-16 flex items-center gap-4 px-4 md:px-8 border-b transition-colors duration-200
      ${darkMode ? 'bg-gray-900/95 border-gray-700/50' : 'bg-white/95 border-gray-200/80'}
      backdrop-blur-xl`}
    >
      <button onClick={toggleSidebar} className="lg:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
        <Menu size={20} className={darkMode ? 'text-white' : 'text-gray-700'} />
      </button>

      <div className="flex-1 flex items-center gap-4">
        <div>
          <h2 className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            {pageTitles[currentPage]}
          </h2>
          <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'} hidden sm:block`}>
            Welcome back, Admin Kumar
          </p>
        </div>
      </div>

      {/* Search Bar */}
      <div className={`hidden md:flex items-center gap-2 px-4 py-2 rounded-xl w-64 transition-colors
        ${darkMode ? 'bg-gray-800 text-gray-300' : 'bg-gray-100 text-gray-500'}
      `}>
        <Search size={16} />
        <input
          type="text"
          placeholder="Search orders, customers..."
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
          className={`bg-transparent text-sm flex-1 outline-none placeholder-current ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}
        />
      </div>

      {/* Quick Actions */}
      <div className="relative" ref={quickRef}>
        <button
          onClick={() => setShowQuickActions(!showQuickActions)}
          className="hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-xl bg-gradient-to-r from-navy-600 to-royal-600 text-white text-sm font-medium hover:shadow-lg hover:shadow-navy-500/30 transition-all"
        >
          <Plus size={16} /> Quick Action <ChevronDown size={14} />
        </button>
        {showQuickActions && (
          <div className={`absolute right-0 top-12 w-52 rounded-xl shadow-2xl border z-50 py-2 animate-fade-in-up
            ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
            {['New Return Request', 'New Exchange', 'Schedule Pickup', 'Process Refund'].map(action => (
              <button key={action} className={`w-full text-left px-4 py-2.5 text-sm transition-colors
                ${darkMode ? 'text-gray-300 hover:bg-gray-700' : 'text-gray-700 hover:bg-gray-50'}`}>
                {action}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Dark Mode Toggle */}
      <button
        onClick={toggleDarkMode}
        className={`p-2.5 rounded-xl transition-colors ${darkMode ? 'bg-gray-800 text-yellow-400 hover:bg-gray-700' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
      >
        {darkMode ? <Sun size={18} /> : <Moon size={18} />}
      </button>

      {/* Notifications */}
      <div className="relative" ref={notifRef}>
        <button
          onClick={() => setShowNotifications(!showNotifications)}
          className={`p-2.5 rounded-xl relative transition-colors ${darkMode ? 'bg-gray-800 text-gray-300 hover:bg-gray-700' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
        >
          <Bell size={18} />
          {unread > 0 && (
            <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center animate-pulse">
              {unread}
            </span>
          )}
        </button>
        {showNotifications && (
          <div className={`absolute right-0 top-12 w-80 sm:w-96 rounded-2xl shadow-2xl border z-50 animate-fade-in-up overflow-hidden
            ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
            <div className={`px-5 py-4 border-b ${darkMode ? 'border-gray-700' : 'border-gray-100'}`}>
              <h3 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Notifications</h3>
              <p className={`text-xs mt-0.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{unread} unread</p>
            </div>
            <div className="max-h-80 overflow-y-auto">
              {notifications.map(n => (
                <div key={n.id} className={`px-5 py-3.5 border-b last:border-b-0 transition-colors cursor-pointer
                  ${!n.read ? (darkMode ? 'bg-navy-950/30' : 'bg-navy-50/50') : ''}
                  ${darkMode ? 'border-gray-700/50 hover:bg-gray-700/50' : 'border-gray-50 hover:bg-gray-50'}
                `}>
                  <div className="flex items-start gap-3">
                    <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${
                      n.type === 'success' ? 'bg-emerald-500' :
                      n.type === 'error' ? 'bg-red-500' :
                      n.type === 'warning' ? 'bg-amber-500' : 'bg-blue-500'
                    }`} />
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>{n.title}</p>
                      <p className={`text-xs mt-0.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{n.message}</p>
                      <p className={`text-[10px] mt-1 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>{n.time}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Profile */}
      <div className="hidden sm:flex items-center gap-2.5 cursor-pointer">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-navy-500 to-royal-600 flex items-center justify-center text-white font-bold text-sm shadow-lg shadow-navy-500/20">
          AK
        </div>
      </div>
    </header>
  );
}
