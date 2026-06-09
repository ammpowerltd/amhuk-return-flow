import { AppProvider, useApp } from './context/AppContext';
import Sidebar from './components/Sidebar';
import TopNav from './components/TopNav';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import ReturnsPage from './pages/ReturnsPage';
import ExchangesPage from './pages/ExchangesPage';
import PickupsPage from './pages/PickupsPage';
import RefundsPage from './pages/RefundsPage';
import CustomerPortalPage from './pages/CustomerPortalPage';
import ShopifyPage from './pages/ShopifyPage';
import AnalyticsPage from './pages/AnalyticsPage';
import SettingsPage from './pages/SettingsPage';
import ProfilePage from './pages/ProfilePage';
import { Toaster } from 'react-hot-toast';

function AppContent() {
  const { isLoggedIn, currentPage, darkMode } = useApp();

  if (!isLoggedIn) {
    return <LoginPage />;
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard': return <DashboardPage />;
      case 'returns': return <ReturnsPage />;
      case 'exchanges': return <ExchangesPage />;
      case 'pickups': return <PickupsPage />;
      case 'refunds': return <RefundsPage />;
      case 'customer-portal': return <CustomerPortalPage />;
      case 'shopify': return <ShopifyPage />;
      case 'analytics': return <AnalyticsPage />;
      case 'settings': return <SettingsPage />;
      case 'profile': return <ProfilePage />;
      default: return <DashboardPage />;
    }
  };

  return (
    <div className={`w-full min-h-screen overflow-x-hidden transition-colors duration-200 ${darkMode ? 'bg-gray-900' : 'bg-gray-50/80'}`}>
      <Sidebar />
      <div className="lg:pl-[270px] min-w-0 w-full flex flex-col min-h-screen">
        <TopNav />
        <main className="flex-1 w-full min-w-0 p-4 md:p-6 lg:p-8">
          {renderPage()}
        </main>
        <footer className={`px-8 py-4 border-t text-center ${darkMode ? 'border-gray-800 text-gray-500' : 'border-gray-200 text-gray-400'}`}>
          <p className="text-xs">
            © 2026 ASHTOM by AMHUK Fashion — Return & Exchange ERP v2.4.1
          </p>
        </footer>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            borderRadius: '12px',
            padding: '12px 16px',
            fontSize: '14px',
          },
        }}
      />
    </AppProvider>
  );
}
