import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { syncLogs } from '../data/mockData';
import { ShoppingBag, Link2, RefreshCw, CheckCircle, XCircle, AlertTriangle, Zap, Globe, Key, Webhook, Clock, Database } from 'lucide-react';

export default function ShopifyPage() {
  const { darkMode } = useApp();
  const [connected, setConnected] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [apiKey, setApiKey] = useState('shppa_***************8f4d');
  const [storeUrl, setStoreUrl] = useState('ashtom-fashion.myshopify.com');

  const cardBg = darkMode ? 'bg-gray-800/80 border-gray-700/50' : 'bg-white border-gray-100';
  const textPrimary = darkMode ? 'text-white' : 'text-gray-900';
  const textSecondary = darkMode ? 'text-gray-400' : 'text-gray-500';
  const inputBg = darkMode ? 'bg-gray-700/50 border-gray-600 text-gray-200' : 'bg-gray-50 border-gray-200 text-gray-900';

  const handleSync = () => {
    setSyncing(true);
    setTimeout(() => setSyncing(false), 2000);
  };

  const statusIcon: Record<string, React.ReactNode> = {
    success: <CheckCircle size={14} className="text-emerald-500" />,
    warning: <AlertTriangle size={14} className="text-amber-500" />,
    failed: <XCircle size={14} className="text-red-500" />,
  };

  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* Connection Status */}
      <div className={`rounded-2xl border p-6 ${cardBg}`}>
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${connected ? 'bg-emerald-100' : 'bg-red-100'}`}>
              <ShoppingBag size={28} className={connected ? 'text-emerald-600' : 'text-red-600'} />
            </div>
            <div>
              <h3 className={`text-lg font-semibold ${textPrimary}`}>Shopify Store</h3>
              <div className="flex items-center gap-2 mt-1">
                <div className={`w-2.5 h-2.5 rounded-full ${connected ? 'bg-emerald-500 animate-pulse' : 'bg-red-500'}`} />
                <span className={`text-sm ${connected ? 'text-emerald-600' : 'text-red-600'} font-medium`}>
                  {connected ? 'Connected & Active' : 'Disconnected'}
                </span>
              </div>
            </div>
          </div>
          <div className="flex gap-3">
            <button
              onClick={handleSync}
              disabled={syncing}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-navy-600 to-royal-600 text-white text-sm font-semibold hover:shadow-lg transition-all disabled:opacity-70"
            >
              <RefreshCw size={16} className={syncing ? 'animate-spin' : ''} />
              {syncing ? 'Syncing...' : 'Sync Now'}
            </button>
            <button
              onClick={() => setConnected(!connected)}
              className={`px-5 py-2.5 rounded-xl border text-sm font-medium transition-colors
                ${connected
                  ? 'border-red-200 text-red-600 hover:bg-red-50'
                  : 'border-emerald-200 text-emerald-600 hover:bg-emerald-50'
                }`}
            >
              {connected ? 'Disconnect' : 'Connect'}
            </button>
          </div>
        </div>
      </div>

      {/* Store Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Orders Synced', value: '1,247', icon: <Database size={18} />, color: 'bg-blue-100 text-blue-600' },
          { label: 'Products', value: '342', icon: <ShoppingBag size={18} />, color: 'bg-purple-100 text-purple-600' },
          { label: 'Webhooks Active', value: '8', icon: <Zap size={18} />, color: 'bg-amber-100 text-amber-600' },
          { label: 'Last Sync', value: '14 min', icon: <Clock size={18} />, color: 'bg-emerald-100 text-emerald-600' },
        ].map(stat => (
          <div key={stat.label} className={`rounded-2xl border p-5 ${cardBg}`}>
            <div className={`w-10 h-10 rounded-xl ${stat.color} flex items-center justify-center mb-3`}>
              {stat.icon}
            </div>
            <p className={`text-2xl font-bold ${textPrimary}`}>{stat.value}</p>
            <p className={`text-xs mt-1 ${textSecondary}`}>{stat.label}</p>
          </div>
        ))}
      </div>

      {/* API Connection Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className={`rounded-2xl border p-6 ${cardBg}`}>
          <div className="flex items-center gap-2 mb-6">
            <Key size={18} className={textPrimary} />
            <h3 className={`text-lg font-semibold ${textPrimary}`}>API Configuration</h3>
          </div>
          <div className="space-y-4">
            <div>
              <label className={`block text-sm font-medium mb-2 ${textPrimary}`}>Store URL</label>
              <div className="flex gap-2">
                <div className={`flex items-center gap-2 px-3 rounded-xl border ${inputBg}`}>
                  <Globe size={14} className={textSecondary} />
                </div>
                <input
                  type="text"
                  value={storeUrl}
                  onChange={e => setStoreUrl(e.target.value)}
                  className={`flex-1 px-4 py-3 rounded-xl border text-sm ${inputBg}`}
                />
              </div>
            </div>
            <div>
              <label className={`block text-sm font-medium mb-2 ${textPrimary}`}>API Access Token</label>
              <div className="flex gap-2">
                <input
                  type="password"
                  value={apiKey}
                  onChange={e => setApiKey(e.target.value)}
                  className={`flex-1 px-4 py-3 rounded-xl border text-sm font-mono ${inputBg}`}
                />
                <button className={`px-4 rounded-xl border text-sm font-medium ${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-200 text-gray-600'}`}>
                  Show
                </button>
              </div>
            </div>
            <div>
              <label className={`block text-sm font-medium mb-2 ${textPrimary}`}>API Secret Key</label>
              <input
                type="password"
                value="shpss_***************2a1b"
                readOnly
                className={`w-full px-4 py-3 rounded-xl border text-sm font-mono ${inputBg}`}
              />
            </div>
            <button className="w-full py-3 rounded-xl bg-gradient-to-r from-navy-600 to-royal-600 text-white text-sm font-semibold hover:shadow-lg transition-all flex items-center justify-center gap-2">
              <Link2 size={16} /> Test Connection
            </button>
          </div>
        </div>

        {/* Webhook Management */}
        <div className={`rounded-2xl border p-6 ${cardBg}`}>
          <div className="flex items-center gap-2 mb-6">
            <Webhook size={18} className={textPrimary} />
            <h3 className={`text-lg font-semibold ${textPrimary}`}>Webhook Management</h3>
          </div>
          <div className="space-y-3">
            {[
              { event: 'orders/create', url: '/api/webhooks/order-create', active: true },
              { event: 'orders/updated', url: '/api/webhooks/order-update', active: true },
              { event: 'orders/cancelled', url: '/api/webhooks/order-cancel', active: true },
              { event: 'refunds/create', url: '/api/webhooks/refund-create', active: true },
              { event: 'products/update', url: '/api/webhooks/product-update', active: true },
              { event: 'fulfillments/create', url: '/api/webhooks/fulfillment', active: false },
              { event: 'customers/update', url: '/api/webhooks/customer-update', active: true },
              { event: 'inventory/update', url: '/api/webhooks/inventory', active: true },
            ].map(wh => (
              <div key={wh.event} className={`flex items-center justify-between p-3 rounded-xl ${darkMode ? 'bg-gray-700/30' : 'bg-gray-50'}`}>
                <div className="flex-1 min-w-0">
                  <p className={`text-sm font-mono font-medium ${textPrimary}`}>{wh.event}</p>
                  <p className={`text-xs ${textSecondary} truncate`}>{wh.url}</p>
                </div>
                <div className={`w-10 h-6 rounded-full relative cursor-pointer transition-colors ${wh.active ? 'bg-emerald-500' : darkMode ? 'bg-gray-600' : 'bg-gray-300'}`}>
                  <div className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-all ${wh.active ? 'left-5' : 'left-1'}`} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Order Sync Status */}
      <div className={`rounded-2xl border p-6 ${cardBg}`}>
        <div className="flex items-center justify-between mb-6">
          <h3 className={`text-lg font-semibold ${textPrimary}`}>Sync Logs</h3>
          <button className="text-sm text-navy-600 font-medium hover:underline">View All</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className={darkMode ? 'bg-gray-700/50' : 'bg-gray-50'}>
                {['Event', 'Status', 'Records', 'Duration', 'Timestamp'].map(h => (
                  <th key={h} className={`px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider ${textSecondary}`}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {syncLogs.map(log => (
                <tr key={log.id} className={`border-t ${darkMode ? 'border-gray-700/50' : 'border-gray-50'}`}>
                  <td className={`px-4 py-3.5 text-sm font-medium ${textPrimary}`}>{log.event}</td>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-1.5">
                      {statusIcon[log.status]}
                      <span className={`text-sm capitalize ${
                        log.status === 'success' ? 'text-emerald-600' :
                        log.status === 'warning' ? 'text-amber-600' : 'text-red-600'
                      }`}>{log.status}</span>
                    </div>
                  </td>
                  <td className={`px-4 py-3.5 text-sm ${textPrimary}`}>{log.records.toLocaleString()}</td>
                  <td className={`px-4 py-3.5 text-sm ${textSecondary}`}>{log.duration}</td>
                  <td className={`px-4 py-3.5 text-sm ${textSecondary}`}>{log.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
