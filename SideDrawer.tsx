import { useApp } from '../context/AppContext';
import { X, ExternalLink, Eye } from 'lucide-react';
import type { ReactNode } from 'react';

interface SideDrawerProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: ReactNode;
}

export default function SideDrawer({ open, onClose, title, subtitle, children }: SideDrawerProps) {
  const { darkMode } = useApp();

  // Don't render when closed
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[60]"
      role="dialog"
      aria-modal="true"
      style={{ pointerEvents: 'none' }}
    >
      {/* Backdrop — clickable to close */}
      <div
        className="absolute inset-0 bg-black/40"
        onClick={onClose}
        style={{ pointerEvents: 'auto' }}
      />

      {/* Drawer Panel */}
      <div
        className={`absolute top-0 right-0 h-full w-full sm:w-[420px] md:w-[440px] lg:w-[460px] xl:w-[480px]
          ${darkMode ? 'bg-gray-900 border-l border-gray-800' : 'bg-white border-l border-gray-100'}
          shadow-2xl flex flex-col animate-slide-in
        `}
        style={{ pointerEvents: 'auto' }}
      >
        {/* Header */}
        <div className={`flex items-start justify-between p-5 border-b ${darkMode ? 'border-gray-800' : 'border-gray-100'}`}>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h3 className={`text-base font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                {title}
              </h3>
              <ExternalLink size={12} className={darkMode ? 'text-gray-400' : 'text-gray-500'} />
            </div>
            {subtitle && (
              <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                {subtitle}
              </p>
            )}
          </div>
          <button
            onClick={onClose}
            className={`p-1.5 rounded-lg transition-colors ${darkMode ? 'hover:bg-gray-800 text-gray-400' : 'hover:bg-gray-100 text-gray-500'}`}
            aria-label="Close drawer"
          >
            <X size={18} />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {children}
        </div>

        {/* Footer CTA */}
        <div className={`p-4 border-t ${darkMode ? 'border-gray-800' : 'border-gray-100'}`}>
          <button className="w-full py-2.5 rounded-xl bg-gradient-to-r from-navy-600 to-royal-600 text-white font-semibold text-sm hover:shadow-lg transition-all flex items-center justify-center gap-2">
            <Eye size={14} />
            View Full Details
          </button>
        </div>
      </div>
    </div>
  );
}

// Section divider
export function DrawerSection({ title, children }: { title: string; children: ReactNode }) {
  const { darkMode } = useApp();
  return (
    <div className={`mb-5 pb-4 border-b ${darkMode ? 'border-gray-800' : 'border-gray-100'} last:border-b-0 last:pb-0 last:mb-0`}>
      <h4 className={`text-[11px] font-bold uppercase tracking-[0.12em] mb-3 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
        {title}
      </h4>
      {children}
    </div>
  );
}

// Key-Value row
export function DrawerRow({ label, value }: { label: string; value: ReactNode }) {
  const { darkMode } = useApp();
  return (
    <div className="flex items-center justify-between gap-4 py-1.5">
      <span className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>
        {label}
      </span>
      <span className={`text-xs font-semibold text-right ${darkMode ? 'text-white' : 'text-gray-900'}`}>
        {value}
      </span>
    </div>
  );
}

// Colored status badge
export function DrawerBadge({ label, variant }: { label: string; variant: 'success' | 'pending' | 'warning' | 'info' | 'neutral' }) {
  const styles: Record<string, string> = {
    success: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    pending: 'bg-amber-50 text-amber-700 border-amber-200',
    warning: 'bg-red-50 text-red-700 border-red-200',
    info: 'bg-blue-50 text-blue-700 border-blue-200',
    neutral: 'bg-gray-100 text-gray-700 border-gray-200',
  };
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-lg text-[11px] font-bold border ${styles[variant]}`}>
      {label}
    </span>
  );
}

// Clickable order link
export function DrawerOrderLink({ id }: { id: string }) {
  return (
    <a
      href="#"
      className="text-xs font-bold text-navy-600 hover:text-navy-700 inline-flex items-center gap-1 font-mono"
    >
      {id} <ExternalLink size={10} />
    </a>
  );
}

// Product with thumbnail
export function DrawerProduct({ name, sku }: { name: string; sku: string }) {
  const { darkMode } = useApp();
  return (
    <div className="flex items-center gap-2 justify-end">
      <div className="text-right min-w-0">
        <p className={`text-xs font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{name}</p>
        <p className={`text-[10px] font-mono ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>SKU: {sku}</p>
      </div>
      <div className={`w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center ${darkMode ? 'bg-gray-700' : 'bg-gray-100'}`}>
        <Eye size={12} className={darkMode ? 'text-gray-500' : 'text-gray-400'} />
      </div>
    </div>
  );
}
