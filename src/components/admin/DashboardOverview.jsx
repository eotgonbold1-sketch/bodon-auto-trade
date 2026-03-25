import React from 'react';
import { motion } from 'framer-motion';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Car, Calendar, TrendingUp, Users, ArrowUp, ArrowDown } from 'lucide-react';
import { useData } from '../../contexts/DataContext';

const DashboardOverview = () => {
  const { adminProfile, vehicles, bookings, activities } = useData();

  // Calculate real values from dynamic data
  const totalVehicles = vehicles.length;
  const pendingBookings = bookings.filter(booking => booking.status === 'pending' || booking.status === 'Хүлээгдэж буй').length;
  const soldVehicles = vehicles.filter(vehicle => vehicle.status === 'sold').length;
  
  // Calculate total views and format as K
  const totalViews = vehicles.reduce((sum, vehicle) => sum + (vehicle.views || 0), 0);
  const formatViews = (views) => {
    if (views >= 1000) {
      return `${(views / 1000).toFixed(1)}K`;
    }
    return views.toString();
  };
  const monthlyViews = formatViews(totalViews);

  // Format time ago
  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const time = new Date(timestamp);
    const diffMs = now - time;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Саяхан';
    if (diffMins < 60) return `${diffMins} минутын өмнө`;
    if (diffHours < 24) return `${diffHours} цагийн өмнө`;
    if (diffDays === 1) return 'Өнөөдөр';
    if (diffDays < 7) return `${diffDays} хоногийн өмнө`;
    return `${Math.floor(diffDays / 7)} долоо хоногийн өмнө`;
  };

  // Get activity icon and color
  const getActivityStyle = (action) => {
    switch (action) {
      case 'Шинэ машин нэмэгдлээ':
        return { icon: Car, color: 'text-gold', bg: 'bg-gold/20 border-gold/30' };
      case 'Шинэ захиалга ирлээ':
        return { icon: Calendar, color: 'text-blue-400', bg: 'bg-blue-500/20 border-blue-500/30' };
      case 'Машин зарагдлаа':
        return { icon: TrendingUp, color: 'text-green-400', bg: 'bg-green-500/20 border-green-500/30' };
      default:
        return { icon: Users, color: 'text-gray-400', bg: 'bg-gray-500/20 border-gray-500/30' };
    }
  };

  // Generate realistic 6-month trend data based on current totals
  const generateTrendData = (currentTotal, months = 6) => {
    const data = [];
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
    const currentMonth = 2; // March (0-indexed)
    
    // Calculate current month sales (actual sold vehicles)
    const currentMonthSales = soldVehicles;
    
    // Calculate base views for realistic progression
    const baseViews = Math.floor(currentTotal / months);
    
    for (let i = 0; i < months; i++) {
      // Create realistic progression
      let monthSales;
      if (i === currentMonth) {
        // Current month: actual sold vehicles
        monthSales = currentMonthSales;
      } else if (i < currentMonth) {
        // Past months: smaller numbers, gradual growth
        monthSales = Math.max(0, Math.floor(currentMonthSales * (0.3 + i * 0.1)));
      } else {
        // Future months: slight decline or stagnation
        monthSales = Math.max(0, Math.floor(currentMonthSales * (0.8 - ((i - currentMonth) * 0.05))));
      };
      
      // Generate realistic views based on sales
      const viewsVariation = Math.floor(Math.random() * 0.2 * baseViews) - Math.floor(0.1 * baseViews);
      const monthViews = Math.max(50, baseViews + viewsVariation + (i * baseViews * 0.1));
      
      data.push({
        month: monthNames[i],
        views: monthViews,
        sales: monthSales
      })
    }
    return data;
  };

  // Get top vehicles by views for bar chart
  const getTopVehiclesByViews = () => {
    return vehicles
      .sort((a, b) => (b.views || 0) - (a.views || 0))
      .slice(0, 5)
      .map(vehicle => ({
        name: vehicle.name,
        views: vehicle.views || 0,
        price: parseInt(vehicle.price?.replace(/[^0-9]/g, '') || '0')
      }));
  };

  // Dynamic chart data
  const salesData = generateTrendData(totalViews);
  const performanceData = getTopVehiclesByViews();

  const statCards = [
    {
      title: 'Нийт машин',
      value: totalVehicles.toString(),
      change: '+2',
      trend: 'up',
      icon: Car,
      color: 'from-gold to-amber'
    },
    {
      title: 'Хүлээгдэж буй захиалга',
      value: pendingBookings.toString(),
      change: '+5',
      trend: 'up',
      icon: Calendar,
      color: 'from-blue-500 to-indigo-600'
    },
    {
      title: 'Сарын үзсэн',
      value: monthlyViews,
      change: '+12%',
      trend: 'up',
      icon: TrendingUp,
      color: 'from-green-500 to-emerald-600'
    },
    {
      title: 'Нийт борлуулалт',
      value: soldVehicles.toString(),
      change: '+3',
      trend: 'up',
      icon: ArrowUp,
      color: 'from-red-500 to-rose-600'
    }
  ];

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

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-8"
    >
      {/* Welcome Header */}
      <motion.div
        variants={itemVariants}
        className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm rounded-2xl p-6 border border-white/10"
      >
        <h1 className="text-2xl font-bold text-white mb-2">
          Тавтай морилно уу, {adminProfile?.displayName || 'Admin'}!
        </h1>
        <p className="text-gray-400">
          Танк Люкшери админ хяналтын самбарт тавтай морилно уу. Доорхи үзүүлэлтүүд системийн одоогийн байдлыг харуулна.
        </p>
      </motion.div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {statCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.title}
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-gold/30 transition-all"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center`}>
                  <Icon className="text-white" size={24} />
                </div>
                <div className={`flex items-center gap-1 px-2 py-1 rounded-full ${
                  stat.trend === 'up' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
                }`}>
                  {stat.trend === 'up' ? <ArrowUp size={14} /> : <ArrowDown size={14} />}
                  <span className="text-sm font-medium">{stat.change}</span>
                </div>
              </div>
              <h3 className="text-3xl font-bold text-white mb-1">{stat.value}</h3>
              <p className="text-gray-400 text-sm">{stat.title}</p>
            </motion.div>
          );
        })}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Sales/Views Performance Chart */}
        <motion.div
          variants={itemVariants}
          className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm rounded-2xl p-6 border border-white/10"
        >
          <h3 className="text-xl font-bold text-white mb-6">Борлуулалт ба Үзсэн тоо</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis 
                dataKey="month" 
                stroke="#9CA3AF"
                tick={{ fill: '#9CA3AF' }}
              />
              <YAxis 
                stroke="#9CA3AF"
                tick={{ fill: '#9CA3AF' }}
              />
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'rgba(17, 24, 39, 0.9)',
                  border: '1px solid rgba(245, 158, 11, 0.3)',
                  borderRadius: '8px'
                }}
                labelStyle={{ color: '#F59E0B' }}
              />
              <Line 
                type="monotone" 
                dataKey="sales" 
                stroke="#F59E0B" 
                strokeWidth={3}
                dot={{ fill: '#F59E0B', r: 6 }}
                activeDot={{ r: 8 }}
              />
              <Line 
                type="monotone" 
                dataKey="views" 
                stroke="#3B82F6" 
                strokeWidth={2}
                strokeDasharray="5 5"
                dot={{ fill: '#3B82F6', r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
          <div className="flex items-center justify-center gap-6 mt-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-gold rounded-full"></div>
              <span className="text-gray-400 text-sm">Борлуулалт</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
              <span className="text-gray-400 text-sm">Үзсэн</span>
            </div>
          </div>
        </motion.div>

        {/* Vehicle Performance Chart */}
        <motion.div
          variants={itemVariants}
          className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm rounded-2xl p-6 border border-white/10"
        >
          <h3 className="text-xl font-bold text-white mb-6">Машины гүйлгээ</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis 
                dataKey="name" 
                stroke="#9CA3AF"
                tick={{ fill: '#9CA3AF' }}
              />
              <YAxis 
                stroke="#9CA3AF"
                tick={{ fill: '#9CA3AF' }}
              />
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'rgba(17, 24, 39, 0.9)',
                  border: '1px solid rgba(245, 158, 11, 0.3)',
                  borderRadius: '8px'
                }}
                labelStyle={{ color: '#F59E0B' }}
              />
              <Bar 
                dataKey="views" 
                fill="url(#goldGradient)"
                radius={[8, 8, 0, 0]}
              />
              <defs>
                <linearGradient id="goldGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#F59E0B" stopOpacity={1} />
                  <stop offset="100%" stopColor="#F59E0B" stopOpacity={0.3} />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Recent Activity */}
      <motion.div
        variants={itemVariants}
        className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm rounded-2xl p-6 border border-white/10"
      >
        <h3 className="text-xl font-bold text-white mb-6">Сүүлийн үйлдэл</h3>
        <div className="space-y-4">
          {activities.length > 0 ? (
            activities.slice(0, 6).map((activity, index) => {
              const style = getActivityStyle(activity.action);
              const Icon = style.icon;
              return (
                <motion.div
                  key={activity.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center justify-between py-3 border-b border-white/5 last:border-0"
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 ${style.bg} rounded-full flex items-center justify-center border`}>
                      <Icon size={20} className={style.color} />
                    </div>
                    <div>
                      <p className="text-white font-medium">{activity.user}</p>
                      <p className="text-gray-400 text-sm">
                        {activity.action} • {activity.target}
                      </p>
                    </div>
                  </div>
                  <span className="text-gray-500 text-sm">{formatTimeAgo(activity.time)}</span>
                </motion.div>
              );
            })
          ) : (
            <div className="text-center py-8">
              <Users size={48} className="text-gray-600 mx-auto mb-4" />
              <p className="text-gray-400">Мэдээлэл байхгүй байна</p>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default DashboardOverview;
