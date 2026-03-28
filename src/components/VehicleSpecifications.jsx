import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Zap, Award, Wrench } from 'lucide-react';
import { useData } from '../contexts/DataContext';

const VehicleSpecifications = () => {
  const { vehicles: dynamicVehicles } = useData();
  
  // Use dynamic vehicles from context or fallback to static data
  const displayVehicles = dynamicVehicles.length > 0 ? dynamicVehicles : [
    {
      id: 'tank-300',
      name: 'Bodon 300',
      specs: {
        horsepower: '450 HP',
        torque: '600 Nm',
        acceleration: '0-60 in 5.5s',
        topSpeed: '155 mph',
        engine: '3.0L Turbo V6',
        suspension: 'Adaptive Air Suspension'
      },
      features: ['Premium Audio', 'Leather Seats', 'Panoramic Roof']
    }
  ];
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.8,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  // Create specification categories from dynamic vehicle data
  const specificationCategories = [
    {
      title: "Гүйцэтгэл",
      icon: Zap,
      specs: displayVehicles.map(vehicle => ({
        name: vehicle.name,
        value: vehicle.specs?.horsepower || '450 HP'
      }))
    },
    {
      title: "Мушгих хүч",
      icon: Wrench,
      specs: displayVehicles.map(vehicle => ({
        name: vehicle.name,
        value: vehicle.specs?.torque || '600 Nm'
      }))
    },
    {
      title: "Хурд",
      icon: Zap,
      specs: displayVehicles.map(vehicle => ({
        name: vehicle.name,
        value: vehicle.specs?.acceleration || '0-60 in 5.5s'
      }))
    },
    {
      title: "Аюулгүй байдал",
      icon: Shield,
      specs: displayVehicles.map(vehicle => ({
        name: vehicle.name,
        value: 'Advanced Safety Package'
      }))
    }
  ];

  return (
    <section id="specifications" className="relative py-32 bg-gradient-to-b from-charcoal to-obsidian">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920&h=1080&fit=crop')] bg-cover bg-center" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-8">
        {/* Section Header */}
        <motion.div
          className="text-center mb-20"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={containerVariants}
        >
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 mb-6 px-4 py-2 bg-white/5 backdrop-blur-sm rounded-full border border-white/10"
          >
            <Award className="text-gold fill-current" size={16} />
            <span className="text-gold font-semibold tracking-wider text-sm uppercase">
              Technical Specifications
            </span>
          </motion.div>

          <motion.h2
            variants={itemVariants}
            className="text-5xl lg:text-7xl font-bold text-white mb-6 tracking-wider"
          >
            Engineering
            <span className="block text-gold">Excellence</span>
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed"
          >
            Every Bodon vehicle is engineered with precision and crafted with the finest materials 
            to deliver exceptional performance and uncompromising luxury.
          </motion.p>
        </motion.div>

        {/* Specification Categories */}
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-20"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {specificationCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={category.title}
                variants={itemVariants}
                whileHover={{ y: -5 }}
                className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:border-gold/50 transition-all duration-300"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-gold to-amber rounded-xl flex items-center justify-center">
                    <Icon className="text-black" size={24} />
                  </div>
                  <h3 className="text-2xl font-bold text-white">{category.title}</h3>
                </div>

                <div className="space-y-4">
                  {category.specs.map((spec, specIndex) => (
                    <div key={specIndex} className="flex justify-between items-center py-3 border-b border-white/5 last:border-0">
                      <span className="text-gray-400 font-medium">{spec.name}</span>
                      <span className="text-white font-semibold">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Vehicle Comparison Table */}
        <motion.div
          className="bg-white/5 backdrop-blur-sm rounded-3xl p-4 sm:p-6 lg:p-8 border border-white/10"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.h3
            variants={itemVariants}
            className="text-2xl sm:text-3xl font-bold text-white mb-8 text-center"
          >
            Model Comparison
          </motion.h3>

          <motion.div
            variants={itemVariants}
            className="overflow-x-auto"
          >
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/20">
                  <th className="text-left py-2 px-2 sm:py-4 sm:px-4 text-gray-400 font-semibold text-sm sm:text-base">Загвар</th>
                  <th className="text-center py-2 px-2 sm:py-4 sm:px-4 text-gray-400 font-semibold text-sm sm:text-base">Хөдөлгүүр</th>
                  <th className="text-center py-2 px-2 sm:py-4 sm:px-4 text-gray-400 font-semibold text-sm sm:text-base">Морины хүч</th>
                  <th className="text-center py-2 px-2 sm:py-4 sm:px-4 text-gray-400 font-semibold text-sm sm:text-base">0-100 км/ц</th>
                  <th className="text-center py-2 px-2 sm:py-4 sm:px-4 text-gray-400 font-semibold text-sm sm:text-base">Дээд хурд</th>
                  <th className="text-center py-2 px-2 sm:py-4 sm:px-4 text-gray-400 font-semibold text-sm sm:text-base">Үнэ</th>
                </tr>
              </thead>
              <tbody>
                {displayVehicles.map((vehicle, index) => (
                  <motion.tr
                    key={vehicle.id}
                    variants={itemVariants}
                    className="border-b border-white/10 hover:bg-white/5 transition-colors"
                  >
                    <td className="py-2 px-2 sm:py-4 sm:px-4">
                      <div>
                        <div className="text-white font-semibold text-sm sm:text-base">{vehicle.name}</div>
                        <div className="text-gray-400 text-xs sm:text-sm">{vehicle.edition}</div>
                      </div>
                    </td>
                    <td className="text-center py-2 px-2 sm:py-4 sm:px-4 text-white text-sm sm:text-base">{vehicle.specs.engine}</td>
                    <td className="text-center py-2 px-2 sm:py-4 sm:px-4 text-gold font-bold text-sm sm:text-base">{vehicle.specs.horsepower} HP</td>
                    <td className="text-center py-2 px-2 sm:py-4 sm:px-4 text-white text-sm sm:text-base">{vehicle.specs.acceleration}</td>
                    <td className="text-center py-2 px-2 sm:py-4 sm:px-4 text-white text-sm sm:text-base">{vehicle.specs.topSpeed}</td>
                    <td className="text-center py-2 px-2 sm:py-4 sm:px-4 text-gold font-bold text-sm sm:text-base">{vehicle.price}</td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default VehicleSpecifications;
