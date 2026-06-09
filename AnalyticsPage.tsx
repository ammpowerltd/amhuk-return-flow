import { useApp } from '../context/AppContext';
import { monthlyData, productReturnData, courierPerformance, refundStatusData } from '../data/mockData';
import {
  BarChart, Bar, PieChart, Pie, Cell, LineChart, Line,
  XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, RadialBarChart, RadialBar
} from 'recharts';
import { TrendingUp, TrendingDown, Download, Calendar } from 'lucide-react';

const categoryColors = ['#4147ff', '#648ef4', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#6b7280'];

export default function AnalyticsPage() {
  const { darkMode } = useApp();

  const cardBg = darkMode ? 'bg-gray-800/80 border-gray-700/50' : 'bg-white border-gray-100';
  const textPrimary = darkMode ? 'text-white' : 'text-gray-900';
  const textSecondary = darkMode ? 'text-gray-400' : 'text-gray-500';

  const tooltipStyle = {
    backgroundColor: darkMode ? '#1f2937' : '#fff',
    border: `1px solid ${darkMode ? '#374151' : '#e5e7eb'}`,
    borderRadius: '12px',
    boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
  };

  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* Top Controls */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h3 className={`text-lg font-semibold ${textPrimary}`}>Analytics Overview</h3>
          <p className={`text-sm ${textSecondary}`}>Comprehensive data insights and performance metrics</p>
        </div>
        <div className="flex gap-3">
          <div className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-sm ${darkMode ? 'bg-gray-700/50 border-gray-600 text-gray-300' : 'bg-white border-gray-200 text-gray-600'}`}>
            <Calendar size={14} />
            <span>Last 30 days</span>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-navy-600 to-royal-600 text-white text-sm font-medium hover:shadow-lg transition-all">
            <Download size={14} /> Export Report
          </button>
        </div>
      </div>

      {/* Summary KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Requests', value: '245', change: '+18%', up: true },
          { label: 'Avg Resolution', value: '2.4 days', change: '-12%', up: false },
          { label: 'Customer Satisfaction', value: '94.2%', change: '+3.1%', up: true },
          { label: 'Cost per Return', value: '₹127', change: '-8%', up: false },
        ].map(kpi => (
          <div key={kpi.label} className={`rounded-2xl border p-5 ${cardBg}`}>
            <div className="flex items-center justify-between mb-2">
              <span className={`text-xs ${textSecondary}`}>{kpi.label}</span>
              <span className={`flex items-center gap-0.5 text-xs font-semibold ${
                (kpi.up && kpi.label !== 'Cost per Return') || (!kpi.up && kpi.label === 'Cost per Return')
                  ? 'text-emerald-600' : 'text-red-600'
              }`}>
                {kpi.up ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                {kpi.change}
              </span>
            </div>
            <p className={`text-2xl font-bold ${textPrimary}`}>{kpi.value}</p>
          </div>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Returns vs Exchanges Bar Chart */}
        <div className={`rounded-2xl border p-6 ${cardBg}`}>
          <h4 className={`text-base font-semibold mb-1 ${textPrimary}`}>Returns vs Exchanges vs Refunds</h4>
          <p className={`text-sm mb-6 ${textSecondary}`}>Monthly comparison</p>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={monthlyData} barGap={2}>
              <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#374151' : '#f0f0f0'} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: darkMode ? '#9ca3af' : '#6b7280' }} />
              <YAxis tick={{ fontSize: 11, fill: darkMode ? '#9ca3af' : '#6b7280' }} />
              <Tooltip contentStyle={tooltipStyle} />
              <Bar dataKey="returns" fill="#4147ff" radius={[4, 4, 0, 0]} name="Returns" />
              <Bar dataKey="exchanges" fill="#648ef4" radius={[4, 4, 0, 0]} name="Exchanges" />
              <Bar dataKey="refunds" fill="#10b981" radius={[4, 4, 0, 0]} name="Refunds" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Refund Status Pie */}
        <div className={`rounded-2xl border p-6 ${cardBg}`}>
          <h4 className={`text-base font-semibold mb-1 ${textPrimary}`}>Refund Status Distribution</h4>
          <p className={`text-sm mb-6 ${textSecondary}`}>Current status breakdown</p>
          <div className="flex items-center gap-8">
            <ResponsiveContainer width="50%" height={220}>
              <PieChart>
                <Pie
                  data={refundStatusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={85}
                  paddingAngle={3}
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
            <div className="space-y-3 flex-1">
              {refundStatusData.map(item => (
                <div key={item.name}>
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded" style={{ backgroundColor: item.fill }} />
                      <span className={`text-sm ${textSecondary}`}>{item.name}</span>
                    </div>
                    <span className={`text-sm font-bold ${textPrimary}`}>{item.value}%</span>
                  </div>
                  <div className={`h-1.5 rounded-full ${darkMode ? 'bg-gray-700' : 'bg-gray-100'}`}>
                    <div className="h-full rounded-full" style={{ width: `${item.value}%`, backgroundColor: item.fill }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Request Trend Line */}
        <div className={`rounded-2xl border p-6 ${cardBg}`}>
          <h4 className={`text-base font-semibold mb-1 ${textPrimary}`}>Request Trends</h4>
          <p className={`text-sm mb-6 ${textSecondary}`}>7-month trend analysis</p>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#374151' : '#f0f0f0'} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: darkMode ? '#9ca3af' : '#6b7280' }} />
              <YAxis tick={{ fontSize: 11, fill: darkMode ? '#9ca3af' : '#6b7280' }} />
              <Tooltip contentStyle={tooltipStyle} />
              <Line type="monotone" dataKey="returns" stroke="#4147ff" strokeWidth={3} dot={{ fill: '#4147ff', r: 4 }} name="Returns" />
              <Line type="monotone" dataKey="exchanges" stroke="#648ef4" strokeWidth={3} dot={{ fill: '#648ef4', r: 4 }} name="Exchanges" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Product-wise Return Analysis */}
        <div className={`rounded-2xl border p-6 ${cardBg}`}>
          <h4 className={`text-base font-semibold mb-1 ${textPrimary}`}>Product-wise Return Analysis</h4>
          <p className={`text-sm mb-6 ${textSecondary}`}>Top categories by return volume</p>
          <div className="space-y-4">
            {productReturnData.map((item, i) => (
              <div key={item.product}>
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded" style={{ backgroundColor: categoryColors[i] }} />
                    <span className={`text-sm font-medium ${textPrimary}`}>{item.product}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`text-sm ${textSecondary}`}>{item.returns} returns</span>
                    <span className={`text-sm font-bold ${textPrimary}`}>{item.percentage}%</span>
                  </div>
                </div>
                <div className={`h-2 rounded-full ${darkMode ? 'bg-gray-700' : 'bg-gray-100'}`}>
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{ width: `${item.percentage}%`, backgroundColor: categoryColors[i] }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Courier Performance */}
      <div className={`rounded-2xl border p-6 ${cardBg}`}>
        <h4 className={`text-base font-semibold mb-1 ${textPrimary}`}>Courier Performance Analytics</h4>
        <p className={`text-sm mb-6 ${textSecondary}`}>Pickup success rate and delivery metrics by courier partner</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {courierPerformance.map(cp => {
            const radialData = [{ name: cp.courier, value: cp.success, fill: cp.success >= 90 ? '#10b981' : cp.success >= 85 ? '#f59e0b' : '#ef4444' }];
            return (
              <div key={cp.courier} className={`rounded-xl p-4 text-center ${darkMode ? 'bg-gray-700/30' : 'bg-gray-50'}`}>
                <ResponsiveContainer width="100%" height={120}>
                  <RadialBarChart cx="50%" cy="50%" innerRadius="65%" outerRadius="95%" data={radialData} startAngle={180} endAngle={0}>
                    <RadialBar dataKey="value" cornerRadius={10} background={{ fill: darkMode ? '#374151' : '#e5e7eb' }} />
                  </RadialBarChart>
                </ResponsiveContainer>
                <p className={`text-2xl font-bold -mt-4 ${textPrimary}`}>{cp.success}%</p>
                <p className={`text-sm font-medium mt-1 ${textPrimary}`}>{cp.courier}</p>
                <div className={`flex justify-center gap-4 mt-2 text-xs ${textSecondary}`}>
                  <span>{cp.total} pickups</span>
                  <span>{cp.avgDays}d avg</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
