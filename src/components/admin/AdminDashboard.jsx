import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, 
  Car, 
  Users, 
  Settings, 
  Menu, 
  X,
  TrendingUp,
  UserCheck,
  Eye,
  LogOut
} from 'lucide-react';
import DashboardOverview from './DashboardOverview';
import InventoryManagement from './InventoryManagement';
import LeadsManagement from './LeadsManagement';
import SettingsPanel from './SettingsPanel';
import AddVehicleModal from './AddVehicleModal';
import { useData } from '../../contexts/DataContext';
import { useToast } from '../Toast';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const { logout, adminProfile } = useData();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const menuItems = [
    { id: 'dashboard', name: 'Хянах самбар', icon: LayoutDashboard },
    { id: 'inventory', name: 'Машины бүртгэл', icon: Car },
    { id: 'leads', name: 'Хэрэглэгчийн хүсэлт', icon: Users },
    { id: 'settings', name: 'Тохиргоо', icon: Settings },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardOverview />;
      case 'inventory':
        return <InventoryManagement onAddVehicle={() => setIsAddModalOpen(true)} />;
      case 'leads':
        return <LeadsManagement />;
      case 'settings':
        return <SettingsPanel />;
      default:
        return <DashboardOverview />;
    }
  };

  const handleLogout = () => {
    console.log('Logout button clicked');
    logout();
    showToast('Амжилттай гарлаа!', 'success');
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-obsidian flex">
      {/* Sidebar */}
      <motion.div
        className={`${
          sidebarOpen ? 'w-64' : 'w-20'
        } bg-charcoal border-r border-white/10 transition-all duration-300 ease-in-out relative`}
        initial={false}
        animate={{ width: sidebarOpen ? 256 : 80 }}
      >
        {/* Sidebar Header */}
        <div className="p-6 border-b border-white/10">
          <div className="flex items-center justify-between">
            <div className={`flex items-center gap-3 ${!sidebarOpen && 'justify-center'}`}>
              <div className="w-10 h-10 bg-gradient-to-br from-gold to-amber rounded-xl flex items-center justify-center">
                <span className="text-black font-bold text-lg">T</span>
              </div>
              {sidebarOpen && (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="text-white"
                >
                  <div className="font-bold text-lg">TANK</div>
                  <div className="text-xs text-gray-400">ADMIN</div>
                </motion.div>
              )}
            </div>
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="text-gray-400 hover:text-gold transition-colors p-1"
            >
              {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Navigation */}
        <nav className="p-4">
          <div className="space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <motion.button
                  key={item.id}
                  onClick={() => {
                    console.log(`Admin navigation clicked: ${item.name}`);
                    setActiveTab(item.id);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                    activeTab === item.id
                      ? 'bg-gold/20 text-gold border border-gold/30 shadow-lg shadow-gold/20'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Icon size={20} className="flex-shrink-0" />
                  {sidebarOpen && (
                    <motion.span
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      className="font-medium"
                    >
                      {item.name}
                    </motion.span>
                  )}
                </motion.button>
              );
            })}
          </div>
        </nav>

        {/* Sidebar Footer */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-white/10 space-y-3">
          {/* User Info */}
          <div className={`flex items-center gap-3 ${!sidebarOpen && 'justify-center'}`}>
            <div className="w-8 h-8 bg-gradient-to-br from-gunmetal to-gray-600 rounded-full flex items-center justify-center overflow-hidden">
              {adminProfile?.avatarUrl ? (
                <img 
                  src={adminProfile.avatarUrl} 
                  alt="Admin Avatar" 
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-white text-sm font-bold">A</span>
              )}
            </div>
            {sidebarOpen && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="text-white"
              >
                <div className="text-sm font-medium">{adminProfile?.displayName || 'Admin User'}</div>
                <div className="text-xs text-gray-400">admin@tank.com</div>
              </motion.div>
            )}
          </div>
          
          {/* Logout Button */}
          <motion.button
            onClick={handleLogout}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all bg-red-500/20 text-red-400 hover:bg-red-500/30 border border-red-500/30 ${
              !sidebarOpen ? 'justify-center' : ''
            }`}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <LogOut size={20} className="flex-shrink-0" />
            {sidebarOpen && (
              <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="font-medium"
              >
                Гарах
              </motion.span>
            )}
          </motion.button>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="flex-1 overflow-hidden">
        {/* Top Bar */}
        <div className="bg-charcoal border-b border-white/10 px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-white capitalize">
                {menuItems.find(item => item.id === activeTab)?.name}
              </h1>
              <p className="text-gray-400 text-sm">
                Bodon AUTO TRADE машины бүртгэлийг удирдах
              </p>
            </div>
            <div className="flex items-center gap-4">
              <button className="p-2 text-gray-400 hover:text-gold transition-colors">
                <TrendingUp size={20} />
              </button>
              <button className="p-2 text-gray-400 hover:text-gold transition-colors">
                <UserCheck size={20} />
              </button>
              <button className="p-2 text-gray-400 hover:text-gold transition-colors">
                <Eye size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="p-8 overflow-y-auto h-[calc(100vh-80px)]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      
      {/* Add Vehicle Modal */}
      <AddVehicleModal 
        isOpen={isAddModalOpen} 
        onClose={() => setIsAddModalOpen(false)} 
      />
    </div>
  );
};

export default AdminDashboard;
