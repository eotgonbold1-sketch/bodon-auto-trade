import React, { createContext, useContext, useState, useEffect } from 'react';
import { vehicles as initialVehicles } from '../data/vehicles';

const DataContext = createContext();

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};

export const DataProvider = ({ children }) => {
  // Authentication state
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    const savedAuth = localStorage.getItem('tankAuth');
    if (savedAuth) {
      try {
        return JSON.parse(savedAuth);
      } catch (error) {
        console.error('Error loading auth from localStorage:', error);
        return false;
      }
    }
    return false;
  });

  // Admin credentials state
  const [adminCredentials, setAdminCredentials] = useState(() => {
    const savedCredentials = localStorage.getItem('admin_auth_data');
    if (savedCredentials) {
      try {
        return JSON.parse(savedCredentials);
      } catch (error) {
        console.error('Error loading credentials from localStorage:', error);
        return { username: 'admin', password: 'admin123' };
      }
    }
    return { username: 'admin', password: 'admin123' };
  });

  // Site settings state
  const [siteSettings, setSiteSettings] = useState(() => {
    const savedSettings = localStorage.getItem('tank_site_settings');
    if (savedSettings) {
      try {
        return JSON.parse(savedSettings);
      } catch (error) {
        console.error('Error loading site settings from localStorage:', error);
        return {
          websiteName: 'Bodon AUTO TRADE',
          adminEmail: 'info@bodontrade.com',
          adminPhone: '+1 (234) 567-8900',
          logoUrl: 'https://images.unsplash.com/photo-1552519502-601a608d7b3d?w=100&h=100&fit=crop&crop=face&auto=format'
        };
      }
    }
    return {
      websiteName: 'Bodon AUTO TRADE',
      adminEmail: 'info@bodontrade.com',
      adminPhone: '+1 (234) 567-8900',
      logoUrl: 'https://images.unsplash.com/photo-1552519502-601a608d7b3d?w=100&h=100&fit=crop&crop=face&auto=format'
    };
  });

  // Admin profile state
  const [adminProfile, setAdminProfile] = useState(() => {
    const savedProfile = localStorage.getItem('tank_admin_profile');
    if (savedProfile) {
      try {
        return JSON.parse(savedProfile);
      } catch (error) {
        console.error('Error loading admin profile from localStorage:', error);
        return {
          displayName: 'Admin',
          avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4354e?w=100&h=100&fit=crop&crop=face&auto=format'
        };
      }
    }
    return {
      displayName: 'Admin',
      avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4354e?w=100&h=100&fit=crop&crop=face&auto=format'
    };
  });

  // Notification settings state
  const [notificationSettings, setNotificationSettings] = useState(() => {
    const savedNotifications = localStorage.getItem('tank_notification_settings');
    if (savedNotifications) {
      try {
        return JSON.parse(savedNotifications);
      } catch (error) {
        console.error('Error loading notification settings from localStorage:', error);
        return {
          deviceNotifications: true,
          emailAlerts: true,
          autoBackup: true
        };
      }
    }
    return {
      deviceNotifications: true,
      emailAlerts: true,
      autoBackup: true
    };
  });

  // Activities state
  const [activities, setActivities] = useState(() => {
    const savedActivities = localStorage.getItem('tank_activities');
    if (savedActivities) {
      try {
        return JSON.parse(savedActivities);
      } catch (error) {
        console.error('Error loading activities from localStorage:', error);
        return [];
      }
    }
    return [];
  });

  // Appearance settings state
  const [appearanceSettings, setAppearanceSettings] = useState(() => {
    const savedAppearance = localStorage.getItem('tank_appearance_settings');
    if (savedAppearance) {
      try {
        return JSON.parse(savedAppearance);
      } catch (error) {
        console.error('Error loading appearance settings from localStorage:', error);
        return {
          theme: 'dark',
          currency: 'USD'
        };
      }
    }
    return {
      theme: 'dark',
      currency: 'USD'
    };
  });

  // Load data from localStorage or use initial data
  const [vehicles, setVehicles] = useState(() => {
    const savedVehicles = localStorage.getItem('tankVehicles');
    if (savedVehicles) {
      try {
        return JSON.parse(savedVehicles);
      } catch (error) {
        console.error('Error loading vehicles from localStorage:', error);
        return initialVehicles;
      }
    }
    return initialVehicles;
  });

  const [leads, setLeads] = useState(() => {
    const savedLeads = localStorage.getItem('tankLeads');
    if (savedLeads) {
      try {
        return JSON.parse(savedLeads);
      } catch (error) {
        console.error('Error loading leads from localStorage:', error);
        return [];
      }
    }
    return [];
  });

  const [bookings, setBookings] = useState(() => {
    const savedBookings = localStorage.getItem('tankBookings');
    if (savedBookings) {
      try {
        return JSON.parse(savedBookings);
      } catch (error) {
        console.error('Error loading bookings from localStorage:', error);
        return [];
      }
    }
    return [];
  });

  // Save data to localStorage whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem('tankAuth', JSON.stringify(isLoggedIn));
    } catch (error) {
      console.error('Error saving auth to localStorage:', error);
    }
  }, [isLoggedIn]);

  useEffect(() => {
    try {
      localStorage.setItem('admin_auth_data', JSON.stringify(adminCredentials));
    } catch (error) {
      console.error('Error saving credentials to localStorage:', error);
    }
  }, [adminCredentials]);

  useEffect(() => {
    try {
      localStorage.setItem('tank_site_settings', JSON.stringify(siteSettings));
    } catch (error) {
      console.error('Error saving site settings to localStorage:', error);
    }
  }, [siteSettings]);

  useEffect(() => {
    try {
      localStorage.setItem('tank_admin_profile', JSON.stringify(adminProfile));
    } catch (error) {
      console.error('Error saving admin profile to localStorage:', error);
    }
  }, [adminProfile]);

  useEffect(() => {
    try {
      localStorage.setItem('tank_notification_settings', JSON.stringify(notificationSettings));
    } catch (error) {
      console.error('Error saving notification settings to localStorage:', error);
    }
  }, [notificationSettings]);

  useEffect(() => {
    try {
      localStorage.setItem('tank_appearance_settings', JSON.stringify(appearanceSettings));
    } catch (error) {
      console.error('Error saving appearance settings to localStorage:', error);
    }
  }, [appearanceSettings]);

  useEffect(() => {
    try {
      localStorage.setItem('tank_activities', JSON.stringify(activities));
    } catch (error) {
      console.error('Error saving activities to localStorage:', error);
    }
  }, [activities]);

  useEffect(() => {
    // Apply theme to HTML element
    const html = document.documentElement;
    if (appearanceSettings.theme === 'light') {
      html.classList.remove('dark');
      html.classList.add('light');
    } else {
      html.classList.remove('light');
      html.classList.add('dark');
    }
  }, [appearanceSettings.theme]);

  useEffect(() => {
    try {
      localStorage.setItem('tankVehicles', JSON.stringify(vehicles));
    } catch (error) {
      console.error('Error saving vehicles to localStorage:', error);
    }
  }, [vehicles]);

  useEffect(() => {
    try {
      localStorage.setItem('tankLeads', JSON.stringify(leads));
    } catch (error) {
      console.error('Error saving leads to localStorage:', error);
    }
  }, [leads]);

  useEffect(() => {
    try {
      localStorage.setItem('tankBookings', JSON.stringify(bookings));
    } catch (error) {
      console.error('Error saving bookings to localStorage:', error);
    }
  }, [bookings]);

  // Activity tracking
  const addActivity = (action, target, user = 'Admin') => {
    const newActivity = {
      id: `activity-${Date.now()}`,
      user,
      action,
      target,
      time: new Date().toISOString()
    };
    setActivities(prev => [newActivity, ...prev].slice(0, 50)); // Keep last 50 activities
  };

  // Vehicle CRUD operations
  const addVehicle = (newVehicle) => {
    console.log('Adding new vehicle:', newVehicle);
    const vehicleWithId = {
      ...newVehicle,
      id: `tank-${Date.now()}`,
      status: 'available',
      dateAdded: new Date().toISOString().split('T')[0],
      lastModified: new Date().toISOString().split('T')[0]
    };
    setVehicles(prev => [...prev, vehicleWithId]);
    addActivity('Шинэ машин нэмэгдлээ', vehicleWithId.name);
    return vehicleWithId;
  };

  const updateVehicle = (vehicleId, updatedData) => {
    console.log('Updating vehicle:', vehicleId, updatedData);
    const previousVehicle = vehicles.find(v => v.id === vehicleId);
    
    setVehicles(prev => prev.map(vehicle => 
      vehicle.id === vehicleId 
        ? { ...vehicle, ...updatedData, lastModified: new Date().toISOString().split('T')[0] }
        : vehicle
    ));
    
    // Track if vehicle was sold
    if (previousVehicle?.status !== 'sold' && updatedData.status === 'sold') {
      addActivity('Машин зарагдлаа', previousVehicle.name);
    }
  };

  const deleteVehicle = (vehicleId) => {
    console.log('Deleting vehicle:', vehicleId);
    setVehicles(prev => prev.filter(vehicle => vehicle.id !== vehicleId));
  };

  const updateVehicleStatus = (vehicleId, status) => {
    console.log('Updating vehicle status:', vehicleId, status);
    setVehicles(prev => prev.map(vehicle => 
      vehicle.id === vehicleId 
        ? { ...vehicle, status, lastModified: new Date().toISOString().split('T')[0] }
        : vehicle
    ));
  };

  // Authentication operations
  const login = (username, password) => {
    console.log('Login attempt:', username);
    // Use stored credentials from localStorage
    if (username === adminCredentials.username && password === adminCredentials.password) {
      setIsLoggedIn(true);
      return true;
    }
    return false;
  };

  const logout = () => {
    console.log('Logging out');
    setIsLoggedIn(false);
  };

  const updateCredentials = (newUsername, newPassword) => {
    console.log('Updating admin credentials');
    const newCredentials = { username: newUsername, password: newPassword };
    setAdminCredentials(newCredentials);
    return true;
  };

  // Lead operations
  const addLead = (newLead) => {
    console.log('Adding new lead:', newLead);
    const leadWithId = {
      ...newLead,
      id: Date.now(),
      status: 'pending',
      requestDate: new Date().toISOString().split('T')[0]
    };
    setLeads(prev => [...prev, leadWithId]);
    return leadWithId;
  };

  const updateLeadStatus = (leadId, status) => {
    console.log('Updating lead status:', leadId, status);
    setLeads(prev => prev.map(lead => 
      lead.id === leadId ? { ...lead, status } : lead
    ));
  };

  const deleteLead = (leadId) => {
    console.log('Deleting lead:', leadId);
    setLeads(prev => prev.filter(lead => lead.id !== leadId));
  };

  const updateSiteSettings = (newSettings) => {
    console.log('Updating site settings:', newSettings);
    setSiteSettings(prev => ({ ...prev, ...newSettings }));
  };

  const updateAdminProfile = (newProfile) => {
    console.log('Updating admin profile:', newProfile);
    setAdminProfile(prev => ({ ...prev, ...newProfile }));
  };

  const updateNotificationSettings = (newSettings) => {
    console.log('Updating notification settings:', newSettings);
    setNotificationSettings(prev => ({ ...prev, ...newSettings }));
  };

  const updateAppearanceSettings = (newSettings) => {
    console.log('Updating appearance settings:', newSettings);
    setAppearanceSettings(prev => ({ ...prev, ...newSettings }));
  };

  const getCurrencySymbol = () => {
    return appearanceSettings.currency === 'MNT' ? '₮' : '$';
  };

  const formatCurrency = (amount) => {
    const symbol = getCurrencySymbol();
    if (appearanceSettings.currency === 'MNT') {
      // Format with commas for MNT (e.g., 350,000,000₮)
      return `${parseInt(amount).toLocaleString()}${symbol}`;
    } else {
      // Format USD (e.g., $350,000)
      return `${symbol}${parseInt(amount).toLocaleString()}`;
    }
  };

  // Booking operations
  const addBooking = (newBooking) => {
    console.log('Adding new booking:', newBooking);
    const bookingWithId = {
      ...newBooking,
      id: Date.now(),
      status: 'pending',
      createdAt: new Date().toISOString()
    };
    setBookings(prev => [...prev, bookingWithId]);
    addActivity('Шинэ захиалга ирлээ', newBooking.vehicleName || 'Машин');
    return bookingWithId;
  };

  // Statistics
  const getStats = () => {
    const totalVehicles = vehicles.length;
    const availableVehicles = vehicles.filter(v => v.status === 'available').length;
    const pendingLeads = leads.filter(l => l.status === 'pending').length;
    const confirmedLeads = leads.filter(l => l.status === 'confirmed').length;
    const completedLeads = leads.filter(l => l.status === 'completed').length;
    const totalBookings = bookings.length;

    return {
      totalVehicles,
      availableVehicles,
      pendingLeads,
      confirmedLeads,
      completedLeads,
      totalBookings
    };
  };

  const value = {
    vehicles,
    leads,
    bookings,
    activities,
    isLoggedIn,
    adminCredentials,
    siteSettings,
    adminProfile,
    notificationSettings,
    appearanceSettings,
    login,
    logout,
    updateCredentials,
    updateSiteSettings,
    updateAdminProfile,
    updateNotificationSettings,
    updateAppearanceSettings,
    getCurrencySymbol,
    formatCurrency,
    addVehicle,
    updateVehicle,
    deleteVehicle,
    updateVehicleStatus,
    addLead,
    updateLeadStatus,
    deleteLead,
    addBooking,
    getStats
  };

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  );
};

export default DataContext;
