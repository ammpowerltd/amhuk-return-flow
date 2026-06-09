import { useApp } from '../context/AppContext';
import { monthlyData, refundStatusData, trendData, recentActivities } from '../data/mockData';
import {
  RotateCcw, Repeat, Truck, CheckCircle2, Wallet, PackageCheck,
  TrendingUp, ArrowUpRight, ArrowDownRight, Clock, ChevronDown
} from 'lucide-react';
import {
  BarChart, Bar, PieChart, Pie, Cell, LineChart, Line,
  XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid
} from 'recharts';

const kpis = [
  { label: 'Total Returns', value: '156', change: '+12%', up: true, icon: <RotateCcw size={22} />, gradient: 'kpi-gradient-1' },
  { label: 'Total Exchanges', value: '89', change: '+8%', up: true, icon: <Repeat size={22} />, gradient: 'kpi-gradient-2' },
  { label: 'Pending Pickups', value: '24', change: '-5%', up: false, icon: <Truck size={22} />, gradient: 'kpi-gradient-4' },
  { label: 'Approved Requests', value: '112', change: '+15%', up: true, icon: <CheckCircle2 size={22} />, gradient: 'kpi-gradient-3' },
  { label: 'Refund Completed', value: '₹4.2L', change: '+22%', up: true, icon: <Wallet size={22} />, gradient: 'kpi-gradient-6' },
  { label: 'Exchange Done', value: '67', change: '+10%', up: true, icon: <PackageCheck size={22} />, gradient: 'kpi-gradient-2' },
  { label: 'Delivery Success', value: '94.2%', change: '+2.1%', up: true, icon: <TrendingUp size={22} />, gradient: 'kpi-gradient-3' },
  { label: 'Monthly Growth', value: '+18%', change: 'vs last month', up: true, icon: <ArrowUpRight size={22} />, gradient: 'kpi-gradient-1' },
];

const statusItems = [
  { label: 'Pending Review', count: 18, color: 'bg-amber-500' },
  { label: 'In Processing', count: 24, color: 'bg-blue-500' },
  { label: 'Pickup Scheduled', count: 12, color: 'bg-purple-500' },
  { label: 'Completed Today', count: 31, color: 'bg-emerald-500' },
  { label: 'Failed/Rejected', count: 5, color: 'bg-red-500' },
];

