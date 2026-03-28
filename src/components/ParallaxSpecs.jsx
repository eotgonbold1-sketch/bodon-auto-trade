import React from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { Zap, Gauge, Wrench, Shield, Star, TrendingUp } from 'lucide-react';
import { useData } from '../contexts/DataContext';
import { useToast } from './Toast';

const ParallaxSpecs = () => {
  const { scrollYProgress } = useScroll();
  const { showToast } = useToast();
  const { vehicles: dynamicVehicles } = useData();
  
  // Use dynamic vehicles from context, fall back to static vehicles
  const vehicles = dynamicVehicles.length > 0 ? dynamicVehicles : [
    {
      id: 'bodon-300',
      name: 'Bodon 300',
      specs: {
        horsepower: '450 HP',
        torque: '600 lb-ft',
        acceleration: '0-60 in 5.5s',
        topSpeed: '155 mph',
        engine: '3.0L Turbo V6',
        suspension: 'Adaptive Air Suspension'
      },
      price: '$95,000'
    }
  ];
  
  // Get first vehicle for hero specs
  const heroVehicle = vehicles[0];
  
  // Parallax effects for different elements
  const backgroundY = useTransform(scrollYProgress, [0, 1], [0, 300]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.8]);
  
  // Spring animation for smooth transitions
  const smoothScale = useSpring(scale, { stiffness: 100, damping: 20 });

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

  const specCards = [
    {
      icon: Zap,
      title: "Extreme Power",
      value: heroVehicle?.specs?.horsepower || '450 HP',
      description: "Unleash breathtaking performance with our tuned engines",
      color: "from-yellow-500 to-amber-600"
    },
    {
      icon: Gauge,
      title: "Track Ready",
      value: heroVehicle?.specs?.topSpeed || '155 MPH',
      description: "Push the limits with racing-grade top speeds",
      color: "from-red-500 to-orange-600"
    },
    {
      icon: Wrench,
      title: "Custom Suspension",
      value: heroVehicle?.specs?.suspension || 'Adaptive Systems',
      description: "Military-grade suspension for any terrain",
      color: "from-blue-500 to-indigo-600"
    },
    {
      icon: Shield,
      title: "Safety Package",
      value: heroVehicle?.specs?.safetyPackage || 'B6 Protection',
      description: "Ballistic protection for ultimate security",
      color: "from-gray-500 to-slate-600"
    }
  ];

  return (
    <section id="performance" className="relative min-h-screen bg-obsidian overflow-hidden">
      {/* Parallax Background */}
      <motion.div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{ y: backgroundY }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-obsidian via-charcoal to-obsidian pointer-events-none" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920&h=1080&fit=crop')] bg-cover bg-center opacity-10" />
        
        {/* Animated Grid Pattern */}
        <div className="absolute inset-0 pointer-events-none">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
                <path d="M 60 0 L 0 0 0 60" fill="none" stroke="white" strokeWidth="0.5" opacity="0.1"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        {/* Section Header */}
        <motion.div
          className="text-center mb-20"
          style={{ y: textY }}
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
              Performance & Modifications
            </span>
          </motion.div>

          <motion.h2
            variants={itemVariants}
            className="text-3xl sm:text-4xl lg:text-5xl lg:text-7xl font-bold text-white mb-6 tracking-wider"
          >
            Engineered for
            <span className="block text-gold">Excellence</span>
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="text-base sm:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed"
          >
            Every Tank vehicle is meticulously crafted with cutting-edge technology and premium materials 
            to deliver an unparalleled driving experience that combines luxury with rugged capability.
          </motion.p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-20"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {specCards.map((card, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -10, scale: 1.02 }}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-20 rounded-2xl transition-opacity duration-300" 
                   style={{ backgroundImage: `linear-gradient(to bottom right, ${card.color.split(' ').join(', ')})` }} />
              
              <div className="relative bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:border-white/20 transition-all duration-300">
                <div className={`w-16 h-16 bg-gradient-to-br ${card.color} rounded-xl flex items-center justify-center mb-6`}>
                  <card.icon className="text-white" size={28} />
                </div>
                
                <h3 className="text-3xl font-bold text-white mb-2">{card.value}</h3>
                <h4 className="text-lg font-semibold text-gold mb-3">{card.title}</h4>
                <p className="text-gray-400 leading-relaxed">{card.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Modifications Section */}
        <motion.div
          className="bg-white/5 backdrop-blur-sm rounded-3xl p-12 border border-white/10 mb-20"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={containerVariants}
        >
          <motion.div variants={itemVariants} className="text-center mb-12">
            <h3 className="text-4xl font-bold text-white mb-4 tracking-wider">
              Захиалгатай өөрчлөлт
            </h3>
            <p className="text-gray-300 text-lg">
              Таны Bodon машинд зориулсан premium болон захиалгатай сайжруулалтууд
            </p>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="bg-black/20 rounded-2xl p-8 border border-white/10"
          >
            <div className="prose prose-invert max-w-none">
              <div className="text-gray-300 leading-relaxed whitespace-pre-wrap">
                {heroVehicle?.features && heroVehicle.features.length > 0
                  ? heroVehicle.features.join('\n• ')
                  : `• Premium Audio System\n• Leather Interior Package\n• Advanced Safety Features\n• Performance Exhaust System\n• Custom Wheel Options\n• Adaptive Cruise Control`}
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Featured Vehicles Performance */}
        <motion.div
          style={{ scale: smoothScale }}
          className="bg-white/5 backdrop-blur-sm rounded-3xl p-6 sm:p-8 lg:p-12 border border-white/10"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={containerVariants}
        >
          <motion.div variants={itemVariants} className="text-center mb-12">
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-4 tracking-wider">
              Автопаркийн үзүүлэлт
            </h3>
            <p className="text-base sm:text-lg text-gray-300">
              Бидний Bodon автопаркийн техникйн үзүүлэлтүүд харьцуулж үзнэ үү
            </p>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="overflow-x-auto"
          >
            {vehicles.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 lg:gap-6 min-w-[800px] sm:min-w-[1000px]">
                {vehicles.slice(0, 5).map((vehicle, index) => (
                  <motion.div
                    key={vehicle.id}
                    whileHover={{ y: -5, scale: 1.02 }}
                    className="bg-gradient-to-br from-white/5 to-white/[0.02] rounded-2xl p-4 sm:p-6 border border-white/10 hover:border-gold/50 transition-all duration-300"
                  >
                    <h4 className="text-xl font-bold text-gold mb-4">{vehicle.name}</h4>
                    
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-400 text-sm">Нэр</span>
                        <span className="text-white font-semibold">{vehicle.model || 'N/A'}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-400 text-sm">Хөдөлгүүр</span>
                        <span className="text-white font-semibold">{vehicle.specs?.engine || 'Standard'}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-400 text-sm">Морины хүч</span>
                        <span className="text-white font-semibold">{vehicle.specs?.horsepower || 'N/A'}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-400 text-sm">Дээд хурд</span>
                        <span className="text-white font-semibold">{vehicle.specs?.topSpeed || 'N/A'}</span>
                      </div>
                    </div>
                    
                    <div className="mt-6 pt-6 border-t border-white/10">
                      <div className="flex items-center justify-between">
                        <span className="text-2xl font-bold text-gold">{vehicle.price || 'N/A'}</span>
                        <motion.button
                          onClick={() => {
                            console.log(`Performance details button clicked: ${vehicle.name}`);
                            showToast(`${vehicle.name} performance details coming soon!`);
                          }}
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          className="p-2 bg-gold/20 rounded-lg hover:bg-gold/30 hover:brightness-110 transition-all pointer-events-auto active:scale-95"
                        >
                          <TrendingUp className="text-gold" size={20} />
                        </motion.button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-400 text-lg">
                  Одоогоор харьцуулах машин байхгүй байна
                </p>
              </div>
            )}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default ParallaxSpecs;
