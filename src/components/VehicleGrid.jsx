import React from 'react';
import { motion } from 'framer-motion';
import { Star, Zap, Shield, Wrench, ArrowRight } from 'lucide-react';
import { useData } from '../contexts/DataContext';
import { useToast } from './Toast';

const VehicleGrid = ({ onBookingClick, onScrollToVehicles }) => {
  const { vehicles: dynamicVehicles } = useData();
  const { showToast } = useToast();
  
  // Use dynamic vehicles from context
  const displayVehicles = dynamicVehicles.length > 0 ? dynamicVehicles : [
    {
      id: 'tank-300',
      name: 'Bodon 300',
      model: 'Bodon 300',
      edition: 'Luxury Edition',
      image: 'https://images.unsplash.com/photo-1542362567-b07e5e58a374?w=800&h=600&fit=crop',
      specs: {
        horsepower: displayVehicles[0]?.specs?.horsepower || 'Standard',
        torque: displayVehicles[0]?.specs?.torque || 'Standard',
        acceleration: displayVehicles[0]?.specs?.acceleration || 'Standard',
        topSpeed: displayVehicles[0]?.specs?.topSpeed || 'Standard',
        engine: displayVehicles[0]?.specs?.engine || 'Standard'
      },
      features: ['Premium Audio', 'Leather Seats', 'Panoramic Roof', 'Advanced Safety'],
      price: '$95,000'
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
      price: '$110,000'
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
      price: '$135,000'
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
      price: '$165,000'
    }
  ];

  const handleScroll = (elementId) => {
    console.log(`Scrolling to ${elementId}`);
    const element = document.getElementById(elementId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.8,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  const getFeatureIcon = (feature) => {
    if (feature.toLowerCase().includes('exhaust') || feature.toLowerCase().includes('performance')) {
      return Zap;
    }
    if (feature.toLowerCase().includes('armored') || feature.toLowerCase().includes('ballistic')) {
      return Shield;
    }
    if (feature.toLowerCase().includes('suspension') || feature.toLowerCase().includes('kit')) {
      return Wrench;
    }
    return Star;
  };

  return (
    <section id="vehicles" className="relative py-32 bg-gradient-to-b from-obsidian to-charcoal">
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
            <Star className="text-gold fill-current" size={16} />
            <span className="text-gold font-semibold tracking-wider text-sm uppercase">
              Premium Collection
            </span>
          </motion.div>

          <motion.h2
            variants={itemVariants}
            className="text-5xl lg:text-7xl font-bold text-white mb-6 tracking-wider"
          >
            Available
            <span className="block text-gold">Tuned Tanks</span>
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed"
          >
            Discover our exclusive collection of custom-modified Tank vehicles, 
            each engineered to deliver the perfect balance of luxury and performance.
          </motion.p>
        </motion.div>

        {/* Vehicle Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {displayVehicles.map((vehicle, index) => (
            <motion.div
              key={vehicle.id}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className="group"
            >
              <div className="relative bg-white/5 backdrop-blur-sm rounded-3xl overflow-hidden border border-white/10 hover:border-gold/50 transition-all duration-500">
                {/* Vehicle Image */}
                <div className="relative h-80 overflow-hidden">
                  <motion.img
                    src={vehicle.image}
                    alt={vehicle.name}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                  />
                  
                  {/* Overlay Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                  
                  {/* Edition Badge */}
                  <motion.div
                    className="absolute top-6 left-6 px-4 py-2 bg-gold text-black font-bold rounded-lg"
                    whileHover={{ scale: 1.05 }}
                  >
                    {vehicle.edition}
                  </motion.div>

                  {/* Price Badge */}
                  <motion.div
                    className="absolute top-6 right-6 px-4 py-2 bg-white/10 backdrop-blur-md border border-white/20 text-white font-bold rounded-lg"
                    whileHover={{ scale: 1.05 }}
                  >
                    {vehicle.price}
                  </motion.div>

                  {/* Vehicle Name Overlay */}
                  <div className="absolute bottom-6 left-6 right-6">
                    <h3 className="text-2xl font-bold text-white mb-2">
                      {vehicle.name}
                    </h3>
                    <p className="text-gold font-semibold text-sm">
                      {vehicle.edition}
                    </p>
                  </div>

                  {/* Content */}
                  <div className="p-8">
                    {/* Tech Specs */}
                    <div className="mb-8">
                      <h4 className="text-lg font-semibold text-white mb-4">Техник шинж чанар</h4>
                      <div className="flex gap-6 p-4 bg-gold/10 rounded-xl border border-gold/30">
                        <div className="flex items-center gap-2">
                          <Zap className="text-gold" size={18} />
                          <div>
                            <p className="text-xs text-gray-400">Морины хүч</p>
                            <p className="text-sm font-bold text-white">{vehicle.specs?.horsepower || '450 HP'}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Wrench className="text-gold" size={18} />
                          <div>
                            <p className="text-xs text-gray-400">Мушгих хүч</p>
                            <p className="text-sm font-bold text-white">{vehicle.specs?.torque || '600 Nm'}</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Features */}
                    <h4 className="text-lg font-semibold text-white mb-4">Нэмэлт тоноглол</h4>
                    <div className="grid grid-cols-1 gap-3">
                      {Array.isArray(vehicle.features) ? vehicle.features.slice(0, 3).map((feature, featureIndex) => {
                        const Icon = getFeatureIcon(feature);
                        return (
                          <motion.div
                            key={featureIndex}
                            className="flex items-center gap-3 text-gray-300"
                            whileHover={{ x: 5 }}
                          >
                            <Icon className="text-gold" size={16} />
                            <span className="text-sm">{feature}</span>
                          </motion.div>
                        );
                      }) : (
                        <div className="text-gray-400 text-sm">
                          {vehicle.features || 'Нэмэлт тоноглол байхгүй'}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* CTA Buttons */}
                  <div className="flex gap-4">
                    <motion.button
                      onClick={() => {
                        console.log(`View Details button clicked: ${vehicle.name}`);
                        handleScroll('specifications');
                      }}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex-1 px-6 py-3 bg-gold text-black font-bold rounded-lg hover:brightness-110 transition-all tracking-wide flex items-center justify-center gap-2 pointer-events-auto active:scale-95"
                    >
                      Дэлгэрэнгүй
                      <ArrowRight size={18} />
                    </motion.button>
                    <motion.button
                      onClick={() => {
                        console.log(`Test Drive button clicked: ${vehicle.name}`);
                        onBookingClick(vehicle.name);
                      }}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-6 py-3 bg-white/10 backdrop-blur-md border border-white/20 text-white font-semibold rounded-lg hover:bg-white/20 hover:brightness-110 transition-all tracking-wide pointer-events-auto active:scale-95"
                    >
                      Test Drive
                    </motion.button>
                  </div>
                </div>

                {/* Hover Effect Border */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-gold/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          className="mt-20 text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={containerVariants}
        >
          <motion.div
            variants={itemVariants}
            className="inline-block p-1 bg-gradient-to-r from-gold to-amber rounded-2xl"
          >
            <motion.button
              onClick={() => {
                console.log('Explore Full Inventory button clicked');
                showToast('Full inventory coming soon!');
              }}
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-12 py-6 bg-obsidian text-gold font-bold text-lg rounded-xl hover:bg-charcoal hover:brightness-110 transition-all tracking-wide pointer-events-auto active:scale-95"
            >
              Бүтээл харах
            </motion.button>
          </motion.div>
          
          <motion.p
            variants={itemVariants}
            className="text-gray-400 mt-6"
          >
            Та юу хайж байна вэ? 
            <a href="#contact" onClick={(e) => { 
              console.log('Contact team link clicked');
              e.preventDefault(); 
              showToast('Багшийн холбоо барих хэсэг удахгүй нээгдэнэ!'); 
            }} className="text-gold hover:text-amber hover:brightness-110 ml-1 transition-colors pointer-events-auto active:scale-95">
              Багшийн холбоо барих
            </a>
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};

export default VehicleGrid;
