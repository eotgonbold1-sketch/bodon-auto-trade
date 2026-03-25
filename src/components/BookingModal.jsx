import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Phone, Mail, Calendar, Car } from 'lucide-react';
import { useData } from '../contexts/DataContext';
import { useToast } from './Toast';

const BookingModal = ({ isOpen, onClose, vehicleName = '' }) => {
  const { addLead } = useData();
  const { showToast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    preferredModel: vehicleName || 'Tank 300',
    preferredDate: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    console.log('Test Drive form submitted:', formData);
    
    // Simulate API call
    setTimeout(() => {
      // Create new lead entry
      const newLead = {
        name: formData.name,
        phone: formData.phone,
        email: formData.email,
        selectedModel: formData.preferredModel,
        date: formData.preferredDate,
        message: formData.message,
        type: 'test_drive'
      };
      
      addLead(newLead);
      showToast('Тест драйвын хүсэлт амжилттай илгээгдлээ!', 'success');
      
      // Reset form
      setFormData({
        name: '',
        phone: '',
        email: '',
        preferredModel: vehicleName || 'Tank 300',
        preferredDate: '',
        message: ''
      });
      
      setIsSubmitting(false);
      onClose();
    }, 1500);
  };

  const tankModels = [
    'Tank 300',
    'Tank 400', 
    'Tank 500',
    'Tank 700',
    'Custom Specification'
  ];

  const modalVariants = {
    hidden: { 
      opacity: 0,
      scale: 0.9,
      y: 20
    },
    visible: { 
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        duration: 0.3,
        ease: "easeOut"
      }
    },
    exit: { 
      opacity: 0,
      scale: 0.9,
      y: 20,
      transition: {
        duration: 0.2,
        ease: "easeIn"
      }
    }
  };

  const backdropVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
    exit: { opacity: 0 }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            variants={backdropVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="absolute inset-0 bg-obsidian/90 backdrop-blur-xl"
            onClick={onClose}
          />

          {/* Modal Content */}
          <motion.div
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="relative w-full max-w-2xl bg-gradient-to-br from-obsidian to-charcoal rounded-3xl border border-gold/20 shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="relative p-8 border-b border-white/10">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-gold to-amber rounded-xl flex items-center justify-center">
                    <Car className="text-black" size={24} />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-white">Book Test Drive</h2>
                    <p className="text-gray-400">Experience luxury performance firsthand</p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    console.log('Modal close button clicked');
                    onClose();
                  }}
                  className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
                >
                  <X className="text-white" size={20} />
                </button>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Name */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-gold/50 focus:outline-none focus:ring-2 focus:ring-gold/20 transition-all"
                    placeholder="John Doe"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Phone Number *
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-gold/50 focus:outline-none focus:ring-2 focus:ring-gold/20 transition-all"
                      placeholder="+1 (234) 567-890"
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Email Address *
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-gold/50 focus:outline-none focus:ring-2 focus:ring-gold/20 transition-all"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                {/* Preferred Model */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Preferred Tank Model *
                  </label>
                  <select
                    name="preferredModel"
                    value={formData.preferredModel}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:border-gold/50 focus:outline-none focus:ring-2 focus:ring-gold/20 transition-all"
                  >
                    {tankModels.map(model => (
                      <option key={model} value={model} className="bg-obsidian">
                        {model}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Preferred Date */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Preferred Test Drive Date
                  </label>
                  <div className="relative">
                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input
                      type="date"
                      name="preferredDate"
                      value={formData.preferredDate}
                      onChange={handleInputChange}
                      className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:border-gold/50 focus:outline-none focus:ring-2 focus:ring-gold/20 transition-all"
                    />
                  </div>
                </div>

                {/* Message */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Additional Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={4}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-gold/50 focus:outline-none focus:ring-2 focus:ring-gold/20 transition-all resize-none"
                    placeholder="Tell us about your preferences..."
                  />
                </div>
              </div>

              {/* Submit Button */}
              <div className="mt-8 flex gap-4">
                <button
                  type="button"
                  onClick={() => {
                    console.log('Modal cancel button clicked');
                    onClose();
                  }}
                  className="flex-1 px-6 py-4 bg-white/10 border border-white/20 text-white font-semibold rounded-xl hover:bg-white/20 transition-all active:scale-95"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 px-6 py-4 bg-gradient-to-r from-gold to-amber text-black font-bold rounded-xl hover:brightness-110 transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'Booking...' : 'Confirm Booking'}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default BookingModal;
