import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Mail, Phone, MapPin, Save, Eye, EyeOff, Shield, Bell, Smartphone, Monitor, Clock, Globe, LogOut } from 'lucide-react';

export default function ProfilePage() {
  const { darkMode, logout } = useApp();
  const [showOldPassword, setShowOldPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [activeSection, setActiveSection] = useState('profile');

  const cardBg = darkMode ? 'bg-gray-800/80 border-gray-700/50' : 'bg-white border-gray-100';
  const textPrimary = darkMode ? 'text-white' : 'text-gray-900';
  const textSecondary = darkMode ? 'text-gray-400' : 'text-gray-500';
  const inputBg = darkMode ? 'bg-gray-700/50 border-gray-600 text-gray-200' : 'bg-gray-50 border-gray-200 text-gray-900';

  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* Profile Header */}
      <div className={`rounded-2xl border overflow-hidden ${cardBg}`}>
        <div className="h-32 bg-gradient-to-r from-navy-600 via-royal-600 to-navy-800 relative">
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0)', backgroundSize: '20px 20px' }} />
        </div>
        <div className="px-6 pb-6 -mt-12 flex flex-col sm:flex-row items-start sm:items-end gap-4">
          <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-navy-500 to-royal-600 border-4 border-white dark:border-gray-800 flex items-center justify-center shadow-xl">
            <span className="text-white text-2xl font-bold">AK</span>
          </div>
          <div className="flex-1">
            <h2 className={`text-xl font-bold ${textPrimary}`}>Admin Kumar</h2>
            <p className={`text-sm ${textSecondary}`}>Super Administrator • AMHUK Fashion</p>
          </div>
          <button onClick={logout} className="flex items-center gap-2 px-4 py-2 rounded-xl border border-red-200 text-red-600 text-sm font-medium hover:bg-red-50 transition-colors">
            <LogOut size={14} /> Sign Out
          </button>
        </div>
      </div>

      {/* Section Tabs */}
      <div className="flex gap-2 flex-wrap">
        {[
          { key: 'profile', label: 'Profile Info' },
          { key: 'password', label: 'Change Password' },
          { key: 'notifications', label: 'Notifications' },
          { key: 'activity', label: 'Login Activity' },
        ].map(tab => (
          <button
            key={tab.key}
            onClick={() => setActiveSection(tab.key)}
            className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all
              ${activeSection === tab.key
                ? 'bg-gradient-to-r from-navy-600 to-royal-600 text-white shadow-lg'
                : darkMode ? 'bg-gray-700 text-gray-400' : 'bg-gray-100 text-gray-500'
              }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Profile Info */}
      {activeSection === 'profile' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className={`rounded-2xl border p-6 ${cardBg}`}>
            <h3 className={`text-lg font-semibold mb-6 ${textPrimary}`}>Personal Information</h3>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={`block text-sm font-medium mb-2 ${textPrimary}`}>First Name</label>
                  <input type="text" defaultValue="Admin" className={`w-full px-4 py-3 rounded-xl border text-sm ${inputBg}`} />
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-2 ${textPrimary}`}>Last Name</label>
                  <input type="text" defaultValue="Kumar" className={`w-full px-4 py-3 rounded-xl border text-sm ${inputBg}`} />
                </div>
              </div>
              <div>
                <label className={`block text-sm font-medium mb-2 ${textPrimary}`}>Email</label>
                <div className="flex items-center gap-2">
                  <Mail size={16} className={textSecondary} />
                  <input type="email" defaultValue="admin@ashtom.in" className={`flex-1 px-4 py-3 rounded-xl border text-sm ${inputBg}`} />
                </div>
              </div>
              <div>
                <label className={`block text-sm font-medium mb-2 ${textPrimary}`}>Phone</label>
                <div className="flex items-center gap-2">
                  <Phone size={16} className={textSecondary} />
                  <input type="tel" defaultValue="+91 98765 43210" className={`flex-1 px-4 py-3 rounded-xl border text-sm ${inputBg}`} />
                </div>
              </div>
              <div>
                <label className={`block text-sm font-medium mb-2 ${textPrimary}`}>Location</label>
                <div className="flex items-center gap-2">
                  <MapPin size={16} className={textSecondary} />
                  <input type="text" defaultValue="Mumbai, Maharashtra, India" className={`flex-1 px-4 py-3 rounded-xl border text-sm ${inputBg}`} />
                </div>
              </div>
              <button className="w-full py-3 rounded-xl bg-gradient-to-r from-navy-600 to-royal-600 text-white text-sm font-semibold hover:shadow-lg transition-all flex items-center justify-center gap-2">
                <Save size={16} /> Update Profile
              </button>
            </div>
          </div>

          <div className={`rounded-2xl border p-6 ${cardBg}`}>
            <h3 className={`text-lg font-semibold mb-6 ${textPrimary}`}>Account Details</h3>
            <div className="space-y-4">
              {[
                { label: 'Role', value: 'Super Administrator' },
                { label: 'Account ID', value: 'ACC-001-AMHUK' },
                { label: 'Member Since', value: 'March 2024' },
                { label: 'Last Login', value: 'Jan 15, 2026 10:30 AM' },
                { label: 'Two-Factor Auth', value: 'Enabled' },
                { label: 'API Access', value: 'Full Access' },
              ].map(item => (
                <div key={item.label} className={`flex justify-between py-3 border-b last:border-b-0 ${darkMode ? 'border-gray-700' : 'border-gray-100'}`}>
                  <span className={`text-sm ${textSecondary}`}>{item.label}</span>
                  <span className={`text-sm font-medium ${textPrimary}`}>{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Change Password */}
      {activeSection === 'password' && (
        <div className={`rounded-2xl border p-6 max-w-lg ${cardBg}`}>
          <div className="flex items-center gap-3 mb-6">
            <Shield size={22} className="text-navy-500" />
            <h3 className={`text-lg font-semibold ${textPrimary}`}>Change Password</h3>
          </div>
          <div className="space-y-4">
            <div>
              <label className={`block text-sm font-medium mb-2 ${textPrimary}`}>Current Password</label>
              <div className="relative">
                <input type={showOldPassword ? 'text' : 'password'} placeholder="Enter current password" className={`w-full px-4 py-3 rounded-xl border text-sm pr-12 ${inputBg}`} />
                <button onClick={() => setShowOldPassword(!showOldPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                  {showOldPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>
            <div>
              <label className={`block text-sm font-medium mb-2 ${textPrimary}`}>New Password</label>
              <div className="relative">
                <input type={showNewPassword ? 'text' : 'password'} placeholder="Enter new password" className={`w-full px-4 py-3 rounded-xl border text-sm pr-12 ${inputBg}`} />
                <button onClick={() => setShowNewPassword(!showNewPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                  {showNewPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>
            <div>
              <label className={`block text-sm font-medium mb-2 ${textPrimary}`}>Confirm New Password</label>
              <input type="password" placeholder="Confirm new password" className={`w-full px-4 py-3 rounded-xl border text-sm ${inputBg}`} />
            </div>
            <div className={`p-3 rounded-xl text-xs space-y-1 ${darkMode ? 'bg-gray-700/50' : 'bg-gray-50'}`}>
              <p className={textSecondary}>Password requirements:</p>
              <p className="text-emerald-600">✓ At least 8 characters</p>
              <p className="text-emerald-600">✓ One uppercase letter</p>
              <p className={textSecondary}>○ One number</p>
              <p className={textSecondary}>○ One special character</p>
            </div>
            <button className="w-full py-3 rounded-xl bg-gradient-to-r from-navy-600 to-royal-600 text-white text-sm font-semibold hover:shadow-lg transition-all">
              Update Password
            </button>
          </div>
        </div>
      )}

      {/* Notification Preferences */}
      {activeSection === 'notifications' && (
        <div className={`rounded-2xl border p-6 ${cardBg}`}>
          <div className="flex items-center gap-3 mb-6">
            <Bell size={22} className="text-navy-500" />
            <h3 className={`text-lg font-semibold ${textPrimary}`}>Notification Preferences</h3>
          </div>
          <div className="space-y-6">
            {[
              {
                category: 'Return & Exchange',
                items: [
                  { label: 'New return request', email: true, push: true, sms: false },
                  { label: 'Return approved/rejected', email: true, push: true, sms: true },
                  { label: 'Exchange completed', email: true, push: false, sms: false },
                ],
              },
              {
                category: 'Pickup & Delivery',
                items: [
                  { label: 'Pickup scheduled', email: true, push: true, sms: false },
                  { label: 'Pickup failed', email: true, push: true, sms: true },
                  { label: 'Delivery confirmed', email: true, push: false, sms: false },
                ],
              },
              {
                category: 'Refunds',
                items: [
                  { label: 'Refund initiated', email: true, push: true, sms: false },
                  { label: 'Refund completed', email: true, push: true, sms: true },
                  { label: 'Refund failed', email: true, push: true, sms: true },
                ],
              },
            ].map(group => (
              <div key={group.category}>
                <h4 className={`text-sm font-semibold mb-3 ${textPrimary}`}>{group.category}</h4>
                <div className={`rounded-xl border overflow-hidden ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                  <div className={`grid grid-cols-4 gap-4 px-4 py-2 text-xs font-semibold uppercase tracking-wider ${darkMode ? 'bg-gray-700/50' : 'bg-gray-50'} ${textSecondary}`}>
                    <span>Notification</span>
                    <span className="text-center">Email</span>
                    <span className="text-center">Push</span>
                    <span className="text-center">SMS</span>
                  </div>
                  {group.items.map(item => (
                    <div key={item.label} className={`grid grid-cols-4 gap-4 px-4 py-3 border-t ${darkMode ? 'border-gray-700/50' : 'border-gray-100'}`}>
                      <span className={`text-sm ${textPrimary}`}>{item.label}</span>
                      {[item.email, item.push, item.sms].map((checked, i) => (
                        <div key={i} className="flex justify-center">
                          <div className={`w-10 h-5 rounded-full relative cursor-pointer transition-colors ${checked ? 'bg-navy-600' : darkMode ? 'bg-gray-600' : 'bg-gray-300'}`}>
                            <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-all ${checked ? 'left-5' : 'left-0.5'}`} />
                          </div>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Login Activity */}
      {activeSection === 'activity' && (
        <div className={`rounded-2xl border p-6 ${cardBg}`}>
          <div className="flex items-center gap-3 mb-6">
            <Clock size={22} className="text-navy-500" />
            <h3 className={`text-lg font-semibold ${textPrimary}`}>Login Activity</h3>
          </div>
          <div className="space-y-3">
            {[
              { device: 'MacBook Pro - Chrome', ip: '192.168.1.***', location: 'Mumbai, India', time: 'Jan 15, 2026 10:30 AM', current: true },
              { device: 'iPhone 15 Pro - Safari', ip: '192.168.1.***', location: 'Mumbai, India', time: 'Jan 15, 2026 08:15 AM', current: false },
              { device: 'Windows PC - Firefox', ip: '10.0.0.***', location: 'Pune, India', time: 'Jan 14, 2026 06:45 PM', current: false },
              { device: 'iPad Air - Safari', ip: '192.168.1.***', location: 'Mumbai, India', time: 'Jan 14, 2026 02:30 PM', current: false },
              { device: 'MacBook Pro - Chrome', ip: '192.168.1.***', location: 'Mumbai, India', time: 'Jan 13, 2026 09:00 AM', current: false },
              { device: 'Android Phone - Chrome', ip: '172.16.0.***', location: 'Delhi, India', time: 'Jan 12, 2026 11:20 PM', current: false },
            ].map((session, i) => (
              <div key={i} className={`flex items-center gap-4 p-4 rounded-xl ${
                session.current 
                  ? darkMode ? 'bg-navy-950/30 border border-navy-500/30' : 'bg-navy-50/50 border border-navy-200'
                  : darkMode ? 'bg-gray-700/30' : 'bg-gray-50'
              }`}>
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                  session.device.includes('MacBook') || session.device.includes('Windows') ? 'bg-blue-100 text-blue-600' :
                  session.device.includes('iPhone') || session.device.includes('Android') ? 'bg-purple-100 text-purple-600' :
                  'bg-emerald-100 text-emerald-600'
                }`}>
                  {session.device.includes('MacBook') || session.device.includes('Windows') || session.device.includes('iPad') ? <Monitor size={18} /> : <Smartphone size={18} />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className={`text-sm font-medium ${textPrimary}`}>{session.device}</p>
                    {session.current && (
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-700">CURRENT</span>
                    )}
                  </div>
                  <div className={`flex items-center gap-2 mt-0.5 text-xs ${textSecondary}`}>
                    <Globe size={10} />
                    <span>{session.location}</span>
                    <span>•</span>
                    <span>IP: {session.ip}</span>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`text-xs ${textSecondary}`}>{session.time}</p>
                  {!session.current && (
                    <button className="text-xs text-red-500 font-medium mt-1 hover:underline">Revoke</button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