export default function DashboardPage() {
  const { darkMode } = useApp();
  const cardBg = darkMode ? 'bg-gray-800/80 border-gray-700/50' : 'bg-white border-gray-100';
  const textPrimary = darkMode ? 'text-white' : 'text-gray-900';
  const textSecondary = darkMode ? 'text-gray-400' : 'text-gray-500';

  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {kpis.map((kpi, i) => (
          <div
            key={kpi.label}
            className={`rounded-2xl border p-5 transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5 ${cardBg}`}
            style={{ animationDelay: `${i * 60}ms` }}
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`w-11 h-11 rounded-xl ${kpi.gradient} flex items-center justify-center text-white shadow-lg`}>
                {kpi.icon}
              </div>
              <span className={`inline-flex items-center gap-0.5 text-xs font-semibold px-2 py-1 rounded-lg ${
                kpi.up ? 'text-emerald-700 bg-emerald-50' : 'text-red-700 bg-red-50'
              }`}>
                {kpi.up ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                {kpi.change}
              </span>
            </div>
            <p className={`text-2xl font-bold ${textPrimary}`}>{kpi.value}</p>
            <p className={`text-xs mt-1 ${textSecondary}`}>{kpi.label}</p>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Bar Chart */}
        <div className={`lg:col-span-2 rounded-2xl border p-6 ${cardBg}`}>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className={`text-lg font-semibold ${textPrimary}`}>Monthly Returns & Exchanges</h3>
              <p className={`text-sm ${textSecondary}`}>Last 7 months overview</p>
            </div>
            <div className="flex gap-4 text-xs">
              <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-navy-500" /> Returns</span>
              <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-royal-400" /> Exchanges</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={monthlyData} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#374151' : '#f0f0f0'} />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: darkMode ? '#9ca3af' : '#6b7280' }} />
              <YAxis tick={{ fontSize: 12, fill: darkMode ? '#9ca3af' : '#6b7280' }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: darkMode ? '#1f2937' : '#fff',
                  border: `1px solid ${darkMode ? '#374151' : '#e5e7eb'}`,
                  borderRadius: '12px',
                  boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
                }}
                labelStyle={{ color: darkMode ? '#fff' : '#111' }}
              />
              <Bar dataKey="returns" fill="#4147ff" radius={[6, 6, 0, 0]} />
              <Bar dataKey="exchanges" fill="#648ef4" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart */}
        <div className={`rounded-2xl border p-6 ${cardBg}`}>
          <h3 className={`text-lg font-semibold mb-1 ${textPrimary}`}>Refund Status</h3>
          <p className={`text-sm mb-4 ${textSecondary}`}>Current distribution</p>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={refundStatusData}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={80}
                paddingAngle={4}
                dataKey="value"
                stroke="none"
              >
                {refundStatusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-2">
            {refundStatusData.map(item => (
              <div key={item.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.fill }} />
                  <span className={`text-sm ${textSecondary}`}>{item.name}</span>
                </div>
                <span className={`text-sm font-semibold ${textPrimary}`}>{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Second Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Line Chart */}
        <div className={`lg:col-span-2 rounded-2xl border p-6 ${cardBg}`}>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className={`text-lg font-semibold ${textPrimary}`}>Request Trends This Week</h3>
              <p className={`text-sm ${textSecondary}`}>Daily request volume</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#374151' : '#f0f0f0'} />
              <XAxis dataKey="day" tick={{ fontSize: 12, fill: darkMode ? '#9ca3af' : '#6b7280' }} />
              <YAxis tick={{ fontSize: 12, fill: darkMode ? '#9ca3af' : '#6b7280' }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: darkMode ? '#1f2937' : '#fff',
                  border: `1px solid ${darkMode ? '#374151' : '#e5e7eb'}`,
                  borderRadius: '12px',
                }}
              />
              <Line
                type="monotone"
                dataKey="requests"
                stroke="#4147ff"
                strokeWidth={3}
                dot={{ fill: '#4147ff', r: 5, strokeWidth: 2, stroke: '#fff' }}
                activeDot={{ r: 7, stroke: '#4147ff', strokeWidth: 2, fill: '#fff' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Live Status */}
        <div className={`rounded-2xl border p-6 ${cardBg}`}>
          <div className="flex items-center gap-2 mb-6">
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <h3 className={`text-lg font-semibold ${textPrimary}`}>Live Status</h3>
          </div>
          <div className="space-y-4">
            {statusItems.map(item => (
              <div key={item.label} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-2.5 h-2.5 rounded-full ${item.color}`} />
                  <span className={`text-sm ${textSecondary}`}>{item.label}</span>
                </div>
                <span className={`text-lg font-bold ${textPrimary}`}>{item.count}</span>
              </div>
            ))}
          </div>
          <div className={`mt-6 pt-4 border-t ${darkMode ? 'border-gray-700' : 'border-gray-100'}`}>
            <div className="flex items-center justify-between">
              <span className={`text-sm font-medium ${textSecondary}`}>Total Active</span>
              <span className={`text-xl font-bold ${textPrimary}`}>90</span>
            </div>
          </div>
        </div>
      </div>

      {/* 3-Column Analytics Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {/* Recent Activities */}
        <div className={`rounded-2xl border p-6 ${cardBg}`}>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className={`text-lg font-semibold ${textPrimary}`}>Recent Activities</h3>
              <p className={`text-sm ${textSecondary}`}>Latest actions timeline</p>
            </div>
            <button className="text-sm text-navy-600 font-medium hover:underline">View All</button>
          </div>
          <div className="space-y-0">
            {recentActivities.map((activity, i) => (
              <div key={activity.id} className="flex gap-4 relative">
                {i < recentActivities.length - 1 && (
                  <div className={`absolute left-[15px] top-8 w-0.5 h-full ${darkMode ? 'bg-gray-700' : 'bg-gray-100'}`} />
                )}
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 z-10 ${
                  activity.type === 'return' ? 'bg-blue-100 text-blue-600' :
                  activity.type === 'refund' ? 'bg-emerald-100 text-emerald-600' :
                  activity.type === 'pickup' ? 'bg-amber-100 text-amber-600' :
                  activity.type === 'exchange' ? 'bg-purple-100 text-purple-600' :
                  'bg-gray-100 text-gray-600'
                }`}>
                  {activity.type === 'return' ? <RotateCcw size={14} /> :
                   activity.type === 'refund' ? <Wallet size={14} /> :
                   activity.type === 'pickup' ? <Truck size={14} /> :
                   activity.type === 'exchange' ? <Repeat size={14} /> :
                   <Clock size={14} />}
                </div>
                <div className="flex-1 pb-6">
                  <p className={`text-sm font-medium ${textPrimary}`}>{activity.action}</p>
                  <div className={`flex items-center gap-2 mt-1 text-xs ${textSecondary}`}>
                    <span>{activity.user}</span>
                    <span>•</span>
                    <span>{activity.time}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Return Reasons */}
        <div className={`rounded-2xl border p-6 ${cardBg}`}>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className={`text-lg font-semibold ${textPrimary}`}>Top Return Reasons</h3>
              <p className={`text-sm ${textSecondary}`}>Distribution of return reasons</p>
            </div>
          </div>
          <div className="flex items-center justify-center mb-6">
            <div className="relative">
              <svg width="160" height="160" viewBox="0 0 160 160">
                <circle cx="80" cy="80" r="70" fill="none" stroke={darkMode ? '#374151' : '#f3f4f6'} strokeWidth="20" />
                {(() => {
                  const reasons = [
                    { label: 'Size Issue', value: 35, color: '#4147ff' },
                    { label: 'Color Mismatch', value: 20, color: '#648ef4' },
                    { label: 'Quality', value: 18, color: '#10b981' },
                    { label: 'Damaged', value: 12, color: '#f59e0b' },
                    { label: 'Wrong Item', value: 10, color: '#ef4444' },
                    { label: 'Other', value: 5, color: '#8b5cf6' },
                  ];
                  let offset = 0;
                  const circumference = 2 * Math.PI * 70;
                  return reasons.map((r, i) => {
                    const dashLength = (r.value / 100) * circumference;
                    const el = (
                      <circle
                        key={i}
                        cx="80"
                        cy="80"
                        r="70"
                        fill="none"
                        stroke={r.color}
                        strokeWidth="20"
                        strokeDasharray={`${dashLength} ${circumference}`}
                        strokeDashoffset={-offset}
                        transform="rotate(-90 80 80)"
                        strokeLinecap="butt"
                      />
                    );
                    offset += dashLength;
                    return el;
                  });
                })()}
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <p className={`text-2xl font-bold ${textPrimary}`}>245</p>
                <p className={`text-xs ${textSecondary}`}>Total Returns</p>
              </div>
            </div>
          </div>
          <div className="space-y-2.5">
            {[
              { label: 'Size Issue', value: 35, color: '#4147ff' },
              { label: 'Color Mismatch', value: 20, color: '#648ef4' },
              { label: 'Quality', value: 18, color: '#10b981' },
              { label: 'Damaged', value: 12, color: '#f59e0b' },
              { label: 'Wrong Item', value: 10, color: '#ef4444' },
              { label: 'Other', value: 5, color: '#8b5cf6' },
            ].map(item => (
              <div key={item.label} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded" style={{ backgroundColor: item.color }} />
                  <span className={`text-sm ${textPrimary}`}>{item.label}</span>
                </div>
                <span className={`text-sm font-semibold ${textPrimary}`}>{item.value}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Return Rate by Product */}
        <div className={`rounded-2xl border p-6 ${cardBg}`}>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className={`text-lg font-semibold ${textPrimary}`}>Return Rate by Product</h3>
              <p className={`text-sm ${textSecondary}`}>Product with SKU</p>
            </div>
            <div className="relative">
              <select className={`appearance-none pl-3 pr-8 py-1.5 rounded-lg text-xs font-medium ${darkMode ? 'bg-gray-700 border border-gray-600 text-gray-200' : 'bg-gray-50 border border-gray-200 text-gray-700'}`}>
                <option>Top 5</option>
                <option>Top 10</option>
                <option>All</option>
              </select>
              <ChevronDown size={12} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            </div>
          </div>
          <div className="space-y-4">
            {[
              { name: 'Premium Linen Blazer - Navy', sku: 'BLZ-LIN-NAV-L', rate: 22, color: '#4147ff' },
              { name: 'Silk Saree - Royal Blue', sku: 'SAR-SIL-RBL', rate: 18, color: '#648ef4' },
              { name: 'Cashmere Sweater - Charcoal', sku: 'SWT-CAS-CHA', rate: 15, color: '#10b981' },
              { name: 'Designer Kurti Set - Maroon', sku: 'KRT-DES-MAR', rate: 12, color: '#f59e0b' },
              { name: 'Denim Jacket - Vintage Wash', sku: 'JKT-DEN-VIN', rate: 8, color: '#ef4444' },
            ].map(item => (
              <div key={item.sku}>
                <div className="flex items-center justify-between mb-2">
                  <div className="min-w-0 flex-1">
                    <p className={`text-sm font-medium ${textPrimary} truncate`}>{item.name}</p>
                    <p className={`text-[10px] font-mono ${textSecondary}`}>SKU: {item.sku}</p>
                  </div>
                  <span className={`text-sm font-bold ${textPrimary} ml-2`}>{item.rate}%</span>
                </div>
                <div className={`h-2 rounded-full ${darkMode ? 'bg-gray-700' : 'bg-gray-100'} overflow-hidden`}>
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{ width: `${item.rate * 4}%`, backgroundColor: item.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
