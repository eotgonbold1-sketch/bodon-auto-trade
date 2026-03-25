import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Edit2, Trash2, Search, Filter, Check } from 'lucide-react';
import { useData } from '../../contexts/DataContext';
import { useToast } from '../Toast';
import EditVehicleModal from './EditVehicleModal';

const InventoryManagement = ({ onAddVehicle }) => {
  const { vehicles: dynamicVehicles, deleteVehicle, updateVehicle } = useData();
  const { showToast } = useToast();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingVehicle, setEditingVehicle] = useState(null);
  
  // Use dynamic vehicles from context, fall back to static vehicles
  const inventoryData = dynamicVehicles.length > 0 ? dynamicVehicles : [
    {
      id: 'tank-300',
      name: 'Tank 300',
      model: 'Tank 300',
      edition: 'Luxury Edition',
      image: 'https://images.unsplash.com/photo-1542362567-b07e5e58a374?w=800&h=600&fit=crop',
      specs: {
        horsepower: '450 HP',
        torque: '600 lb-ft',
        acceleration: '0-60 in 5.5s',
        topSpeed: '155 mph',
        engine: '3.0L Turbo V6',
        suspension: 'Adaptive Air Suspension'
      },
      features: ['Premium Audio', 'Leather Seats', 'Panoramic Roof', 'Advanced Safety'],
      price: '$95,000',
      status: 'available',
      dateAdded: '2024-01-15',
      lastModified: '2024-03-20'
    },
    {
      id: 'tank-400',
      name: 'Tank 400',
      model: 'Tank 400',
      edition: 'Off-road Edition',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop',
      specs: {
        horsepower: '520 HP',
        torque: '700 lb-ft',
        acceleration: '0-60 in 4.8s',
        topSpeed: '165 mph',
        engine: '3.5L EcoBoost V6',
        suspension: 'Heavy-Duty Off-Road'
      },
      features: ['All-Terrain Tires', 'Winch', 'Skid Plates', 'Lift Kit'],
      price: '$110,000',
      status: 'available',
      dateAdded: '2024-01-15',
      lastModified: '2024-03-20'
    },
    {
      id: 'tank-500',
      name: 'Tank 500',
      model: 'Tank 500',
      edition: 'VIP Edition',
      image: 'https://images.unsplash.com/photo-1553413269-713522c5bf27?w=800&h=600&fit=crop',
      specs: {
        horsepower: '580 HP',
        torque: '800 lb-ft',
        acceleration: '0-60 in 4.2s',
        topSpeed: '175 mph',
        engine: '4.0L Twin-Turbo V8',
        suspension: 'Magnetic Ride Control'
      },
      features: ['Premium Audio', 'Moonroof', 'Leather Interior', 'Advanced Safety'],
      price: '$135,000',
      status: 'available',
      dateAdded: '2024-01-15',
      lastModified: '2024-03-20'
    },
    {
      id: 'tank-700',
      name: 'Tank 700',
      model: 'Tank 700',
      edition: 'Premium Edition',
      image: 'https://images.unsplash.com/photo-1617654112368-307921296efa?w=800&h=600&fit=crop',
      specs: {
        horsepower: '650 HP',
        torque: '900 lb-ft',
        acceleration: '0-60 in 3.8s',
        topSpeed: '185 mph',
        engine: '5.0L Supercharged V8',
        suspension: 'Active Air Suspension'
      },
      features: ['Carbon Fiber Trim', 'Performance Exhaust', 'Track Mode', 'Launch Control'],
      price: '$165,000',
      status: 'available',
      dateAdded: '2024-01-15',
      lastModified: '2024-03-20'
    },
    {
      id: 'tank-300-sport',
      name: 'Tank 300 Sport',
      model: 'Tank 300',
      edition: 'Sport Edition',
      image: 'https://images.unsplash.com/photo-1542362567-b07e5e58a374?w=800&h=600&fit=crop',
      heroImage: 'https://images.unsplash.com/photo-1542362567-b07e5e58a374?w=1920&h=1080&fit=crop',
      specs: {
        horsepower: '480 HP',
        torque: '650 lb-ft',
        acceleration: '0-60 in 4.8s',
        topSpeed: '165 mph',
        engine: '3.0L Turbo V6',
        suspension: 'Adaptive Air Suspension'
      },
      features: ['Sport Exhaust', 'Track Mode', 'Carbon Fiber Trim', 'Performance Seats'],
      price: '$85,000',
      status: 'available',
      dateAdded: '2024-02-10',
      lastModified: '2024-03-22'
    },
    {
      id: 'tank-500-ultimate',
      name: 'Tank 500 Ultimate',
      model: 'Tank 500',
      edition: 'Ultimate Edition',
      image: 'https://images.unsplash.com/photo-1553413269-713522c5bf27?w=800&h=600&fit=crop',
      heroImage: 'https://images.unsplash.com/photo-1553413269-713522c5bf27?w=1920&h=1080&fit=crop',
      specs: {
        horsepower: '620 HP',
        torque: '850 lb-ft',
        acceleration: '0-60 in 3.6s',
        topSpeed: '185 mph',
        engine: '4.0L Twin-Turbo V8',
        suspension: 'Magnetic Ride Control'
      },
      features: ['Premium Audio', 'Moonroof', 'Leather Interior', 'Advanced Safety'],
      price: '$125,000',
      status: 'sold',
      dateAdded: '2024-01-20',
      lastModified: '2024-03-18'
    },
    {
      id: 'tank-700-electric',
      name: 'Tank 700 Electric',
      model: 'Tank 700',
      edition: 'Electric Prototype',
      image: 'https://images.unsplash.com/photo-1617654112368-307921296efa?w=800&h=600&fit=crop',
      heroImage: 'https://images.unsplash.com/photo-1617654112368-307921296efa?w=1920&h=1080&fit=crop',
      specs: {
        horsepower: '800 HP',
        torque: '1000 lb-ft',
        acceleration: '0-60 in 2.8s',
        topSpeed: '200 mph',
        engine: 'Dual Electric Motors',
        suspension: 'Active Air Suspension'
      },
      features: ['Fast Charging', 'Autopilot', 'Digital Dashboard', 'Sound System'],
      price: '$180,000',
      status: 'available',
      dateAdded: '2024-03-01',
      lastModified: '2024-03-25'
    },
    {
      id: 'tank-400-offroad',
      name: 'Tank 400 Off-Road',
      model: 'Tank 400',
      edition: 'Off-Road Package',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop',
      heroImage: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920&h=1080&fit=crop',
      specs: {
        horsepower: '420 HP',
        torque: '580 lb-ft',
        acceleration: '0-60 in 5.2s',
        topSpeed: '155 mph',
        engine: '3.5L EcoBoost V6',
        suspension: 'Heavy-Duty Off-Road'
      },
      features: ['All-Terrain Tires', 'Winch', 'Skid Plates', 'Lift Kit'],
      price: '$95,000',
      status: 'available',
      dateAdded: '2024-02-15',
      lastModified: '2024-03-21'
    }
  ];

  const filteredInventory = inventoryData.filter(vehicle => {
    const matchesSearch = vehicle.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         vehicle.model.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || vehicle.status === filterStatus;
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

  const handleEdit = (vehicle) => {
    console.log('Edit vehicle:', vehicle.name);
    setEditingVehicle(vehicle);
    setIsEditModalOpen(true);
  };

  const handleQuickStatusToggle = (vehicle) => {
    const newStatus = vehicle.status === 'available' ? 'sold' : 'available';
    updateVehicle(vehicle.id, { ...vehicle, status: newStatus });
    showToast('Төлөв шинэчлэгдлээ', 'success');
  };

  const handleDelete = (vehicle) => {
    console.log('Delete vehicle:', vehicle.name);
    if (window.confirm(`Та ${vehicle.name} машин устгахдаа итгэлтэй байна уу?`)) {
      deleteVehicle(vehicle.id);
      showToast('Машин амжилттай устгагдлаа!', 'success');
    }
  };

  const handleAddNew = () => {
    console.log('Add New Vehicle button clicked');
    onAddVehicle();
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Header with Add Button */}
      <motion.div
        variants={itemVariants}
        className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
      >
        <div>
          <h2 className="text-2xl font-bold text-white mb-1">Машины бүртгэл</h2>
          <p className="text-gray-400">Bodon AUTO TRADE машины цувааг удирдах</p>
        </div>
        <motion.button
          onClick={handleAddNew}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-gold to-amber text-black font-bold rounded-xl hover:brightness-110 transition-all active:scale-95"
        >
          <Plus size={20} />
          Шинэ машин нэмэх
        </motion.button>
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
            placeholder="Машин хайх..."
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
            <option value="available" className="bg-obsidian">Бэлэн байна</option>
            <option value="sold" className="bg-obsidian">Зарсан</option>
          </select>
        </div>
      </motion.div>

      {/* Inventory Table */}
      <motion.div
        variants={itemVariants}
        className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm rounded-2xl border border-white/10 overflow-hidden"
      >
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-black/20">
              <tr>
                <th className="text-left py-4 px-6 text-gray-400 font-semibold">Машин</th>
                <th className="text-left py-4 px-6 text-gray-400 font-semibold">Загвар</th>
                <th className="text-left py-4 px-6 text-gray-400 font-semibold">Үнэ</th>
                <th className="text-left py-4 px-6 text-gray-400 font-semibold">Үзүүлэлт</th>
                <th className="text-left py-4 px-6 text-gray-400 font-semibold">Төлөв</th>
                <th className="text-left py-4 px-6 text-gray-400 font-semibold">Үйлдэл</th>
                <th className="text-left py-4 px-6 text-gray-400 font-semibold">Дээд хурд</th>
                <th className="text-left py-4 px-6 text-gray-400 font-semibold">Хөдөлгүүр</th>
                <th className="text-left py-4 px-6 text-gray-400 font-semibold">Суналт</th>
                <th className="text-left py-4 px-6 text-gray-400 font-semibold">Аюулгүй байдал</th>
              </tr>
            </thead>
            <tbody>
              {filteredInventory.map((vehicle, index) => (
                <motion.tr
                  key={vehicle.id}
                  variants={itemVariants}
                  className="border-b border-white/5 hover:bg-white/5 transition-colors"
                >
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-xl overflow-hidden">
                        <img
                          src={vehicle.image}
                          alt={vehicle.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <p className="text-white font-semibold">{vehicle.name}</p>
                        <p className="text-gray-400 text-sm">{vehicle.edition}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-white">{vehicle.model}</td>
                  <td className="py-4 px-6">
                    <span className="text-gold font-bold text-lg">{vehicle.price}</span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="space-y-1">
                      <p className="text-gray-300 text-sm">{vehicle.specs.horsepower} HP</p>
                      <p className="text-gray-400 text-xs">{vehicle.specs.acceleration}</p>
                      <p className="text-gray-400 text-xs">{vehicle.specs.topSpeed}</p>
                      <p className="text-gray-400 text-xs">{vehicle.specs.engine}</p>
                      <p className="text-gray-400 text-xs">{vehicle.specs.suspension}</p>
                      <p className="text-gray-400 text-xs">{vehicle.specs.safetyPackage !== undefined ? vehicle.specs.safetyPackage : 'N/A'}</p>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                      vehicle.status === 'available'
                        ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                        : 'bg-red-500/20 text-red-400 border border-red-500/30'
                    }`}>
                      {vehicle.status === 'available' ? 'Бэлэн байна' : 'Зарсан'}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-2">
                      <motion.button
                        onClick={() => handleEdit(vehicle)}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-2 bg-blue-500/20 text-blue-400 rounded-lg hover:bg-blue-500/30 transition-colors"
                      >
                        <Edit2 size={16} />
                      </motion.button>
                      <motion.button
                        onClick={() => handleQuickStatusToggle(vehicle)}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-2 bg-green-500/20 text-green-400 rounded-lg hover:bg-green-500/30 transition-colors"
                        title="Төлөв солих"
                      >
                        <Check size={16} />
                      </motion.button>
                      <motion.button
                        onClick={() => handleDelete(vehicle)}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-2 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30 transition-colors"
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
      </motion.div>
      <motion.div
        variants={itemVariants}
        className="p-4 border-t border-white/10 flex items-center justify-between"
      >
        <p className="text-gray-400 text-sm">
          Нийт {filteredInventory.length} / {inventoryData.length} машин харуулж байна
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
      </motion.div>

      {/* Edit Vehicle Modal */}
      <EditVehicleModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        vehicle={editingVehicle}
      />
    </motion.div>
  );
};

export default InventoryManagement;
