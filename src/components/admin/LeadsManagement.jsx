import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, Search, Filter, CheckCircle, XCircle, Clock, Car, Trash2 } from 'lucide-react';
import { useData } from '../../contexts/DataContext';
import { useToast } from '../Toast';

const LeadsManagement = () => {
  const { leads, updateLeadStatus, deleteLead } = useData();
  const { showToast } = useToast();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  // Use real leads data from context, fall back to mock data if empty
  const leadsData = leads.length > 0 ? leads : [
    {
      id: 1,
      customerName: 'John Anderson',
      phone: '+1 (234) 567-8901',
      email: 'john.anderson@email.com',
      requestedCar: 'Tank 500',
      status: 'pending',
      requestDate: '2024-03-20',
      preferredDate: '2024-03-25',
      message: 'Looking for a family-friendly luxury SUV with off-road capabilities.'
    },
    {
      id: 2,
      customerName: 'Sarah Mitchell',
      phone: '+1 (234) 567-8902',
      email: 'sarah.mitchell@email.com',
      requestedCar: 'Tank 300',
      status: 'confirmed',
      requestDate: '2024-03-19',
      preferredDate: '2024-03-24',
      message: 'Interested in the tuned edition for weekend adventures.'
    },
    {
      id: 3,
      customerName: 'Michael Chen',
      phone: '+1 (234) 567-8903',
      email: 'michael.chen@email.com',
      requestedCar: 'Tank 700',
      status: 'completed',
      requestDate: '2024-03-18',
      preferredDate: '2024-03-22',
      message: 'Want to experience the V8 performance before making a purchase decision.'
    },
    {
      id: 4,
      customerName: 'Emma Thompson',
      phone: '+1 (234) 567-8904',
      email: 'emma.thompson@email.com',
      requestedCar: 'Tank 400',
      status: 'pending',
      requestDate: '2024-03-20',
      preferredDate: '2024-03-26',
      message: 'Need a vehicle that combines luxury with practical daily use.'
    },
    {
      id: 5,
      customerName: 'David Rodriguez',
      phone: '+1 (234) 567-8905',
      email: 'david.rodriguez@email.com',
      requestedCar: 'Tank 500',
      status: 'cancelled',
      requestDate: '2024-03-17',
      preferredDate: '2024-03-21',
      message: 'Work schedule changed, need to reschedule.'
    },
    {
      id: 6,
      customerName: 'Lisa Wang',
      phone: '+1 (234) 567-8906',
      email: 'lisa.wang@email.com',
      requestedCar: 'Tank 300',
      status: 'confirmed',
      requestDate: '2024-03-21',
      preferredDate: '2024-03-28',
      message: 'First-time luxury SUV buyer, excited to test drive.'
    },
    {
      id: 7,
      customerName: 'James Miller',
      phone: '+1 (234) 567-8907',
      email: 'james.miller@email.com',
      requestedCar: 'Tank 700',
      status: 'pending',
      requestDate: '2024-03-22',
      preferredDate: '2024-03-30',
      message: 'Comparing with other luxury brands before final decision.'
    },
    {
      id: 8,
      customerName: 'Sophie Davis',
      phone: '+1 (234) 567-8908',
      email: 'sophie.davis@email.com',
      requestedCar: 'Tank 400',
      status: 'completed',
      requestDate: '2024-03-15',
      preferredDate: '2024-03-20',
      message: 'Excellent test drive experience! Ready to purchase.'
    }
  ];

  const filteredLeads = leadsData.filter(lead => {
    const matchesSearch = (lead.name || lead.customerName || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (lead.selectedModel || lead.requestedCar || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (lead.email || '').toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || lead.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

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

  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending':
        return <Clock size={16} className="text-yellow-400" />;
      case 'confirmed':
        return <CheckCircle size={16} className="text-green-400" />;
      case 'completed':
        return <CheckCircle size={16} className="text-blue-400" />;
      case 'cancelled':
        return <XCircle size={16} className="text-red-400" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30';
      case 'confirmed':
        return 'bg-green-500/20 text-green-400 border border-green-500/30';
      case 'completed':
        return 'bg-blue-500/20 text-blue-400 border border-blue-500/30';
      case 'cancelled':
        return 'bg-red-500/20 text-red-400 border border-red-500/30';
      default:
        return 'bg-gray-500/20 text-gray-400 border border-gray-500/30';
    }
  };

  const handleStatusChange = (leadId, newStatus) => {
    console.log(`Status changed for lead ${leadId} to ${newStatus}`);
    updateLeadStatus(leadId, newStatus);
    showToast('Хүсэлтийн төлөв амжилттай шинэчлэгдлээ!', 'success');
  };

  const handleDelete = (leadId, leadName) => {
    if (window.confirm(`Та ${leadName} хүсэлтийг устгахдаа итгэлтэй байна уу?`)) {
      deleteLead(leadId);
      showToast('Хүсэлт амжилттай устгагдлаа!', 'success');
    }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Header */}
      <motion.div variants={itemVariants}>
        <h2 className="text-2xl font-bold text-white mb-1">Хэрэглэгчийн хүсэлт</h2>
        <p className="text-gray-400">Тест драйвийн захиалга ба хэрэглэгчийн асуулгыг удирдах</p>
      </motion.div>

      {/* Stats Cards */}
      <motion.div
        variants={itemVariants}
        className="grid grid-cols-1 md:grid-cols-4 gap-4"
      >
        {[
          { label: 'Нийт хүсэлт', value: leadsData.length, color: 'from-gold to-amber' },
          { label: 'Хүлээгдэж буй', value: leadsData.filter(l => l.status === 'pending').length, color: 'from-yellow-500 to-orange-600' },
          { label: 'Баталгаажсан', value: leadsData.filter(l => l.status === 'confirmed').length, color: 'from-green-500 to-emerald-600' },
          { label: 'Дууссан', value: leadsData.filter(l => l.status === 'completed').length, color: 'from-blue-500 to-indigo-600' },
        ].map((stat, index) => (
          <motion.div
            key={stat.label}
            variants={itemVariants}
            whileHover={{ y: -5 }}
            className={`bg-gradient-to-br ${stat.color} p-6 rounded-2xl`}
          >
            <p className="text-black/80 text-sm font-medium mb-1">{stat.label}</p>
            <p className="text-black text-3xl font-bold">{stat.value}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* Search and Filter */}
      <motion.div
        variants={itemVariants}
        className="flex flex-col sm:flex-row gap-4"
      >
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Хүсэлт хайх..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-gold/50 focus:outline-none focus:ring-2 focus:ring-gold/20 transition-all"
          />
        </div>
        <div className="relative">
          <Filter className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:border-gold/50 focus:outline-none focus:ring-2 focus:ring-gold/20 transition-all appearance-none cursor-pointer"
          >
            <option value="all" className="bg-obsidian">Бүх төлөв</option>
            <option value="pending" className="bg-obsidian">Хүлээгдэж буй</option>
            <option value="confirmed" className="bg-obsidian">Баталгаажсан</option>
            <option value="completed" className="bg-obsidian">Дууссан</option>
            <option value="cancelled" className="bg-obsidian">Цуцлагдсан</option>
          </select>
        </div>
      </motion.div>

      {/* Leads Table */}
      <motion.div
        variants={itemVariants}
        className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm rounded-2xl border border-white/10 overflow-hidden"
      >
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10">
                <th className="text-left py-4 px-6 text-gray-400 font-semibold">Хэрэглэгч</th>
                <th className="text-left py-4 px-6 text-gray-400 font-semibold">Холбоо барих</th>
                <th className="text-left py-4 px-6 text-gray-400 font-semibold">Хүссэн машин</th>
                <th className="text-left py-4 px-6 text-gray-400 font-semibold">Огноо</th>
                <th className="text-left py-4 px-6 text-gray-400 font-semibold">Төлөв</th>
                <th className="text-left py-4 px-6 text-gray-400 font-semibold">Үйлдэл</th>
              </tr>
            </thead>
            <tbody>
              {filteredLeads.map((lead, index) => (
                <motion.tr
                  key={lead.id}
                  variants={itemVariants}
                  className="border-b border-white/5 hover:bg-white/5 transition-colors"
                >
                  <td className="py-4 px-6">
                    <div>
                      <p className="text-white font-semibold">{lead.name || lead.customerName}</p>
                      <p className="text-gray-400 text-sm">Захиалга №: #{lead.id.toString().padStart(4, '0')}</p>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-gray-300 text-sm">
                        <Phone size={14} />
                        {lead.phone}
                      </div>
                      <div className="flex items-center gap-2 text-gray-400 text-sm">
                        <Mail size={14} />
                        {lead.email}
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-2">
                      <Car size={16} className="text-gold" />
                      <span className="text-white">{lead.selectedModel || lead.requestedCar}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="space-y-1">
                      <p className="text-gray-300 text-sm">{lead.date || lead.preferredDate}</p>
                      <p className="text-gray-500 text-xs">Захиалсан: {lead.requestDate || lead.requestDate}</p>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-2">
                      {getStatusIcon(lead.status)}
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(lead.status)}`}>
                        {lead.status === 'pending' ? 'Хүлээгдэж буй' :
                         lead.status === 'confirmed' ? 'Баталгаажсан' :
                         lead.status === 'completed' ? 'Дууссан' :
                         lead.status === 'cancelled' ? 'Цуцлагдсан' :
                         lead.status.charAt(0).toUpperCase() + lead.status.slice(1)}
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-2">
                      <select
                        value={lead.status}
                        onChange={(e) => handleStatusChange(lead.id, e.target.value)}
                        className="px-3 py-1 bg-white/10 border border-white/20 rounded-lg text-white text-sm focus:border-gold/50 focus:outline-none transition-all cursor-pointer"
                      >
                        <option value="pending" className="bg-obsidian">Хүлээгдэж буй</option>
                        <option value="confirmed" className="bg-obsidian">Баталгаажсан</option>
                        <option value="completed" className="bg-obsidian">Дууссан</option>
                        <option value="cancelled" className="bg-obsidian">Цуцлагдсан</option>
                      </select>
                      <motion.button
                        onClick={() => handleDelete(lead.id, lead.name || lead.customerName)}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-2 text-red-400 hover:text-red-300 hover:bg-red-500/20 rounded-lg transition-all"
                        title="Устгах"
                      >
                        <Trash2 size={16} />
                      </motion.button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Table Footer */}
        <div className="p-4 border-t border-white/10 flex items-center justify-between">
          <p className="text-gray-400 text-sm">
            Нийт {filteredLeads.length} / {leadsData.length} хүсэлт харуулж байна
          </p>
          <div className="flex items-center gap-2">
            <button className="px-3 py-1 bg-white/10 text-gray-400 rounded-lg hover:bg-white/20 transition-colors">
              Өмнөх
            </button>
            <button className="px-3 py-1 bg-gold/20 text-gold rounded-lg">
              1
            </button>
            <button className="px-3 py-1 bg-white/10 text-gray-400 rounded-lg hover:bg-white/20 transition-colors">
              Дараах
            </button>
          </div>
        </div>
      </motion.div>

      {/* Recent Messages */}
      <motion.div
        variants={itemVariants}
        className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm rounded-2xl p-6 border border-white/10"
      >
        <h3 className="text-xl font-bold text-white mb-4">Сүүлийн захиалгууд</h3>
        <div className="space-y-4">
          {filteredLeads.slice(0, 3).map((lead) => (
            <div key={lead.id} className="p-4 bg-white/5 rounded-xl border border-white/10">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <p className="text-white font-semibold">{lead.customerName}</p>
                  <p className="text-gray-400 text-sm">{lead.requestedCar} • {lead.preferredDate}</p>
                </div>
                <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(lead.status)}`}>
                  {lead.status}
                </span>
              </div>
              <p className="text-gray-300 text-sm leading-relaxed">{lead.message}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default LeadsManagement;
