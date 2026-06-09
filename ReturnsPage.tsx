import { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { returnRequests } from '../data/mockData';
import { Search, Filter, Download, ChevronDown, Eye, MoreHorizontal, Calendar, ShoppingBag, Package, Tag } from 'lucide-react';
import SideDrawer, { DrawerSection, DrawerRow, DrawerBadge, DrawerOrderLink, DrawerProduct } from '../components/SideDrawer';
import type { ReturnRequest } from '../types';

// Inline drawer content component
function ReturnDrawerContent({ data }: { data: ReturnRequest }) {
  const sc = statusConfig[data.status];
  return (
    <>
      <DrawerSection title="Return Overview">
        <DrawerRow label="Order ID" value={<DrawerOrderLink id={data.orderId} />} />
        <DrawerRow label="Customer Name" value={data.customerName} />
        <DrawerRow label="Mobile Number" value={data.mobile} />
        <DrawerRow label="Product" value={<DrawerProduct name={data.product} sku={data.sku} />} />
        <DrawerRow label="Payment Status" value={
          <DrawerBadge
            label={data.paymentStatus}
            variant={data.paymentStatus === 'Paid' ? 'success' : data.paymentStatus === 'Refunded' ? 'info' : 'pending'}
          />
        } />
        <DrawerRow label="Payment Method" value={data.paymentMethod} />
        <DrawerRow label="Order Amount" value={<span className="text-base font-bold">₹{data.amount.toLocaleString()}</span>} />
        <DrawerRow label="Order Date" value={`${formatDate(data.date)}, ${data.time}`} />
      </DrawerSection>

      <DrawerSection title="Return Summary">
        <DrawerRow label="Reason" value={data.reason} />
        <DrawerRow label="Pickup Status" value={<DrawerBadge label={sc.label} variant={sc.variant} />} />
        <DrawerRow label="Refund Status" value={
          <DrawerBadge
            label={data.status === 'refund_completed' ? 'Completed' : data.status === 'rejected' ? 'N/A' : 'Pending'}
            variant={data.status === 'refund_completed' ? 'success' : data.status === 'rejected' ? 'warning' : 'pending'}
          />
        } />
        <DrawerRow label="Refund Amount" value={<span className="text-base font-bold text-emerald-600">₹{data.refundAmount.toLocaleString()}</span>} />
        <DrawerRow label="Return Date & Time" value={`${formatDate(data.date)}, ${data.time}`} />
      </DrawerSection>
    </>
  );
}

const statusConfig: Record<string, { label: string; color: string; bg: string; border: string; variant: 'pending' | 'info' | 'warning' | 'success' }> = {
  pending: { label: 'Pending', color: 'text-amber-700', bg: 'bg-amber-50', border: 'border-amber-200', variant: 'pending' },
  approved: { label: 'Approved', color: 'text-blue-700', bg: 'bg-blue-50', border: 'border-blue-200', variant: 'info' },
  rejected: { label: 'Rejected', color: 'text-red-700', bg: 'bg-red-50', border: 'border-red-200', variant: 'warning' },
  pickup_scheduled: { label: 'Pickup Scheduled', color: 'text-purple-700', bg: 'bg-purple-50', border: 'border-purple-200', variant: 'info' },
  refund_completed: { label: 'Refund Completed', color: 'text-emerald-700', bg: 'bg-emerald-50', border: 'border-emerald-200', variant: 'success' },
};

const productIcons = [ShoppingBag, Package, Tag];

function formatDate(dateStr: string): string {
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
}

export default function ReturnsPage() {
  const { darkMode } = useApp();
  const [searchType, setSearchType] = useState<'orderId' | 'mobile' | 'name' | 'trackingId'>('orderId');
  const [searchValue, setSearchValue] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [selectedRow, setSelectedRow] = useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerData, setDrawerData] = useState<ReturnRequest | null>(null);

  const cardBg = darkMode ? 'bg-gray-800/80 border-gray-700/50' : 'bg-white border-gray-100';
  const textPrimary = darkMode ? 'text-white' : 'text-gray-900';
  const textSecondary = darkMode ? 'text-gray-400' : 'text-gray-500';
  const inputBg = darkMode ? 'bg-gray-700/50 border-gray-600 text-gray-200' : 'bg-gray-50 border-gray-200 text-gray-900';

  const openDrawer = (r: ReturnRequest) => {
    setDrawerData(r);
    setDrawerOpen(true);
  };

  const filtered = useMemo(() => {
    return returnRequests.filter(r => {
      if (searchValue) {
        const val = searchValue.toLowerCase();
        if (searchType === 'orderId' && !r.orderId.toLowerCase().includes(val)) return false;
        if (searchType === 'mobile' && !r.mobile.includes(val)) return false;
        if (searchType === 'name' && !r.customerName.toLowerCase().includes(val)) return false;
        if (searchType === 'trackingId' && !r.trackingId.toLowerCase().includes(val)) return false;
      }
      if (statusFilter !== 'all' && r.status !== statusFilter) return false;
      if (dateFrom && r.date < dateFrom) return false;
      if (dateTo && r.date > dateTo) return false;
      return true;
    });
  }, [searchValue, searchType, statusFilter, dateFrom, dateTo]);

  const exportCSV = () => {
    const headers = ['ID,Order ID,Customer,Mobile,Product,SKU,Reason,Status,Date,Time,Amount'];
    const rows = filtered.map(r =>
      `${r.id},${r.orderId},${r.customerName},${r.mobile},"${r.product}",${r.sku},"${r.reason}",${r.status},${r.date},${r.time},${r.amount}`
    );
    const csv = [...headers, ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'return_requests.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {Object.entries(statusConfig).map(([key, cfg]) => {
          const count = returnRequests.filter(r => r.status === key).length;
          return (
            <button
              key={key}
              onClick={() => setStatusFilter(statusFilter === key ? 'all' : key)}
              className={`rounded-2xl border p-4 transition-all duration-200 hover:shadow-lg text-left
                ${statusFilter === key ? 'ring-2 ring-navy-400 shadow-lg' : ''}
                ${cardBg}
              `}
            >
              <p className={`text-2xl font-bold ${textPrimary}`}>{count}</p>
              <p className={`text-xs mt-1 ${cfg.color} font-medium`}>{cfg.label}</p>
            </button>
          );
        })}
      </div>

      {/* Filters & Search */}
      <div className={`rounded-2xl border p-5 ${cardBg}`}>
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex gap-2 items-center">
            <div className="relative">
              <select
                value={searchType}
                onChange={e => setSearchType(e.target.value as any)}
                className={`appearance-none pl-3 pr-8 py-2.5 rounded-xl border text-sm font-medium ${inputBg}`}
              >
                <option value="orderId">Order ID</option>
                <option value="mobile">Mobile</option>
                <option value="name">Customer Name</option>
                <option value="trackingId">Tracking ID</option>
              </select>
              <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            </div>
            <div className={`flex items-center gap-2 px-3 py-2.5 rounded-xl border flex-1 min-w-0 lg:w-72 ${inputBg}`}>
              <Search size={16} className="text-gray-400 flex-shrink-0" />
              <input
                type="text"
                placeholder={`Search by ${searchType === 'orderId' ? 'Order ID' : searchType === 'mobile' ? 'Mobile Number' : searchType === 'name' ? 'Customer Name' : 'Tracking ID'}...`}
                value={searchValue}
                onChange={e => setSearchValue(e.target.value)}
                className="bg-transparent text-sm flex-1 min-w-0 outline-none"
              />
            </div>
          </div>

          <div className="flex gap-2 items-center">
            <Calendar size={16} className={textSecondary} />
            <input type="date" value={dateFrom} onChange={e => setDateFrom(e.target.value)} className={`px-3 py-2.5 rounded-xl border text-sm ${inputBg}`} />
            <span className={textSecondary}>to</span>
            <input type="date" value={dateTo} onChange={e => setDateTo(e.target.value)} className={`px-3 py-2.5 rounded-xl border text-sm ${inputBg}`} />
          </div>

          <div className="relative">
            <select
              value={statusFilter}
              onChange={e => setStatusFilter(e.target.value)}
              className={`appearance-none pl-3 pr-8 py-2.5 rounded-xl border text-sm ${inputBg}`}
            >
              <option value="all">All Status</option>
              {Object.entries(statusConfig).map(([k, v]) => (
                <option key={k} value={k}>{v.label}</option>
              ))}
            </select>
            <Filter size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          </div>

          <button onClick={exportCSV} className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-navy-600 to-royal-600 text-white text-sm font-medium hover:shadow-lg transition-all whitespace-nowrap">
            <Download size={16} /> Export CSV
          </button>
        </div>
      </div>

      {/* Data Table */}
      <div className={`rounded-2xl border overflow-hidden ${cardBg}`}>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className={darkMode ? 'bg-gray-700/50' : 'bg-gray-50'}>
                {['Request ID', 'Order ID', 'Customer', 'Product', 'Reason', 'Status', 'Date & Time', 'Amount', 'Actions'].map(h => (
                  <th key={h} className={`px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider ${textSecondary}`}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={9} className="px-5 py-16 text-center">
                    <div className="flex flex-col items-center gap-3">
                      <div className={`w-16 h-16 rounded-2xl ${darkMode ? 'bg-gray-700' : 'bg-gray-100'} flex items-center justify-center`}>
                        <Search size={24} className={textSecondary} />
                      </div>
                      <p className={`text-lg font-semibold ${textPrimary}`}>No results found</p>
                      <p className={`text-sm ${textSecondary}`}>Try adjusting your search or filter criteria</p>
                    </div>
                  </td>
                </tr>
              ) : filtered.map((r, i) => {
                const sc = statusConfig[r.status];
                const Icon = productIcons[i % productIcons.length];
                return (
                  <tr
                    key={r.id}
                    onClick={() => setSelectedRow(selectedRow === r.id ? null : r.id)}
                    className={`border-t transition-colors ${
                      darkMode ? 'border-gray-700/50 hover:bg-gray-700/30' : 'border-gray-50 hover:bg-gray-50/80'
                    } ${selectedRow === r.id ? (darkMode ? 'bg-navy-950/30' : 'bg-navy-50/30') : ''}`}
                  >
                    <td className="px-5 py-4">
                      <button
                        onClick={(e) => { e.stopPropagation(); openDrawer(r); }}
                        className="text-sm font-mono font-bold text-navy-600 hover:text-navy-700 hover:underline"
                      >
                        {r.id}
                      </button>
                    </td>
                    <td className="px-5 py-4">
                      <button
                        onClick={(e) => { e.stopPropagation(); openDrawer(r); }}
                        className="text-sm font-mono text-navy-600 hover:text-navy-700 hover:underline"
                      >
                        {r.orderId}
                      </button>
                    </td>
                    <td className="px-5 py-4">
                      <p className={`text-sm font-medium ${textPrimary}`}>{r.customerName}</p>
                      <p className={`text-xs ${textSecondary}`}>{r.mobile}</p>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${darkMode ? 'bg-gray-700' : 'bg-gray-100'}`}>
                          <Icon size={18} className={textSecondary} />
                        </div>
                        <div className="min-w-0">
                          <p className={`text-sm font-medium ${textPrimary} truncate max-w-[180px]`}>{r.product}</p>
                          <p className={`text-[10px] font-mono ${textSecondary}`}>{r.sku}</p>
                        </div>
                      </div>
                    </td>
                    <td className={`px-5 py-4 text-sm ${textSecondary}`}>{r.reason}</td>
                    <td className="px-5 py-4">
                      <span className={`inline-flex px-3 py-1 rounded-lg text-xs font-semibold border ${sc.bg} ${sc.color} ${sc.border}`}>
                        {sc.label}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <p className={`text-sm font-medium ${textPrimary}`}>{formatDate(r.date)}</p>
                      <p className={`text-xs ${textSecondary}`}>{r.time}</p>
                    </td>
                    <td className={`px-5 py-4 text-sm font-semibold ${textPrimary}`}>₹{r.amount.toLocaleString()}</td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={(e) => { e.stopPropagation(); openDrawer(r); }}
                          className={`p-1.5 rounded-lg transition-colors ${darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'}`}
                          title="View details"
                        >
                          <Eye size={16} className={textSecondary} />
                        </button>
                        <button
                          onClick={(e) => { e.stopPropagation(); openDrawer(r); }}
                          className={`p-1.5 rounded-lg transition-colors ${darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'}`}
                          title="Actions"
                        >
                          <MoreHorizontal size={16} className={textSecondary} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {filtered.length > 0 && (
          <div className={`px-5 py-4 border-t flex flex-col sm:flex-row items-center justify-between gap-3 ${darkMode ? 'border-gray-700/50' : 'border-gray-100'}`}>
            <p className={`text-sm ${textSecondary}`}>
              Showing {filtered.length} of {returnRequests.length} results
            </p>
            <div className="flex items-center gap-2">
              <button className={`px-3 py-1.5 rounded-lg text-sm border ${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-200 text-gray-600'} hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors`}>Previous</button>
              <button className="px-3 py-1.5 rounded-lg text-sm bg-navy-600 text-white font-medium">1</button>
              <button className={`px-3 py-1.5 rounded-lg text-sm border ${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-200 text-gray-600'} hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors`}>2</button>
              <button className={`px-3 py-1.5 rounded-lg text-sm border ${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-200 text-gray-600'} hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors`}>Next</button>
            </div>
          </div>
        )}
      </div>

      {/* Side Drawer */}
      {drawerOpen && drawerData && (
        <SideDrawer
          open={drawerOpen}
          onClose={() => { setDrawerOpen(false); setDrawerData(null); }}
          title={drawerData.id}
          subtitle="Return Request ID"
        >
          <ReturnDrawerContent data={drawerData} />
        </SideDrawer>
      )}
    </div>
  );
}
