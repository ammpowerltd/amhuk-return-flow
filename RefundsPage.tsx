import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { refundEntries } from '../data/mockData';
import { Wallet, CheckCircle, Clock, XCircle, Banknote, Smartphone, CreditCard, IndianRupee } from 'lucide-react';

const statusConfig: Record<string, { label: string; color: string; bg: string }> = {
  pending: { label: 'Pending', color: 'text-amber-700', bg: 'bg-amber-50' },
  processing: { label: 'Processing', color: 'text-blue-700', bg: 'bg-blue-50' },
  completed: { label: 'Completed', color: 'text-emerald-700', bg: 'bg-emerald-50' },
  failed: { label: 'Failed', color: 'text-red-700', bg: 'bg-red-50' },
};

const methodIcons: Record<string, React.ReactNode> = {
  'UPI': <Smartphone size={16} />,
  'Bank Transfer': <Banknote size={16} />,
  'Wallet': <Wallet size={16} />,
  'Original Payment': <CreditCard size={16} />,
};

export default function RefundsPage() {
  const { darkMode } = useApp();
  const [selectedRefund, setSelectedRefund] = useState<string | null>(null);

  const cardBg = darkMode ? 'bg-gray-800/80 border-gray-700/50' : 'bg-white border-gray-100';
  const textPrimary = darkMode ? 'text-white' : 'text-gray-900';
  const textSecondary = darkMode ? 'text-gray-400' : 'text-gray-500';

  const totalRefunded = refundEntries.filter(r => r.status === 'completed').reduce((s, r) => s + r.amount, 0);
  const totalPending = refundEntries.filter(r => r.status !== 'completed' && r.status !== 'failed').reduce((s, r) => s + r.amount, 0);

  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* KPI Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className={`rounded-2xl border p-5 ${cardBg}`}>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-600">
              <IndianRupee size={20} />
            </div>
          </div>
          <p className={`text-2xl font-bold ${textPrimary}`}>₹{totalRefunded.toLocaleString()}</p>
          <p className={`text-xs mt-1 ${textSecondary}`}>Total Refunded</p>
        </div>
        <div className={`rounded-2xl border p-5 ${cardBg}`}>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center text-amber-600">
              <Clock size={20} />
            </div>
          </div>
          <p className={`text-2xl font-bold ${textPrimary}`}>₹{totalPending.toLocaleString()}</p>
          <p className={`text-xs mt-1 ${textSecondary}`}>Pending Refunds</p>
        </div>
        <div className={`rounded-2xl border p-5 ${cardBg}`}>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600">
              <CheckCircle size={20} />
            </div>
          </div>
          <p className={`text-2xl font-bold ${textPrimary}`}>{refundEntries.filter(r => r.status === 'completed').length}</p>
          <p className={`text-xs mt-1 ${textSecondary}`}>Completed</p>
        </div>
        <div className={`rounded-2xl border p-5 ${cardBg}`}>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-red-100 flex items-center justify-center text-red-600">
              <XCircle size={20} />
            </div>
          </div>
          <p className={`text-2xl font-bold ${textPrimary}`}>{refundEntries.filter(r => r.status === 'failed').length}</p>
          <p className={`text-xs mt-1 ${textSecondary}`}>Failed</p>
        </div>
      </div>

      {/* Refund Table */}
      <div className={`rounded-2xl border overflow-hidden ${cardBg}`}>
        <div className={`px-6 py-4 border-b ${darkMode ? 'border-gray-700' : 'border-gray-100'}`}>
          <h3 className={`text-lg font-semibold ${textPrimary}`}>Refund Transactions</h3>
          <p className={`text-sm ${textSecondary}`}>All refund processing records</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className={darkMode ? 'bg-gray-700/50' : 'bg-gray-50'}>
                {['Refund ID', 'Order', 'Customer', 'Amount', 'Method', 'Details', 'Status', 'Initiated', 'Completed'].map(h => (
                  <th key={h} className={`px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider ${textSecondary}`}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {refundEntries.map(r => {
                const sc = statusConfig[r.status];
                return (
                  <tr
                    key={r.id}
                    onClick={() => setSelectedRefund(selectedRefund === r.id ? null : r.id)}
                    className={`border-t cursor-pointer transition-colors
                      ${darkMode ? 'border-gray-700/50 hover:bg-gray-700/30' : 'border-gray-50 hover:bg-gray-50/80'}
                      ${selectedRefund === r.id ? (darkMode ? 'bg-navy-950/30' : 'bg-navy-50/30') : ''}
                    `}
                  >
                    <td className={`px-5 py-4 text-sm font-mono font-semibold ${textPrimary}`}>{r.id}</td>
                    <td className={`px-5 py-4 text-sm font-mono ${textSecondary}`}>{r.orderId}</td>
                    <td className={`px-5 py-4 text-sm font-medium ${textPrimary}`}>{r.customerName}</td>
                    <td className={`px-5 py-4 text-sm font-bold ${textPrimary}`}>₹{r.amount.toLocaleString()}</td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-1.5">
                        <span className={textSecondary}>{methodIcons[r.method]}</span>
                        <span className={`text-sm ${textPrimary}`}>{r.method}</span>
                      </div>
                    </td>
                    <td className={`px-5 py-4 text-sm ${textSecondary}`}>{r.upiId || r.bankDetails || '—'}</td>
                    <td className="px-5 py-4">
                      <span className={`inline-flex px-2.5 py-1 rounded-lg text-xs font-semibold ${sc.bg} ${sc.color}`}>
                        {sc.label}
                      </span>
                    </td>
                    <td className={`px-5 py-4 text-sm ${textSecondary}`}>{r.initiatedDate}</td>
                    <td className={`px-5 py-4 text-sm ${textSecondary}`}>{r.completedDate || '—'}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Processing Timeline & Approval Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Timeline */}
        <div className={`rounded-2xl border p-6 ${cardBg}`}>
          <h3 className={`text-lg font-semibold mb-6 ${textPrimary}`}>Refund Processing Timeline</h3>
          {[
            { step: 'Return Request Approved', time: 'Day 1', status: 'done' },
            { step: 'Refund Initiated', time: 'Day 1-2', status: 'done' },
            { step: 'Payment Gateway Processing', time: 'Day 2-3', status: 'active' },
            { step: 'Bank Settlement', time: 'Day 3-5', status: 'pending' },
            { step: 'Refund Credited to Customer', time: 'Day 5-7', status: 'pending' },
          ].map((step, i) => (
            <div key={i} className="flex gap-4 mb-4 last:mb-0">
              <div className="flex flex-col items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold
                  ${step.status === 'done' ? 'bg-emerald-600 text-white' :
                    step.status === 'active' ? 'bg-navy-600 text-white animate-pulse' :
                    darkMode ? 'bg-gray-700 text-gray-500 border-2 border-gray-600' : 'bg-gray-100 text-gray-400 border-2 border-gray-200'
                  }`}>
                  {step.status === 'done' ? <CheckCircle size={14} /> : i + 1}
                </div>
                {i < 4 && (
                  <div className={`w-0.5 h-8 ${step.status === 'done' ? 'bg-emerald-600' : darkMode ? 'bg-gray-700' : 'bg-gray-200'}`} />
                )}
              </div>
              <div className="pb-4">
                <p className={`text-sm font-medium ${step.status !== 'pending' ? textPrimary : textSecondary}`}>{step.step}</p>
                <p className={`text-xs mt-0.5 ${textSecondary}`}>{step.time}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Auto Refund Logs */}
        <div className={`rounded-2xl border p-6 ${cardBg}`}>
          <h3 className={`text-lg font-semibold mb-4 ${textPrimary}`}>Auto Refund Logs</h3>
          <p className={`text-sm mb-6 ${textSecondary}`}>Automated refund processing activity</p>
          <div className="space-y-3">
            {[
              { action: 'Auto-refund initiated for ORD-10237', time: '2 hours ago', success: true },
              { action: 'Payment verification completed for REF-002', time: '3 hours ago', success: true },
              { action: 'Auto-refund failed for ORD-10238 — retry scheduled', time: '5 hours ago', success: false },
              { action: 'Batch refund processed (5 orders)', time: '6 hours ago', success: true },
              { action: 'UPI refund initiated for REF-004', time: '8 hours ago', success: true },
              { action: 'Bank transfer verification pending for REF-006', time: '10 hours ago', success: true },
            ].map((log, i) => (
              <div key={i} className={`flex items-start gap-3 p-3 rounded-xl ${darkMode ? 'bg-gray-700/30' : 'bg-gray-50'}`}>
                <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${log.success ? 'bg-emerald-500' : 'bg-red-500'}`} />
                <div className="flex-1 min-w-0">
                  <p className={`text-sm ${textPrimary}`}>{log.action}</p>
                  <p className={`text-xs mt-0.5 ${textSecondary}`}>{log.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Refund Approval Panel */}
      <div className={`rounded-2xl border p-6 ${cardBg}`}>
        <h3 className={`text-lg font-semibold mb-2 ${textPrimary}`}>Refund Approval Panel</h3>
        <p className={`text-sm mb-6 ${textSecondary}`}>Pending refunds requiring manual approval</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {refundEntries.filter(r => r.status === 'pending').map(r => (
            <div key={r.id} className={`rounded-xl border p-4 ${darkMode ? 'bg-gray-700/30 border-gray-600/50' : 'bg-gray-50 border-gray-200'}`}>
              <div className="flex items-center justify-between mb-3">
                <span className={`text-sm font-semibold font-mono ${textPrimary}`}>{r.id}</span>
                <span className={`text-lg font-bold ${textPrimary}`}>₹{r.amount.toLocaleString()}</span>
              </div>
              <p className={`text-sm ${textPrimary}`}>{r.customerName}</p>
              <p className={`text-xs ${textSecondary}`}>{r.orderId} • {r.method}</p>
              <div className="flex gap-2 mt-4">
                <button className="flex-1 py-2 rounded-lg bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 transition-colors flex items-center justify-center gap-1">
                  <CheckCircle size={12} /> Approve
                </button>
                <button className={`flex-1 py-2 rounded-lg border text-xs font-semibold transition-colors
                  ${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-600' : 'border-gray-200 text-gray-600 hover:bg-gray-100'}`}>
                  Reject
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
