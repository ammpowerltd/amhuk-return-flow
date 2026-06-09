import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Upload, Save, Palette, Mail, MessageSquare, Shield, Truck, FileText, Diamond } from 'lucide-react';

export default function SettingsPage() {
  const { darkMode } = useApp();
  const [activeTab, setActiveTab] = useState('branding');

  const cardBg = darkMode ? 'bg-gray-800/80 border-gray-700/50' : 'bg-white border-gray-100';
  const textPrimary = darkMode ? 'text-white' : 'text-gray-900';
  const textSecondary = darkMode ? 'text-gray-400' : 'text-gray-500';
  const inputBg = darkMode ? 'bg-gray-700/50 border-gray-600 text-gray-200' : 'bg-gray-50 border-gray-200 text-gray-900';
  const tabBg = darkMode ? 'bg-gray-700' : 'bg-gray-100';
  const tabActive = 'bg-gradient-to-r from-navy-600 to-royal-600 text-white shadow-lg';

  const tabs = [
    { key: 'branding', label: 'Branding', icon: <Palette size={16} /> },
    { key: 'email', label: 'Email Templates', icon: <Mail size={16} /> },
    { key: 'whatsapp', label: 'WhatsApp', icon: <MessageSquare size={16} /> },
    { key: 'return-policy', label: 'Return Policy', icon: <Shield size={16} /> },
    { key: 'exchange-policy', label: 'Exchange Policy', icon: <FileText size={16} /> },
    { key: 'courier', label: 'Courier', icon: <Truck size={16} /> },
  ];

  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* Tab Navigation */}
      <div className="flex flex-wrap gap-2">
        {tabs.map(tab => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all
              ${activeTab === tab.key ? tabActive : `${tabBg} ${textSecondary} hover:${textPrimary}`}
            `}
          >
            {tab.icon} {tab.label}
          </button>
        ))}
      </div>

      {/* Branding */}
      {activeTab === 'branding' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className={`rounded-2xl border p-6 ${cardBg}`}>
            <h3 className={`text-lg font-semibold mb-6 ${textPrimary}`}>Company Branding</h3>
            <div className="space-y-5">
              <div>
                <label className={`block text-sm font-medium mb-2 ${textPrimary}`}>Brand Name</label>
                <input type="text" defaultValue="ASHTOM" className={`w-full px-4 py-3 rounded-xl border text-sm ${inputBg}`} />
              </div>
              <div>
                <label className={`block text-sm font-medium mb-2 ${textPrimary}`}>Company Name</label>
                <input type="text" defaultValue="AMHUK Fashion" className={`w-full px-4 py-3 rounded-xl border text-sm ${inputBg}`} />
              </div>
              <div>
                <label className={`block text-sm font-medium mb-2 ${textPrimary}`}>Website URL</label>
                <input type="url" defaultValue="https://ashtom.in" className={`w-full px-4 py-3 rounded-xl border text-sm ${inputBg}`} />
              </div>
              <div>
                <label className={`block text-sm font-medium mb-2 ${textPrimary}`}>Support Email</label>
                <input type="email" defaultValue="support@ashtom.in" className={`w-full px-4 py-3 rounded-xl border text-sm ${inputBg}`} />
              </div>
              <div>
                <label className={`block text-sm font-medium mb-2 ${textPrimary}`}>Support Phone</label>
                <input type="tel" defaultValue="+91 1800 123 4567" className={`w-full px-4 py-3 rounded-xl border text-sm ${inputBg}`} />
              </div>
              <button className="w-full py-3 rounded-xl bg-gradient-to-r from-navy-600 to-royal-600 text-white text-sm font-semibold hover:shadow-lg transition-all flex items-center justify-center gap-2">
                <Save size={16} /> Save Changes
              </button>
            </div>
          </div>

          <div className={`rounded-2xl border p-6 ${cardBg}`}>
            <h3 className={`text-lg font-semibold mb-6 ${textPrimary}`}>Logo & Theme</h3>
            <div className="space-y-6">
              <div>
                <label className={`block text-sm font-medium mb-3 ${textPrimary}`}>Brand Logo</label>
                <div className={`border-2 border-dashed rounded-2xl p-8 text-center ${darkMode ? 'border-gray-600' : 'border-gray-300'}`}>
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-navy-500 to-royal-600 flex items-center justify-center mx-auto mb-4">
                    <Diamond size={32} className="text-white" />
                  </div>
                  <p className={`text-sm font-medium ${textPrimary}`}>Current Logo</p>
                  <p className={`text-xs mt-1 ${textSecondary}`}>PNG, SVG, or JPG (max 2MB)</p>
                  <button className={`mt-4 px-4 py-2 rounded-xl border text-sm font-medium transition-colors flex items-center gap-2 mx-auto
                    ${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-200 text-gray-600 hover:bg-gray-50'}`}>
                    <Upload size={14} /> Upload New Logo
                  </button>
                </div>
              </div>
              <div>
                <label className={`block text-sm font-medium mb-3 ${textPrimary}`}>Primary Color</label>
                <div className="flex gap-3 items-center">
                  <div className="w-10 h-10 rounded-xl bg-navy-600 border-2 border-navy-400 cursor-pointer" />
                  <input type="text" defaultValue="#4147ff" className={`flex-1 px-4 py-3 rounded-xl border text-sm font-mono ${inputBg}`} />
                </div>
              </div>
              <div>
                <label className={`block text-sm font-medium mb-3 ${textPrimary}`}>Favicon</label>
                <div className={`flex items-center gap-4 p-4 rounded-xl ${darkMode ? 'bg-gray-700/30' : 'bg-gray-50'}`}>
                  <div className="w-8 h-8 rounded bg-gradient-to-br from-navy-500 to-royal-600 flex items-center justify-center">
                    <Diamond size={14} className="text-white" />
                  </div>
                  <div className="flex-1">
                    <p className={`text-sm ${textPrimary}`}>favicon.ico</p>
                    <p className={`text-xs ${textSecondary}`}>32x32 pixels</p>
                  </div>
                  <button className={`text-sm text-navy-600 font-medium`}>Change</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Email Templates */}
      {activeTab === 'email' && (
        <div className={`rounded-2xl border p-6 ${cardBg}`}>
          <h3 className={`text-lg font-semibold mb-6 ${textPrimary}`}>Email Templates</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { name: 'Return Request Received', description: 'Sent when a return request is submitted', active: true },
              { name: 'Return Approved', description: 'Sent when return is approved', active: true },
              { name: 'Return Rejected', description: 'Sent when return is rejected', active: true },
              { name: 'Pickup Scheduled', description: 'Sent when pickup is scheduled', active: true },
              { name: 'Refund Initiated', description: 'Sent when refund process begins', active: true },
              { name: 'Refund Completed', description: 'Sent when refund is credited', active: false },
              { name: 'Exchange Approved', description: 'Sent when exchange is approved', active: true },
              { name: 'Exchange Shipped', description: 'Sent when exchange item is shipped', active: true },
              { name: 'Exchange Delivered', description: 'Sent when exchange is delivered', active: false },
            ].map(template => (
              <div key={template.name} className={`rounded-xl border p-4 ${darkMode ? 'bg-gray-700/30 border-gray-600/50' : 'bg-gray-50 border-gray-200'}`}>
                <div className="flex items-start justify-between mb-2">
                  <Mail size={18} className="text-navy-500" />
                  <div className={`w-10 h-5 rounded-full relative cursor-pointer transition-colors ${template.active ? 'bg-emerald-500' : darkMode ? 'bg-gray-600' : 'bg-gray-300'}`}>
                    <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-all ${template.active ? 'left-5' : 'left-0.5'}`} />
                  </div>
                </div>
                <h4 className={`text-sm font-semibold mt-3 ${textPrimary}`}>{template.name}</h4>
                <p className={`text-xs mt-1 ${textSecondary}`}>{template.description}</p>
                <button className="text-xs text-navy-600 font-medium mt-3 hover:underline">Edit Template</button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* WhatsApp Templates */}
      {activeTab === 'whatsapp' && (
        <div className={`rounded-2xl border p-6 ${cardBg}`}>
          <h3 className={`text-lg font-semibold mb-2 ${textPrimary}`}>WhatsApp Templates</h3>
          <p className={`text-sm mb-6 ${textSecondary}`}>Manage automated WhatsApp message templates</p>
          <div className="space-y-4">
            {[
              { name: 'Return Confirmation', message: 'Hi {{name}}, your return request {{id}} has been received. We will review it within 24 hours.', status: 'approved' },
              { name: 'Pickup Reminder', message: 'Hi {{name}}, your pickup for order {{orderId}} is scheduled for {{date}}. Please keep the package ready.', status: 'approved' },
              { name: 'Refund Update', message: 'Hi {{name}}, your refund of ₹{{amount}} has been initiated. It will be credited within 5-7 business days.', status: 'pending' },
              { name: 'Exchange Update', message: 'Hi {{name}}, your exchange item has been shipped! Track with AWB: {{awb}}', status: 'approved' },
            ].map(template => (
              <div key={template.name} className={`rounded-xl border p-5 ${darkMode ? 'bg-gray-700/30 border-gray-600/50' : 'bg-gray-50 border-gray-200'}`}>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <MessageSquare size={16} className="text-emerald-500" />
                    <h4 className={`text-sm font-semibold ${textPrimary}`}>{template.name}</h4>
                  </div>
                  <span className={`px-2.5 py-0.5 rounded-lg text-xs font-semibold ${
                    template.status === 'approved' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
                  }`}>
                    {template.status}
                  </span>
                </div>
                <div className={`p-3 rounded-lg text-sm ${darkMode ? 'bg-gray-600/50' : 'bg-white'} ${textPrimary}`}>
                  {template.message}
                </div>
                <div className="flex gap-2 mt-3">
                  <button className="text-xs text-navy-600 font-medium hover:underline">Edit</button>
                  <span className={textSecondary}>•</span>
                  <button className="text-xs text-navy-600 font-medium hover:underline">Preview</button>
                  <span className={textSecondary}>•</span>
                  <button className="text-xs text-navy-600 font-medium hover:underline">Test Send</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Return Policy */}
      {activeTab === 'return-policy' && (
        <div className={`rounded-2xl border p-6 ${cardBg}`}>
          <h3 className={`text-lg font-semibold mb-6 ${textPrimary}`}>Return Policy Settings</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className={`block text-sm font-medium mb-2 ${textPrimary}`}>Return Window (Days)</label>
                <input type="number" defaultValue="15" className={`w-full px-4 py-3 rounded-xl border text-sm ${inputBg}`} />
              </div>
              <div>
                <label className={`block text-sm font-medium mb-2 ${textPrimary}`}>Max Return Amount (₹)</label>
                <input type="number" defaultValue="50000" className={`w-full px-4 py-3 rounded-xl border text-sm ${inputBg}`} />
              </div>
              <div>
                <label className={`block text-sm font-medium mb-2 ${textPrimary}`}>Refund Processing Time (Days)</label>
                <input type="number" defaultValue="7" className={`w-full px-4 py-3 rounded-xl border text-sm ${inputBg}`} />
              </div>
              <div>
                <label className={`flex items-center gap-2 cursor-pointer`}>
                  <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-gray-300 text-navy-600" />
                  <span className={`text-sm ${textPrimary}`}>Auto-approve returns under ₹2,000</span>
                </label>
              </div>
              <div>
                <label className={`flex items-center gap-2 cursor-pointer`}>
                  <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-gray-300 text-navy-600" />
                  <span className={`text-sm ${textPrimary}`}>Require product images for returns</span>
                </label>
              </div>
            </div>
            <div>
              <label className={`block text-sm font-medium mb-2 ${textPrimary}`}>Non-returnable Categories</label>
              <div className="space-y-2">
                {['Innerwear', 'Swimwear', 'Customized Items', 'Gift Cards', 'Accessories on Sale'].map(cat => (
                  <label key={cat} className={`flex items-center gap-2 cursor-pointer p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/30`}>
                    <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-gray-300 text-navy-600" />
                    <span className={`text-sm ${textPrimary}`}>{cat}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
          <button className="mt-6 px-6 py-3 rounded-xl bg-gradient-to-r from-navy-600 to-royal-600 text-white text-sm font-semibold hover:shadow-lg transition-all flex items-center gap-2">
            <Save size={16} /> Save Policy
          </button>
        </div>
      )}

      {/* Exchange Policy */}
      {activeTab === 'exchange-policy' && (
        <div className={`rounded-2xl border p-6 ${cardBg}`}>
          <h3 className={`text-lg font-semibold mb-6 ${textPrimary}`}>Exchange Policy Settings</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className={`block text-sm font-medium mb-2 ${textPrimary}`}>Exchange Window (Days)</label>
                <input type="number" defaultValue="15" className={`w-full px-4 py-3 rounded-xl border text-sm ${inputBg}`} />
              </div>
              <div>
                <label className={`block text-sm font-medium mb-2 ${textPrimary}`}>Max Exchanges per Order</label>
                <input type="number" defaultValue="2" className={`w-full px-4 py-3 rounded-xl border text-sm ${inputBg}`} />
              </div>
              <div>
                <label className={`flex items-center gap-2 cursor-pointer`}>
                  <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-gray-300 text-navy-600" />
                  <span className={`text-sm ${textPrimary}`}>Allow size exchanges only</span>
                </label>
              </div>
              <div>
                <label className={`flex items-center gap-2 cursor-pointer`}>
                  <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-navy-600" />
                  <span className={`text-sm ${textPrimary}`}>Allow color exchanges</span>
                </label>
              </div>
              <div>
                <label className={`flex items-center gap-2 cursor-pointer`}>
                  <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-gray-300 text-navy-600" />
                  <span className={`text-sm ${textPrimary}`}>Free shipping on exchanges</span>
                </label>
              </div>
            </div>
            <div>
              <label className={`block text-sm font-medium mb-2 ${textPrimary}`}>Exchange Reasons</label>
              <div className="space-y-2">
                {['Size too large', 'Size too small', 'Color mismatch', 'Style preference', 'Fabric quality', 'Defective item'].map(reason => (
                  <label key={reason} className={`flex items-center gap-2 cursor-pointer p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/30`}>
                    <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-gray-300 text-navy-600" />
                    <span className={`text-sm ${textPrimary}`}>{reason}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
          <button className="mt-6 px-6 py-3 rounded-xl bg-gradient-to-r from-navy-600 to-royal-600 text-white text-sm font-semibold hover:shadow-lg transition-all flex items-center gap-2">
            <Save size={16} /> Save Policy
          </button>
        </div>
      )}

      {/* Courier Settings */}
      {activeTab === 'courier' && (
        <div className={`rounded-2xl border p-6 ${cardBg}`}>
          <h3 className={`text-lg font-semibold mb-6 ${textPrimary}`}>Courier Partner Settings</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { name: 'Delhivery', apiKey: 'dlv_***8f4d', active: true, priority: 1 },
              { name: 'BlueDart', apiKey: 'bld_***2a1b', active: true, priority: 2 },
              { name: 'DTDC', apiKey: 'dtc_***7c3e', active: true, priority: 3 },
              { name: 'Ecom Express', apiKey: 'eco_***9d5f', active: true, priority: 4 },
              { name: 'Xpressbees', apiKey: 'xpb_***1e6g', active: false, priority: 5 },
              { name: 'India Post', apiKey: 'Not configured', active: false, priority: 6 },
            ].map(courier => (
              <div key={courier.name} className={`rounded-xl border p-5 ${darkMode ? 'bg-gray-700/30 border-gray-600/50' : 'bg-gray-50 border-gray-200'}`}>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <Truck size={18} className={courier.active ? 'text-navy-500' : textSecondary} />
                    <h4 className={`text-sm font-semibold ${textPrimary}`}>{courier.name}</h4>
                  </div>
                  <div className={`w-10 h-5 rounded-full relative cursor-pointer transition-colors ${courier.active ? 'bg-emerald-500' : darkMode ? 'bg-gray-600' : 'bg-gray-300'}`}>
                    <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-all ${courier.active ? 'left-5' : 'left-0.5'}`} />
                  </div>
                </div>
                <p className={`text-xs font-mono ${textSecondary}`}>API: {courier.apiKey}</p>
                <p className={`text-xs mt-1 ${textSecondary}`}>Priority: #{courier.priority}</p>
                <button className="text-xs text-navy-600 font-medium mt-3 hover:underline">Configure</button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
