import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { pickupEntries } from '../data/mockData';
import { Truck, MapPin, Package, Calendar, RefreshCw, CheckCircle, XCircle, AlertTriangle, Copy } from 'lucide-react';

const statusConfig: Record<string, { label: string; color: string; bg: string; icon: React.ReactNode }> = {
  scheduled: { label: 'Scheduled', color: 'text-blue-700', bg: 'bg-blue-50', icon: <Calendar size={14} /> },
  in_transit: { label: 'In Transit', color: 'text-purple-700', bg: 'bg-purple-50', icon: <Truck size={14} /> },
  picked_up: { label: 'Picked Up', color: 'text-emerald-700', bg: 'bg-emerald-50', icon: <CheckCircle size={14} /> },
  failed: { label: 'Failed', color: 'text-red-700', bg: 'bg-red-50', icon: <XCircle size={14} /> },
  reattempt: { label: 'Reattempt', color: 'text-amber-700', bg: 'bg-amber-50', icon: <RefreshCw size={14} /> },
};

const couriers = ['Delhivery', 'BlueDart', 'DTDC', 'Ecom Express', 'Xpressbees'];

export default function PickupsPage() {
  const { darkMode } = useApp();
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [selectedCourier, setSelectedCourier] = useState('');
  const [pickupDate, setPickupDate] = useState('');

  const cardBg = darkMode ? 'bg-gray-800/80 border-gray-700/50' : 'bg-white border-gray-100';
  const textPrimary = darkMode ? 'text-white' : 'text-gray-900';
  const textSecondary = darkMode ? 'text-gray-400' : 'text-gray-500';
  const inputBg = darkMode ? 'bg-gray-700/50 border-gray-600 text-gray-200' : 'bg-gray-50 border-gray-200 text-gray-900';

  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* Action Bar */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div>
          <h3 className={`text-lg font-semibold ${textPrimary}`}>Pickup Schedule</h3>
          <p className={`text-sm ${textSecondary}`}>Manage and track all pickup operations</p>
        </div>
        <button
          onClick={() => setShowScheduleModal(true)}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-navy-600 to-royal-600 text-white text-sm font-semibold hover:shadow-lg transition-all"
        >
          <Calendar size={16} /> Schedule Pickup
        </button>
      </div>

      {/* Status Summary */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {Object.entries(statusConfig).map(([key, cfg]) => {
          const count = pickupEntries.filter(p => p.status === key).length;
          return (
            <div key={key} className={`rounded-2xl border p-4 ${cardBg}`}>
              <div className={`w-10 h-10 rounded-xl ${cfg.bg} flex items-center justify-center mb-3`}>
                <span className={cfg.color}>{cfg.icon}</span>
              </div>
              <p className={`text-2xl font-bold ${textPrimary}`}>{count}</p>
              <p className={`text-xs mt-0.5 ${textSecondary}`}>{cfg.label}</p>
            </div>
          );
        })}
      </div>

      {/* Pickup Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {pickupEntries.map(p => {
          const sc = statusConfig[p.status];
          return (
            <div key={p.id} className={`rounded-2xl border p-5 transition-all hover:shadow-lg ${cardBg}`}>
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 rounded-xl ${sc.bg} flex items-center justify-center`}>
                    <span className={sc.color}>{sc.icon}</span>
                  </div>
                  <div>
                    <h4 className={`text-sm font-semibold ${textPrimary}`}>{p.customerName}</h4>
                    <p className={`text-xs ${textSecondary}`}>{p.orderId} • {p.id}</p>
                  </div>
                </div>
                <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold ${sc.bg} ${sc.color}`}>
                  {sc.icon} {sc.label}
                </span>
              </div>

              <div className={`space-y-3 pt-4 border-t ${darkMode ? 'border-gray-700' : 'border-gray-100'}`}>
                <div className="flex items-start gap-2">
                  <MapPin size={14} className={`${textSecondary} mt-0.5 flex-shrink-0`} />
                  <p className={`text-sm ${textPrimary}`}>{p.address}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Truck size={14} className={textSecondary} />
                  <p className={`text-sm ${textPrimary}`}>{p.courier}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Package size={14} className={textSecondary} />
                  <div className="flex items-center gap-2">
                    <p className={`text-sm font-mono ${textPrimary}`}>{p.awb}</p>
                    <button className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition-colors">
                      <Copy size={12} className={textSecondary} />
                    </button>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar size={14} className={textSecondary} />
                  <p className={`text-sm ${textPrimary}`}>{p.scheduledDate}</p>
                </div>
              </div>

              <div className={`flex items-center justify-between mt-4 pt-4 border-t ${darkMode ? 'border-gray-700' : 'border-gray-100'}`}>
                <div className="flex items-center gap-1.5">
                  <AlertTriangle size={12} className={p.attempts > 1 ? 'text-amber-500' : textSecondary} />
                  <span className={`text-xs ${textSecondary}`}>Attempts: {p.attempts}</span>
                </div>
                <div className="flex gap-2">
                  {p.status === 'failed' && (
                    <button className="px-3 py-1.5 rounded-lg bg-amber-600 text-white text-xs font-semibold hover:bg-amber-700 transition-colors">
                      Reattempt
                    </button>
                  )}
                  <button className={`px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors
                    ${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-200 text-gray-600 hover:bg-gray-50'}`}>
                    Track
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* AWB Tracking Section */}
      <div className={`rounded-2xl border p-6 ${cardBg}`}>
        <h3 className={`text-lg font-semibold mb-4 ${textPrimary}`}>AWB Tracking</h3>
        <div className="flex gap-3 mb-6">
          <input
            type="text"
            placeholder="Enter AWB number..."
            className={`flex-1 px-4 py-3 rounded-xl border text-sm ${inputBg}`}
          />
          <button className="px-6 py-3 rounded-xl bg-gradient-to-r from-navy-600 to-royal-600 text-white text-sm font-semibold hover:shadow-lg transition-all whitespace-nowrap">
            Track Shipment
          </button>
        </div>

        {/* Tracking Timeline Sample */}
        <div className={`p-4 rounded-xl ${darkMode ? 'bg-gray-700/50' : 'bg-gray-50'}`}>
          <p className={`text-sm font-medium mb-4 ${textPrimary}`}>Sample: DLV-78901234</p>
          {[
            { status: 'Pickup Scheduled', time: 'Jan 16, 2026 10:00 AM', done: true },
            { status: 'Courier Assigned', time: 'Jan 16, 2026 10:15 AM', done: true },
            { status: 'Out for Pickup', time: 'Jan 16, 2026 02:00 PM', done: true },
            { status: 'Package Collected', time: 'Pending', done: false },
            { status: 'In Transit to Warehouse', time: 'Pending', done: false },
            { status: 'Received at Warehouse', time: 'Pending', done: false },
          ].map((step, i) => (
            <div key={i} className="flex gap-3 mb-3 last:mb-0">
              <div className="flex flex-col items-center">
                <div className={`w-4 h-4 rounded-full border-2 ${step.done ? 'bg-navy-600 border-navy-600' : darkMode ? 'bg-gray-600 border-gray-500' : 'bg-white border-gray-300'}`} />
                {i < 5 && <div className={`w-0.5 h-6 ${step.done ? 'bg-navy-600' : darkMode ? 'bg-gray-600' : 'bg-gray-200'}`} />}
              </div>
              <div className="-mt-0.5">
                <p className={`text-sm font-medium ${step.done ? textPrimary : textSecondary}`}>{step.status}</p>
                <p className={`text-xs ${textSecondary}`}>{step.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Schedule Modal */}
      {showScheduleModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setShowScheduleModal(false)}>
          <div className={`w-full max-w-lg rounded-2xl p-6 animate-fade-in-up ${darkMode ? 'bg-gray-800' : 'bg-white'}`} onClick={e => e.stopPropagation()}>
            <h3 className={`text-lg font-semibold mb-6 ${textPrimary}`}>Schedule New Pickup</h3>
            <div className="space-y-4">
              <div>
                <label className={`block text-sm font-medium mb-2 ${textPrimary}`}>Order ID</label>
                <input type="text" placeholder="Enter Order ID" className={`w-full px-4 py-3 rounded-xl border text-sm ${inputBg}`} />
              </div>
              <div>
                <label className={`block text-sm font-medium mb-2 ${textPrimary}`}>Courier Partner</label>
                <select value={selectedCourier} onChange={e => setSelectedCourier(e.target.value)} className={`w-full px-4 py-3 rounded-xl border text-sm ${inputBg}`}>
                  <option value="">Select Courier</option>
                  {couriers.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className={`block text-sm font-medium mb-2 ${textPrimary}`}>Pickup Date</label>
                <input type="date" value={pickupDate} onChange={e => setPickupDate(e.target.value)} className={`w-full px-4 py-3 rounded-xl border text-sm ${inputBg}`} />
              </div>
              <div>
                <label className={`block text-sm font-medium mb-2 ${textPrimary}`}>Pickup Address</label>
                <textarea placeholder="Enter pickup address..." className={`w-full px-4 py-3 rounded-xl border text-sm resize-none h-20 ${inputBg}`} />
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={() => setShowScheduleModal(false)} className={`flex-1 py-2.5 rounded-xl border text-sm font-medium ${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-200 text-gray-600'}`}>
                Cancel
              </button>
              <button onClick={() => setShowScheduleModal(false)} className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-navy-600 to-royal-600 text-white text-sm font-semibold">
                Schedule Pickup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
