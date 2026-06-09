import { useApp } from '../context/AppContext';
import type { PageKey } from '../types';
import {
  LayoutDashboard, RotateCcw, Repeat, Truck, Wallet, Users, ShoppingBag,
  BarChart3, Settings, UserCircle, X, LogOut, Diamond
} from 'lucide-react';

const menuItems: { key: PageKey; label: string; icon: React.ReactNode }[] = [
  { key: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
  { key: 'returns', label: 'Return Requests', icon: <RotateCcw size={20} /> },
  { key: 'exchanges', label: 'Exchange Requests', icon: <Repeat size={20} /> },
  { key: 'pickups', label: 'Pickup Management', icon: <Truck size={20} /> },
  { key: 'refunds', label: 'Refund Management', icon: <Wallet size={20} /> },
  { key: 'customer-portal', label: 'Customer Portal', icon: <Users size={20} /> },
  { key: 'shopify', label: 'Shopify Connection', icon: <ShoppingBag size={20} /> },
  { key: 'analytics', label: 'Analytics & Reports', icon: <BarChart3 size={20} /> },
  { key: 'settings', label: 'Settings', icon: <Settings size={20} /> },
  { key: 'profile', label: 'Profile', icon: <UserCircle size={20} /> },
];

export default function Sidebar() {
  const { currentPage, setPage, sidebarOpen, setSidebarOpen, logout } = useApp();

  return (
    <>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside className={`
        fixed top-0 left-0 h-full w-[270px] sidebar-gradient z-50
        flex flex-col transition-transform duration-300 ease-out
        lg:translate-x-0
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        {/* Brand */}
        <div className="flex items-center justify-between px-6 py-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-navy-400 to-royal-500 flex items-center justify-center shadow-lg shadow-navy-500/30">
              <Diamond size={22} className="text-white" />
            </div>
            <div>
              <h1 className="text-white font-bold text-lg tracking-wide">ASHTOM</h1>
              <p className="text-white/40 text-[10px] tracking-[0.2em] uppercase">AMHUK Fashion</p>
            </div>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-white/60 hover:text-white">
            <X size={20} />
          </button>
        </div>

        {/* Menu */}
        <nav className="flex-1 overflow-y-auto py-4 px-3">
          <p className="text-white/30 text-[10px] font-semibold uppercase tracking-[0.15em] px-3 mb-3">Main Menu</p>
          {menuItems.slice(0, 5).map(item => (
            <button
              key={item.key}
              onClick={() => setPage(item.key)}
              className={`
                w-full flex items-center gap-3 px-4 py-3 rounded-xl mb-1 transition-all duration-200
                text-sm font-medium
                ${currentPage === item.key
                  ? 'bg-white/15 text-white shadow-lg shadow-navy-500/20'
                  : 'text-white/60 hover:text-white hover:bg-white/8'
                }
              `}
            >
              <span className={currentPage === item.key ? 'text-navy-300' : ''}>{item.icon}</span>
              {item.label}
              {currentPage === item.key && (
                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-navy-400 animate-pulse" />
              )}
            </button>
          ))}

          <p className="text-white/30 text-[10px] font-semibold uppercase tracking-[0.15em] px-3 mb-3 mt-6">Platform</p>
          {menuItems.slice(5, 8).map(item => (
            <button
              key={item.key}
              onClick={() => setPage(item.key)}
              className={`
                w-full flex items-center gap-3 px-4 py-3 rounded-xl mb-1 transition-all duration-200
                text-sm font-medium
                ${currentPage === item.key
                  ? 'bg-white/15 text-white shadow-lg shadow-navy-500/20'
                  : 'text-white/60 hover:text-white hover:bg-white/8'
                }
              `}
            >
              <span className={currentPage === item.key ? 'text-navy-300' : ''}>{item.icon}</span>
              {item.label}
              {currentPage === item.key && (
                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-navy-400 animate-pulse" />
              )}
            </button>
          ))}

          <p className="text-white/30 text-[10px] font-semibold uppercase tracking-[0.15em] px-3 mb-3 mt-6">Account</p>
          {menuItems.slice(8).map(item => (
            <button
              key={item.key}
              onClick={() => setPage(item.key)}
              className={`
                w-full flex items-center gap-3 px-4 py-3 rounded-xl mb-1 transition-all duration-200
                text-sm font-medium
                ${currentPage === item.key
                  ? 'bg-white/15 text-white shadow-lg shadow-navy-500/20'
                  : 'text-white/60 hover:text-white hover:bg-white/8'
                }
              `}
            >
              <span className={currentPage === item.key ? 'text-navy-300' : ''}>{item.icon}</span>
              {item.label}
              {currentPage === item.key && (
                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-navy-400 animate-pulse" />
              )}
            </button>
          ))}
        </nav>

        {/* Bottom */}
        <div className="p-4 border-t border-white/10">
          <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-navy-400 to-royal-600 flex items-center justify-center text-white font-bold text-sm">
              AK
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white text-sm font-medium truncate">Admin Kumar</p>
              <p className="text-white/40 text-xs truncate">admin@ashtom.in</p>
            </div>
            <button onClick={logout} className="text-white/40 hover:text-red-400 transition-colors" title="Logout">
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
