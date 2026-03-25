import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Phone, Search, CheckCircle, Clock, XCircle, Car, Calendar } from 'lucide-react';
import { useData } from '../contexts/DataContext';
import { useToast } from './Toast';

const RequestStatusModal = ({ isOpen, onClose }) => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [foundRequest, setFoundRequest] = useState(null);
  
  const { leads } = useData();
  const { showToast } = useToast();

  const handleSearch = () => {
    if (!phoneNumber.trim()) {
      showToast('Утасны дугаараа оруулна уу!', 'error');
      return;
    }

    setIsSearching(true);
    
    // Simulate search delay for better UX
    setTimeout(() => {
      const request = leads.find(lead => 
        lead.phone === phoneNumber.trim() && lead.type === 'test_drive'
      );
      
      setFoundRequest(request);
      setIsSearching(false);
      
      if (request) {
        showToast('Хүсэлт олдлоо!', 'success');
      } else {
        showToast('Хүсэлт олдсонгүй', 'error');
      }
    }, 1000);
  };

  const handleInputChange = (e) => {
    setPhoneNumber(e.target.value);
    if (foundRequest) {
      setFoundRequest(null); // Clear previous results when input changes
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending':
        return <Clock size={20} className="text-yellow-400" />;
      case 'confirmed':
        return <CheckCircle size={20} className="text-green-400" />;
      case 'completed':
        return <CheckCircle size={20} className="text-blue-400" />;
      case 'cancelled':
        return <XCircle size={20} className="text-red-400" />;
      default:
        return <Clock size={20} className="text-gray-400" />;
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'pending':
        return 'Хүлээгдэж буй';
      case 'confirmed':
        return 'Баталгаажсан';
      case 'completed':
        return 'Дууссан';
      case 'cancelled':
        return 'Цуцлагдсан';
      default:
        return 'Тодорхойгүй';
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

  const modalVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 }
  };

  const contentVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 50 },
    visible: { opacity: 1, scale: 1, y: 0 }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        initial="hidden"
        animate="visible"
        exit="hidden"
        variants={modalVariants}
      >
        {/* Backdrop */}
        <motion.div
          className="absolute inset-0 bg-obsidian/80 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={onClose}
        />

        {/* Modal Content */}
        <motion.div
          variants={contentVariants}
          className="relative bg-gradient-to-br from-charcoal to-obsidian rounded-2xl border border-gold/30 max-w-lg w-full max-h-[90vh] overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-gold to-amber rounded-xl flex items-center justify-center">
                <Search size={20} className="text-black" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">Хүсэлт шалгах</h2>
                <p className="text-gray-400 text-sm">Тест драйвын хүсэлтээ шалгана уу</p>
              </div>
            </div>
            <motion.button
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-gold transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <X size={24} />
            </motion.button>
          </div>

          {/* Search Form */}
          <div className="p-6 space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Утасны дугаар
              </label>
              <div className="relative">
                <Phone size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="tel"
                  value={phoneNumber}
                  onChange={handleInputChange}
                  onKeyPress={handleKeyPress}
                  className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-500 focus:border-gold/50 focus:outline-none focus:ring-2 focus:ring-gold/20 transition-all"
                  placeholder="+1 (234) 567-8901"
                  disabled={isSearching}
                />
              </div>
            </div>

            <motion.button
              onClick={handleSearch}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-3 bg-gradient-to-r from-gold to-amber text-black font-bold rounded-lg hover:brightness-110 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={isSearching || !phoneNumber.trim()}
            >
              {isSearching ? (
                <>
                  <motion.div
                    className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  />
                  Хайж байна...
                </>
              ) : (
                <>
                  <Search size={18} />
                  Хүсэлт шалгах
                </>
              )}
            </motion.button>

            {/* Results */}
            <AnimatePresence mode="wait">
              {foundRequest && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="space-y-4"
                >
                  <div className="p-4 bg-gold/10 border border-gold/30 rounded-xl">
                    <h3 className="text-gold font-semibold mb-3 flex items-center gap-2">
                      <CheckCircle size={18} />
                      Хүсэлт олдлоо
                    </h3>
                    
                    <div className="space-y-3">
                      <div>
                        <p className="text-gray-400 text-sm">Нэр</p>
                        <p className="text-white font-medium">{foundRequest.name}</p>
                      </div>
                      
                      <div>
                        <p className="text-gray-400 text-sm">Холбоо барих утас</p>
                        <p className="text-white font-medium">{foundRequest.phone}</p>
                      </div>
                      
                      <div>
                        <p className="text-gray-400 text-sm">Сонгосон загвар</p>
                        <div className="flex items-center gap-2">
                          <Car size={16} className="text-gold" />
                          <p className="text-white font-medium">{foundRequest.selectedModel}</p>
                        </div>
                      </div>
                      
                      <div>
                        <p className="text-gray-400 text-sm">Огноо</p>
                        <div className="flex items-center gap-2">
                          <Calendar size={16} className="text-gold" />
                          <p className="text-white font-medium">{foundRequest.date}</p>
                        </div>
                      </div>
                      
                      <div>
                        <p className="text-gray-400 text-sm">Төлөв</p>
                        <div className="flex items-center gap-2 mt-1">
                          {getStatusIcon(foundRequest.status)}
                          <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(foundRequest.status)}`}>
                            {getStatusText(foundRequest.status)}
                          </span>
                        </div>
                      </div>
                      
                      <div className="pt-3 border-t border-white/10">
                        <p className="text-gold text-sm font-medium">
                          Таны хүсэлт {getStatusText(foundRequest.status)} байна
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {!foundRequest && phoneNumber && !isSearching && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="p-4 bg-red-500/10 border border-red-500/30 rounded-xl"
                >
                  <div className="flex items-center gap-3">
                    <XCircle size={20} className="text-red-400" />
                    <div>
                      <h3 className="text-red-400 font-semibold">Хүсэлт олдсонгүй</h3>
                      <p className="text-gray-400 text-sm mt-1">
                        Энэ утасны дугаартай хүсэлт олдсонгүй. Дугаараа шалгаад дахин оролдоно уу.
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Bottom Gradient */}
          <div className="h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default RequestStatusModal;
