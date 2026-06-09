import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import type { PageKey } from '../types';

interface AppState {
  currentPage: PageKey;
  sidebarOpen: boolean;
  darkMode: boolean;
  isLoggedIn: boolean;
  searchQuery: string;
  notificationsOpen: boolean;
}

interface AppContextType extends AppState {
  setPage: (page: PageKey) => void;
  toggleSidebar: () => void;
  toggleDarkMode: () => void;
  login: () => void;
  logout: () => void;
  setSearchQuery: (q: string) => void;
  setNotificationsOpen: (open: boolean) => void;
  setSidebarOpen: (open: boolean) => void;
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>({
    currentPage: 'dashboard',
    sidebarOpen: false,
    darkMode: false,
    isLoggedIn: false,
    searchQuery: '',
    notificationsOpen: false,
  });

  const setPage = useCallback((page: PageKey) => {
    setState(s => ({ ...s, currentPage: page, sidebarOpen: false }));
  }, []);

  const toggleSidebar = useCallback(() => {
    setState(s => ({ ...s, sidebarOpen: !s.sidebarOpen }));
  }, []);

  const setSidebarOpen = useCallback((open: boolean) => {
    setState(s => ({ ...s, sidebarOpen: open }));
  }, []);

  const toggleDarkMode = useCallback(() => {
    setState(s => ({ ...s, darkMode: !s.darkMode }));
  }, []);

  const login = useCallback(() => {
    setState(s => ({ ...s, isLoggedIn: true }));
  }, []);

  const logout = useCallback(() => {
    setState(s => ({ ...s, isLoggedIn: false, currentPage: 'dashboard' }));
  }, []);

  const setSearchQuery = useCallback((q: string) => {
    setState(s => ({ ...s, searchQuery: q }));
  }, []);

  const setNotificationsOpen = useCallback((open: boolean) => {
    setState(s => ({ ...s, notificationsOpen: open }));
  }, []);

  return (
    <AppContext.Provider value={{ ...state, setPage, toggleSidebar, toggleDarkMode, login, logout, setSearchQuery, setNotificationsOpen, setSidebarOpen }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be inside AppProvider');
  return ctx;
}
