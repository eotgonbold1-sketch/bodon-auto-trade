import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Settings, 
  User, 
  Bell, 
  Shield, 
  Database, 
  Palette,
  Save,
  RotateCcw,
  Download,
  Upload,
  Key,
  Edit
} from 'lucide-react';
import { useData } from '../../contexts/DataContext';
import { useToast } from '../Toast';

const SettingsPanel = () => {
  const { adminCredentials, updateCredentials, siteSettings, updateSiteSettings, adminProfile, updateAdminProfile, notificationSettings, updateNotificationSettings, appearanceSettings, updateAppearanceSettings } = useData();
  const { showToast } = useToast();
  const [activeSection, setActiveSection] = useState('general');
  const [credentials, setCredentials] = useState({
    newUsername: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [settings, setSettings] = useState({
    websiteName: siteSettings?.websiteName || 'Bodon AUTO TRADE',
    adminEmail: siteSettings?.adminEmail || 'admin@bodontrade.com',
    adminPhone: siteSettings?.adminPhone || '+1 (234) 567-8900',
    logoUrl: siteSettings?.logoUrl || 'https://images.unsplash.com/photo-1552519502-601a608d7b3d?w=100&h=100&fit=crop&crop=face&auto=format',
    notifications: true,
    emailAlerts: true,
    autoBackup: true,
    theme: appearanceSettings?.theme || 'dark',
    currency: appearanceSettings?.currency || 'USD',
    language: 'en'
  });
  const [profile, setProfile] = useState({
    displayName: adminProfile?.displayName || 'Admin',
    avatarUrl: adminProfile?.avatarUrl || 'https://images.unsplash.com/photo-1472099645785-5658abf4354e?w=100&h=100&fit=crop&crop=face&auto=format'
  });
  const [notifications, setNotifications] = useState({
    deviceNotifications: notificationSettings?.deviceNotifications ?? true,
    emailAlerts: notificationSettings?.emailAlerts ?? true,
    autoBackup: notificationSettings?.autoBackup ?? true
  });
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteConfirmed, setDeleteConfirmed] = useState(false);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  const handleSave = () => {
    if (activeSection === 'appearance') {
      handleSaveAppearance();
    } else {
      console.log('Settings saved:', settings);
    }
  };

  const handleReset = () => {
    if (activeSection === 'appearance') {
      handleResetAppearance();
    } else {
      console.log('Settings reset to defaults');
    }
  };

  const handleCredentialChange = (field, value) => {
    setCredentials(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleUpdateCredentials = () => {
    if (!credentials.newUsername || !credentials.newPassword) {
      showToast('Шинэ нэвтрэх нэр болон нууц үгээ оруулна уу!', 'error');
      return;
    }

    if (credentials.newPassword !== credentials.confirmPassword) {
      showToast('Нууц үг таарахгүй байна!', 'error');
      return;
    }

    updateCredentials(credentials.newUsername, credentials.newPassword);
    showToast('Амжилттай шинэчлэгдлээ!', 'success');
    
    // Reset form
    setCredentials({
      newUsername: '',
      newPassword: '',
      confirmPassword: ''
    });
  };

  const handleSaveSettings = () => {
    console.log('Saving site settings:', settings);
    updateSiteSettings({
      websiteName: settings.websiteName,
      adminEmail: settings.adminEmail,
      adminPhone: settings.adminPhone,
      logoUrl: settings.logoUrl
    });
    showToast('Амжилттай хадгалагдлаа!', 'success');
  };

  const handleSaveProfile = () => {
    console.log('Saving admin profile:', profile);
    updateAdminProfile({
      displayName: profile.displayName,
      avatarUrl: profile.avatarUrl
    });
    showToast('Профайл амжилттай хадгалагдлаа!', 'success');
  };

  const handleSaveNotifications = () => {
    console.log('Saving notification settings:', notifications);
    updateNotificationSettings({
      deviceNotifications: notifications.deviceNotifications,
      emailAlerts: notifications.emailAlerts,
      autoBackup: notifications.autoBackup
    });
    showToast('Мэдэгдлийн тохиргоо амжилттай хадгалагдлаа!', 'success');
  };

  const handleSaveAppearance = () => {
    console.log('Saving appearance settings:', settings);
    updateAppearanceSettings({
      theme: settings.theme,
      currency: settings.currency
    });
    showToast('Харагдацын тохиргоо амжилттай хадгалагдлаа!', 'success');
  };

  const handleResetAppearance = () => {
    console.log('Resetting appearance settings to defaults');
    setSettings(prev => ({
      ...prev,
      theme: 'dark',
      currency: 'USD'
    }));
    updateAppearanceSettings({
      theme: 'dark',
      currency: 'USD'
    });
    showToast('Харагдацын тохиргоо үндсэн утгад буцлагдлаа!', 'success');
  };

  const handleAvatarUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result;
        setProfile(prev => ({ ...prev, avatarUrl: base64String }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleExport = () => {
    console.log('Exporting data...');
    
    // Collect all data from localStorage
    const exportData = {
      vehicles: JSON.parse(localStorage.getItem('tankVehicles') || '[]'),
      leads: JSON.parse(localStorage.getItem('tankLeads') || '[]'),
      bookings: JSON.parse(localStorage.getItem('tankBookings') || '[]'),
      siteSettings: JSON.parse(localStorage.getItem('tank_site_settings') || '{}'),
      adminProfile: JSON.parse(localStorage.getItem('tank_admin_profile') || '{}'),
      notificationSettings: JSON.parse(localStorage.getItem('tank_notification_settings') || '{}'),
      adminCredentials: JSON.parse(localStorage.getItem('admin_auth_data') || '{}'),
      exportDate: new Date().toISOString(),
      version: '1.0'
    };

    // Create and download JSON file
    const dataStr = JSON.stringify(exportData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'tank_luxury_backup.json';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    
    showToast('Өгөгдол амжилттай экспортлогдлоо!', 'success');
  };

  const handleImport = () => {
    console.log('Import functionality not implemented yet');
    showToast('Импорт функцийг удахгүй нэмэх болно!', 'info');
  };

  const handleDeleteAllData = () => {
    console.log('Opening delete confirmation modal');
    setIsDeleteModalOpen(true);
    setDeleteConfirmed(false);
  };

  const confirmDeleteAllData = () => {
    console.log('Deleting all data...');
    
    // Clear all Bodon AUTO TRADE related localStorage keys
    const keysToDelete = [
      'tankVehicles',
      'tankLeads', 
      'tankBookings',
      'tank_site_settings',
      'tank_admin_profile',
      'tank_notification_settings',
      'admin_auth_data'
    ];
    
    keysToDelete.forEach(key => {
      localStorage.removeItem(key);
    });
    
    showToast('Бүх өгөгдол амжилттай устгагдлаа!', 'success');
    
    // Reload the page to reset everything
    setTimeout(() => {
      window.location.reload();
    }, 1500);
  };

  const settingsSections = [
    { id: 'general', name: 'Ерөнхий', icon: Settings },
    { id: 'profile', name: 'Профайл', icon: User },
    { id: 'notifications', name: 'Мэдэгдэл', icon: Bell },
    { id: 'security', name: 'Аюулгүй байдал', icon: Shield },
    { id: 'data', name: 'Өгөгдлийн удирдлага', icon: Database },
    { id: 'appearance', name: 'Харагдац', icon: Palette },
  ];

  const renderSettingsContent = () => {
    switch (activeSection) {
      case 'general':
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Вэбсайтын нэр</label>
              <input
                type="text"
                value={settings.websiteName}
                onChange={(e) => setSettings({ ...settings, websiteName: e.target.value })}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-gold/50 focus:outline-none focus:ring-2 focus:ring-gold/20 transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Логоны URL</label>
              <div className="space-y-3">
                <input
                  type="url"
                  value={settings.logoUrl}
                  onChange={(e) => setSettings({ ...settings, logoUrl: e.target.value })}
                  placeholder="https://example.com/logo.png"
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-gold/50 focus:outline-none focus:ring-2 focus:ring-gold/20 transition-all"
                />
                {settings.logoUrl && (
                  <div className="flex items-center gap-3 p-3 bg-white/5 border border-white/10 rounded-xl">
                    <span className="text-sm text-gray-400">Урьдчилсан:</span>
                    <img 
                      src={settings.logoUrl} 
                      alt="Logo Preview" 
                      className="h-12 w-auto rounded-lg border border-white/20"
                      onError={(e) => {
                        e.target.src = 'https://images.unsplash.com/photo-1552519502-601a608d7b3d?w=100&h=100&fit=crop&crop=face&auto=format';
                      }}
                    />
                  </div>
                )}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Админ И-мэйл</label>
              <input
                type="email"
                value={settings.adminEmail}
                onChange={(e) => setSettings({ ...settings, adminEmail: e.target.value })}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-gold/50 focus:outline-none focus:ring-2 focus:ring-gold/20 transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Админ Утас</label>
              <input
                type="tel"
                value={settings.adminPhone}
                onChange={(e) => setSettings({ ...settings, adminPhone: e.target.value })}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-gold/50 focus:outline-none focus:ring-2 focus:ring-gold/20 transition-all"
              />
            </div>
            <motion.button
              onClick={handleSaveSettings}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-3 bg-gradient-to-r from-gold to-amber text-black font-bold rounded-xl hover:brightness-110 transition-all flex items-center justify-center gap-2"
            >
              <Save size={18} />
              Хадгалах
            </motion.button>
          </div>
        );
      case 'profile':
        return (
          <div className="space-y-6">
            <div className="flex items-center gap-6">
              <div className="relative group">
                {profile.avatarUrl ? (
                  <img 
                    src={profile.avatarUrl} 
                    alt="Profile Avatar" 
                    className="w-24 h-24 rounded-full border-2 border-white/20"
                  />
                ) : (
                  <div className="w-24 h-24 bg-gradient-to-br from-gold to-amber rounded-full flex items-center justify-center">
                    <span className="text-black font-bold text-3xl">A</span>
                  </div>
                )}
                <div className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                  <Edit size={24} className="text-white" />
                </div>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleAvatarUpload}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">{profile.displayName}</h3>
                <p className="text-gray-400">admin@tankluxury.com</p>
                <p className="text-sm text-gray-500 mt-1">Аватар дээр дарж өөрчлөх</p>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Дэлгэцэнд харагдах нэр</label>
              <input
                type="text"
                value={profile.displayName}
                onChange={(e) => setProfile({ ...profile, displayName: e.target.value })}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-gold/50 focus:outline-none focus:ring-2 focus:ring-gold/20 transition-all"
              />
            </div>
            <motion.button
              onClick={handleSaveProfile}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-3 bg-gradient-to-r from-gold to-amber text-black font-bold rounded-xl hover:brightness-110 transition-all flex items-center justify-center gap-2"
            >
              <Save size={18} />
              Өөрчлөлтүүдийг хадгалах
            </motion.button>
          </div>
        );
      case 'notifications':
        return (
          <div className="space-y-6">
            {[
              { key: 'deviceNotifications', label: 'Төхөөрөмж дээрх мэдэгдэл', description: 'Шинэ хүсэлтүүдийн талаар түлхүүр мэдэгдэл авах' },
              { key: 'emailAlerts', label: 'И-мэйл анхааруулга', description: 'Чухал шинэчлэлүүдийн талаар имэйлээр анхааруулах' },
              { key: 'autoBackup', label: 'Авто нөөцлөгөө', description: 'Өгөгдлийг өдөр тутам автомат нөөцлөх' },
            ].map((item) => (
              <div key={item.key} className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/10">
                <div>
                  <p className="text-white font-medium">{item.label}</p>
                  <p className="text-gray-400 text-sm">{item.description}</p>
                </div>
                <button
                  onClick={() => setNotifications({ ...notifications, [item.key]: !notifications[item.key] })}
                  className={`w-12 h-6 rounded-full transition-colors ${
                    notifications[item.key] ? 'bg-gold' : 'bg-gray-600'
                  }`}
                >
                  <div className={`w-5 h-5 bg-white rounded-full transition-transform ${
                    notifications[item.key] ? 'translate-x-6' : 'translate-x-0.5'
                  }`} />
                </button>
              </div>
            ))}
            <motion.button
              onClick={handleSaveNotifications}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-3 bg-gradient-to-r from-gold to-amber text-black font-bold rounded-xl hover:brightness-110 transition-all flex items-center justify-center gap-2"
            >
              <Save size={18} />
              Өөрчлөлтүүдийг хадгалах
            </motion.button>
          </div>
        );
      case 'security':
        return (
          <div className="space-y-6">
            {/* Current Credentials Display */}
            <div className="p-4 bg-gold/10 border border-gold/30 rounded-xl">
              <div className="flex items-center gap-3 mb-3">
                <Key size={20} className="text-gold" />
                <h4 className="text-gold font-semibold">Одоогийн нэвтрэх мэдээлэл</h4>
              </div>
              <div className="space-y-2 text-sm">
                <p className="text-gray-300">Нэвтрэх нэр: <span className="text-white font-mono">{adminCredentials.username}</span></p>
                <p className="text-gray-300">Нууц үг: <span className="text-white font-mono">{'*'.repeat(adminCredentials.password.length)}</span></p>
              </div>
            </div>

            {/* Update Credentials Form */}
            <div className="space-y-4">
              <h4 className="text-white font-semibold flex items-center gap-2">
                <Shield size={18} className="text-gold" />
                Нэвтрэх мэдээлэл шинэчлэх
              </h4>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Шинэ нэвтрэх нэр</label>
                <input
                  type="text"
                  value={credentials.newUsername}
                  onChange={(e) => handleCredentialChange('newUsername', e.target.value)}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-gold/50 focus:outline-none focus:ring-2 focus:ring-gold/20 transition-all"
                  placeholder="Шинэ нэвтрэх нэр оруулна уу"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Шинэ нууц үг</label>
                <input
                  type="password"
                  value={credentials.newPassword}
                  onChange={(e) => handleCredentialChange('newPassword', e.target.value)}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-gold/50 focus:outline-none focus:ring-2 focus:ring-gold/20 transition-all"
                  placeholder="Шинэ нууц үг оруулна уу"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Шинэ нууц үгээ баталгаажуулах</label>
                <input
                  type="password"
                  value={credentials.confirmPassword}
                  onChange={(e) => handleCredentialChange('confirmPassword', e.target.value)}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-gold/50 focus:outline-none focus:ring-2 focus:ring-gold/20 transition-all"
                  placeholder="Шинэ нууц үгээ давтана уу"
                />
              </div>
              
              <motion.button
                onClick={handleUpdateCredentials}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-3 bg-gradient-to-r from-gold to-amber text-black font-bold rounded-xl hover:brightness-110 transition-all flex items-center justify-center gap-2"
              >
                <Save size={18} />
                Шинэчлэх
              </motion.button>
            </div>
          </div>
        );
      case 'data':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <button
                onClick={handleExport}
                className="flex items-center justify-center gap-3 p-4 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-colors"
              >
                <Download size={20} className="text-gold" />
                <div className="text-left">
                  <p className="text-white font-medium">Өгөгдөл экспортлох</p>
                  <p className="text-gray-400 text-sm">Бүх өгөгдлийг татаж авах</p>
                </div>
              </button>
              <button
                onClick={handleImport}
                className="flex items-center justify-center gap-3 p-4 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-colors"
              >
                <Upload size={20} className="text-gold" />
                <div className="text-left">
                  <p className="text-white font-medium">Өгөгдөл импортлох</p>
                  <p className="text-gray-400 text-sm">Нөөцлөл файл оруулах</p>
                </div>
              </button>
            </div>
            <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-xl shadow-lg shadow-red-500/20">
              <p className="text-red-400 font-medium mb-2 flex items-center gap-2">
                <span className="w-2 h-2 bg-red-400 rounded-full animate-pulse"></span>
                Аюултай бүс
              </p>
              <p className="text-gray-300 text-sm mb-4">Бүх өгөгдлийг бүр мөсөн устгах. Энэ үйлдлийг буцаах боломжгүй.</p>
              <button 
                onClick={handleDeleteAllData}
                className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors shadow-lg shadow-red-500/30 hover:shadow-red-500/50"
              >
                Бүх өгөгдлийг устгах
              </button>
            </div>
          </div>
        );
      case 'appearance':
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Загвар</label>
              <select
                value={settings.theme}
                onChange={(e) => setSettings({ ...settings, theme: e.target.value })}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:border-gold/50 focus:outline-none focus:ring-2 focus:ring-gold/20 transition-all"
              >
                <option value="dark" className="bg-obsidian">Харанхуй горим</option>
                <option value="light" className="bg-obsidian">Цайвар горим</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Валют</label>
              <select
                value={settings.currency}
                onChange={(e) => setSettings({ ...settings, currency: e.target.value })}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:border-gold/50 focus:outline-none focus:ring-2 focus:ring-gold/20 transition-all"
              >
                <option value="USD" className="bg-obsidian">USD ($)</option>
                <option value="MNT" className="bg-obsidian">MNT (₮)</option>
              </select>
            </div>
            <div className="flex gap-3">
              <motion.button
                onClick={handleSaveAppearance}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex-1 py-3 bg-gradient-to-r from-gold to-amber text-black font-bold rounded-xl hover:brightness-110 transition-all flex items-center justify-center gap-2"
              >
                <Save size={18} />
                Хадгалах
              </motion.button>
              <motion.button
                onClick={handleResetAppearance}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex-1 py-3 bg-white/10 text-white rounded-xl hover:bg-white/20 transition-all flex items-center justify-center gap-2"
              >
                <RotateCcw size={18} />
                Үндсэн утгад руу буцах
              </motion.button>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-6"
      >
      {/* Header */}
      <motion.div variants={itemVariants}>
        <h2 className="text-2xl font-bold text-white mb-1">Тохиргоо</h2>
        <p className="text-gray-400">Админ хэсгийн тохиргоо болон тохируулгыг удирдах</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Settings Navigation */}
        <motion.div
          variants={itemVariants}
          className="lg:col-span-1"
        >
          <div className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm rounded-2xl border border-white/10 p-4">
            <nav className="space-y-2">
              {settingsSections.map((section) => {
                const Icon = section.icon;
                return (
                  <button
                    key={section.id}
                    onClick={() => setActiveSection(section.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                      activeSection === section.id
                        ? 'bg-gold/20 text-gold border border-gold/30'
                        : 'text-gray-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <Icon size={18} />
                    <span className="font-medium">{section.name}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </motion.div>

        {/* Settings Content */}
        <motion.div
          variants={itemVariants}
          className="lg:col-span-3"
        >
          <div className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm rounded-2xl border border-white/10 p-6">
            <h3 className="text-xl font-bold text-white mb-6 capitalize">
              {settingsSections.find(s => s.id === activeSection)?.name}
            </h3>
            {renderSettingsContent()}
            
            {/* Action Buttons */}
            <div className="flex gap-4 mt-8 pt-6 border-t border-white/10">
              <motion.button
                onClick={handleSave}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-gold to-amber text-black font-bold rounded-xl hover:brightness-110 transition-all active:scale-95"
              >
                <Save size={18} />
                Өөрчлөлтүүдийг хадгалах
              </motion.button>
              <motion.button
                onClick={handleReset}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 px-6 py-3 bg-white/10 border border-white/20 text-white font-semibold rounded-xl hover:bg-white/20 transition-all active:scale-95"
              >
                <RotateCcw size={18} />
                Үндсэн утгууд руу буцах
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>

        {/* Delete Confirmation Modal */}
        <AnimatePresence mode="wait">
          {isDeleteModalOpen && (
            <motion.div
              className="fixed inset-0 z-50 flex items-center justify-center p-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {/* Backdrop */}
              <motion.div
                className="absolute inset-0 bg-obsidian/80 backdrop-blur-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onClick={() => setIsDeleteModalOpen(false)}
              />

              {/* Modal Content */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 50 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 50 }}
                className="relative bg-gradient-to-br from-charcoal to-obsidian rounded-2xl border border-red-500/30 max-w-md w-full p-6"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Header */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-red-500/20 rounded-full flex items-center justify-center">
                    <span className="text-red-400 text-xl">⚠️</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">Анхааруулга</h3>
                    <p className="text-red-400 text-sm">Үйлдлийг буцаах боломжгүй</p>
                  </div>
                </div>

                {/* Warning Message */}
                <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-xl">
                  <p className="text-red-400 font-medium mb-2">
                    Та бүх өгөгдлийг устгахдаа итгэлтэй байна уу?
                  </p>
                  <p className="text-gray-300 text-sm">
                    Энэ үйлдлийг буцаах боломжгүй! Бүх машин, хүсэлтүүд, тохиргоо, профайл зэрэг бүх өгөгдөл бүр мөсөн устгагдах болно.
                  </p>
                </div>

                {/* Checkbox Confirmation */}
                <div className="mb-6">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={deleteConfirmed}
                      onChange={(e) => setDeleteConfirmed(e.target.checked)}
                      className="mt-1 w-4 h-4 text-red-500 bg-white/10 border-red-500/30 rounded focus:ring-red-500/30 focus:ring-2"
                    />
                    <span className="text-gray-300 text-sm">
                      Би бүх мэдээлэл устахыг ойлгож байна
                    </span>
                  </label>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <motion.button
                    onClick={() => setIsDeleteModalOpen(false)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex-1 py-3 bg-white/10 text-white rounded-xl hover:bg-white/20 transition-all"
                  >
                    Цуцлах
                  </motion.button>
                  <motion.button
                    onClick={confirmDeleteAllData}
                    disabled={!deleteConfirmed}
                    whileHover={{ scale: deleteConfirmed ? 1.02 : 1 }}
                    whileTap={{ scale: deleteConfirmed ? 0.98 : 1 }}
                    className={`flex-1 py-3 rounded-xl transition-all flex items-center justify-center gap-2 ${
                      deleteConfirmed 
                        ? 'bg-red-500 text-white hover:bg-red-600' 
                        : 'bg-gray-600 text-gray-400 cursor-not-allowed'
                    }`}
                  >
                    Устгах
                  </motion.button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </AnimatePresence>
  );
};

export default SettingsPanel;
