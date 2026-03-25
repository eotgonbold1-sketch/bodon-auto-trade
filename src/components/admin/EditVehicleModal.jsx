import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Car, DollarSign, Image, Tag, Zap, Wrench, Save, TrendingUp, Gauge, Shield, Settings } from 'lucide-react';
import { useData } from '../../contexts/DataContext';
import { useToast } from '../Toast';

const EditVehicleModal = ({ isOpen, onClose, vehicle }) => {
  const { updateVehicle } = useData();
  const { showToast } = useToast();
  const [formData, setFormData] = useState({
    id: vehicle?.id || '',
    name: vehicle?.name || '',
    model: vehicle?.model || '',
    edition: vehicle?.edition || '',
    price: vehicle?.price || '',
    imageUrl: vehicle?.imageUrl || '',
    status: vehicle?.status || 'available',
    horsepower: vehicle?.horsepower || '',
    torque: vehicle?.torque || '',
    acceleration: vehicle?.acceleration || '',
    topSpeed: vehicle?.topSpeed || '',
    engine: vehicle?.engine || '',
    suspension: vehicle?.suspension || '',
    safetyPackage: vehicle?.safetyPackage || '',
    features: Array.isArray(vehicle?.features) ? vehicle.features.join('\n') : (vehicle?.features || '')
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Updating vehicle:', formData);
    
    const updatedVehicle = {
      ...formData,
      specs: {
        horsepower: formData.horsepower ? `${formData.horsepower} hp` : '450 HP',
        torque: formData.torque ? `${formData.torque} Nm` : '600 Nm',
        acceleration: formData.acceleration || '0-60 in 5.5s',
        topSpeed: formData.topSpeed || '155 mph',
        engine: formData.engine || '3.0L Turbo V6',
        suspension: formData.suspension || 'Adaptive Air Suspension'
      },
      features: formData.features ? formData.features.split('\n').filter(f => f.trim()) : ['Premium Audio', 'Leather Seats', 'Advanced Safety'],
      views: vehicle?.views || Math.floor(Math.random() * 250) + 50, // Preserve existing views or assign random
      image: formData.imageUrl || 'https://images.unsplash.com/photo-1542362567-b07e5e58a374?w=800&h=600&fit=crop',
      heroImage: formData.imageUrl || 'https://images.unsplash.com/photo-1542362567-b07e5e58a374?w=1920&h=1080&fit=crop'
    };

    updateVehicle(formData.id, updatedVehicle);
    showToast('Мэдээлэл амжилттай шинэчлэгдлээ', 'success');
    onClose();
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence mode="wait">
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
          onClick={onClose}
        />

        {/* Modal Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 50 }}
          className="relative bg-gradient-to-br from-charcoal to-obsidian rounded-2xl border border-white/20 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-gold to-amber rounded-xl flex items-center justify-center">
                <Car size={20} className="text-black" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">Машины мэдээлэл засах</h2>
                <p className="text-gray-400 text-sm">Машины мэдээллийг шинэчлэх</p>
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

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            {/* Name Field */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Машины нэр
              </label>
              <div className="relative">
                <Tag size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-500 focus:border-gold/50 focus:outline-none focus:ring-2 focus:ring-gold/20 transition-all"
                  placeholder="Tank 300"
                />
              </div>
            </div>

            {/* Model Field */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Загвар / Хувилбар
              </label>
              <div className="relative">
                <Tag size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  required
                  value={formData.model}
                  onChange={(e) => handleInputChange('model', e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-500 focus:border-gold/50 focus:outline-none focus:ring-2 focus:ring-gold/20 transition-all"
                  placeholder="Tank 300"
                />
              </div>
            </div>

            {/* Edition Field */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Хувилбар
              </label>
              <div className="relative">
                <Tag size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  required
                  value={formData.edition}
                  onChange={(e) => handleInputChange('edition', e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-500 focus:border-gold/50 focus:outline-none focus:ring-2 focus:ring-gold/20 transition-all"
                  placeholder="Luxury Edition"
                />
              </div>
            </div>

            {/* Price Field */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Үнэ
              </label>
              <div className="relative">
                <DollarSign size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  required
                  value={formData.price}
                  onChange={(e) => handleInputChange('price', e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-500 focus:border-gold/50 focus:outline-none focus:ring-2 focus:ring-gold/20 transition-all"
                  placeholder="₮95,000,000"
                />
              </div>
            </div>

            {/* Horsepower Field */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Морины хүч (HP)
              </label>
              <div className="relative">
                <Zap size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="number"
                  value={formData.horsepower}
                  onChange={(e) => handleInputChange('horsepower', e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-500 focus:border-gold/50 focus:outline-none focus:ring-2 focus:ring-gold/20 transition-all"
                  placeholder="500"
                />
              </div>
            </div>

            {/* Torque Field */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Мушгих хүч (Torque)
              </label>
              <div className="relative">
                <Wrench size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="number"
                  value={formData.torque}
                  onChange={(e) => handleInputChange('torque', e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-500 focus:border-gold/50 focus:outline-none focus:ring-2 focus:ring-gold/20 transition-all"
                  placeholder="700"
                />
              </div>
            </div>

            {/* Acceleration Field */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Хурдатгал (0-60 mph)
              </label>
              <div className="relative">
                <TrendingUp size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  value={formData.acceleration || ''}
                  onChange={(e) => handleInputChange('acceleration', e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-500 focus:border-gold/50 focus:outline-none focus:ring-2 focus:ring-gold/20 transition-all"
                  placeholder="5.5s"
                />
              </div>
            </div>

            {/* Top Speed Field */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Дээд хурд (Top Speed)
              </label>
              <div className="relative">
                <Gauge size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  value={formData.topSpeed || ''}
                  onChange={(e) => handleInputChange('topSpeed', e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-500 focus:border-gold/50 focus:outline-none focus:ring-2 focus:ring-gold/20 transition-all"
                  placeholder="155 mph"
                />
              </div>
            </div>

            {/* Engine Field */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Хөдөлгүүр (Engine)
              </label>
              <div className="relative">
                <Settings size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  value={formData.engine || ''}
                  onChange={(e) => handleInputChange('engine', e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-500 focus:border-gold/50 focus:outline-none focus:ring-2 focus:ring-gold/20 transition-all"
                  placeholder="3.0L Turbo V6"
                />
              </div>
            </div>

            {/* Suspension Field */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Суналт (Suspension)
              </label>
              <div className="relative">
                <Zap size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  value={formData.suspension || ''}
                  onChange={(e) => handleInputChange('suspension', e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-500 focus:border-gold/50 focus:outline-none focus:ring-2 focus:ring-gold/20 transition-all"
                  placeholder="Adaptive Air Suspension"
                />
              </div>
            </div>

            {/* Safety Package Field */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Аюулгүй байдал (Safety Package)
              </label>
              <div className="relative">
                <Shield size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  value={formData.safetyPackage || ''}
                  onChange={(e) => handleInputChange('safetyPackage', e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-500 focus:border-gold/50 focus:outline-none focus:ring-2 focus:ring-gold/20 transition-all"
                  placeholder="Advanced Safety Package"
                />
              </div>
            </div>

            {/* Status Field */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Машины төлөв
              </label>
              <select
                value={formData.status}
                onChange={(e) => handleInputChange('status', e.target.value)}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:border-gold/50 focus:outline-none focus:ring-2 focus:ring-gold/20 transition-all"
              >
                <option value="available">Бэлэн байна</option>
                <option value="sold">Зарсан</option>
              </select>
            </div>

            {/* Image URL Field */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Зурагны URL
              </label>
              <div className="relative">
                <Image size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="url"
                  value={formData.imageUrl}
                  onChange={(e) => handleInputChange('imageUrl', e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-500 focus:border-gold/50 focus:outline-none focus:ring-2 focus:ring-gold/20 transition-all"
                  placeholder="https://images.unsplash.com/photo-..."
                />
              </div>
            </div>

            {/* Features Field */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Нэмэлт тоноглол & Тайлбар
              </label>
              <textarea
                value={formData.features}
                onChange={(e) => handleInputChange('features', e.target.value)}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-500 focus:border-gold/50 focus:outline-none focus:ring-2 focus:ring-gold/20 transition-all resize-none"
                placeholder="Нэмэлт тоноглол болон тайлбараа энд оруулна уу...\n• Premium Audio System\n• Leather Interior\n• Advanced Safety Features"
                rows={4}
              />
            </div>

            {/* Form Actions */}
            <div className="flex gap-4 pt-4">
              <motion.button
                type="button"
                onClick={onClose}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex-1 px-6 py-3 bg-white/10 border border-white/20 text-white font-semibold rounded-lg hover:bg-white/20 transition-all"
              >
                Цуцлах
              </motion.button>
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex-1 px-6 py-3 bg-gradient-to-r from-gold to-amber text-black font-bold rounded-lg hover:brightness-110 transition-all flex items-center justify-center gap-2"
              >
                <Save size={18} />
                Хадгалах
              </motion.button>
            </div>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default EditVehicleModal;
