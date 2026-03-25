import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { useData } from '../contexts/DataContext';

const HeroSlider = ({ onBookingClick }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying] = useState(true);
  const { vehicles: dynamicVehicles } = useData();
  
  // Use dynamic vehicles from context, fall back to static vehicles
  const displayVehicles = dynamicVehicles.length > 0 ? dynamicVehicles : [{
    id: 'tank-300',
    name: 'Tank 300',
    model: 'Tank 300',
    edition: 'Luxury Edition',
    image: 'https://images.unsplash.com/photo-1542362567-b07e5e58a374?w=800&h=600&fit=crop',
    heroImage: 'https://images.unsplash.com/photo-1542362567-b07e5e58a374?w=1920&h=1080&fit=crop',
    specs: {
      horsepower: currentVehicle.specs?.horsepower || 'Standard',
      torque: currentVehicle.specs?.torque || 'Standard',
      acceleration: currentVehicle.specs?.acceleration || 'Standard',
      topSpeed: currentVehicle.specs?.topSpeed || 'Standard',
      engine: currentVehicle.specs?.engine || 'Standard'
    },
    features: ['Premium Audio', 'Leather Seats', 'Panoramic Roof', 'Advanced Safety'],
    price: '$95,000'
  }];

  const handleScroll = (elementId) => {
    console.log(`Scrolling to ${elementId}`);
    const element = document.getElementById(elementId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };
  
  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % displayVehicles.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + displayVehicles.length) % displayVehicles.length);
  };

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % displayVehicles.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, currentIndex, displayVehicles.length]);

  const currentVehicle = displayVehicles[currentIndex];

  const slideVariants = {
    hidden: { opacity: 0, scale: 1.1 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }
    },
    exit: { 
      opacity: 0, 
      scale: 0.9,
      transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }
    }
  };

  const textVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { 
        duration: 0.8,
        delay: 0.3,
        staggerChildren: 0.1
      }
    }
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-obsidian">
      {/* Background Image with Crossfade */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          className="absolute inset-0 z-0 pointer-events-none"
          variants={slideVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
        >
          <div 
            className="w-full h-full bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${currentVehicle.heroImage})` }}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/60 to-black/80" />
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Arrows */}
      <motion.button
        onClick={() => {
          console.log('Previous slide button clicked');
          prevSlide();
        }}
        className="absolute left-8 top-1/2 -translate-y-1/2 z-40 p-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/20 hover:brightness-110 transition-all pointer-events-auto active:scale-95"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        <ChevronLeft size={24} />
      </motion.button>

      <motion.button
        onClick={() => {
          console.log('Next slide button clicked');
          nextSlide();
        }}
        className="absolute right-8 top-1/2 -translate-y-1/2 z-40 p-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/20 hover:brightness-110 transition-all pointer-events-auto active:scale-95"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        <ChevronRight size={24} />
      </motion.button>

      {/* Main Content */}
      <div className="relative z-30 h-full flex items-center pointer-events-none">
        <div className="max-w-7xl mx-auto px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - Vehicle Info */}
            <motion.div
              key={`text-${currentIndex}`}
              variants={textVariants}
              initial="hidden"
              animate="visible"
              className="text-white pointer-events-auto"
            >
              <motion.div 
                variants={textVariants}
              >
                <p className="text-gold font-semibold text-lg mb-4 tracking-wider">
                  {currentVehicle.edition}
                </p>
              </motion.div>
            
            <motion.h1 
              variants={textVariants}
              className="text-5xl lg:text-7xl font-bold mb-6 leading-tight"
            >
              {currentVehicle.name}
            </motion.h1>
            
            <motion.p 
              variants={textVariants}
              className="text-xl text-gray-300 mb-8 leading-relaxed"
            >
              Хүч чадлыг мэдэр, Luxury загварын эрхэмсэг байдал. 
              {currentVehicle.features.slice(0, 2).join(', ')}.
            </motion.p>
            
            <motion.div 
              variants={textVariants}
              className="flex flex-col sm:flex-row gap-4"
            >
              <motion.button
                onClick={() => {
                  console.log('Book Test Drive button clicked (hero)');
                  onBookingClick(currentVehicle.name);
                }}
                className="px-8 py-4 bg-gold text-black font-bold rounded-lg hover:brightness-110 transition-all active:scale-95 tracking-wide flex items-center justify-center gap-3 pointer-events-auto"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Star size={20} />
                Захиалах
              </motion.button>
              
              <motion.button
                onClick={() => {
                  console.log('View Details button clicked');
                  handleScroll('vehicles');
                }}
                className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-bold rounded-lg hover:bg-white/20 transition-all active:scale-95 tracking-wide flex items-center justify-center gap-3 pointer-events-auto border border-white/20"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Танилцах
                <ChevronRight size={20} />
              </motion.button>
            </motion.div>
            
            <motion.div 
              variants={textVariants}
              className="mt-8 grid grid-cols-2 gap-6"
            >
              <div>
                <p className="text-3xl font-bold text-gold">{currentVehicle.specs.horsepower}</p>
                <p className="text-gray-400">Морины хүч</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-gold">{currentVehicle.specs.acceleration}</p>
                <p className="text-gray-400">Хурдатгал</p>
              </div>
            </motion.div>
          </motion.div>
          
          {/* Floating Car Animation */}
          <motion.div
            key={`car-${currentVehicle.id}`}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="relative"
            >
              <img
                src={currentVehicle.image}
                alt={currentVehicle.name}
                className="w-full h-auto object-contain"
              />
              
              {/* Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-t from-gold/20 to-transparent rounded-3xl blur-3xl" />
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Navigation Controls */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex items-center gap-6 z-20">
        {/* Previous Button */}
        <motion.button
          onClick={prevSlide}
          className="p-3 bg-white/10 backdrop-blur-sm rounded-full hover:bg-white/20 transition-all pointer-events-auto border border-white/20"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <ChevronLeft size={24} className="text-white" />
        </motion.button>
        
        {/* Slide Indicators */}
        <div className="flex gap-2">
          {displayVehicles.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-2 h-2 rounded-full transition-all pointer-events-auto ${
                index === currentIndex 
                  ? 'w-8 bg-gold' 
                  : 'bg-white/50 hover:bg-white/75'
              }`}
            />
          ))}
        </div>
        
        {/* Next Button */}
        <motion.button
          onClick={nextSlide}
          className="p-3 bg-white/10 backdrop-blur-sm rounded-full hover:bg-white/20 transition-all pointer-events-auto border border-white/20"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <ChevronRight size={24} className="text-white" />
        </motion.button>
      </div>
    </div>
    </div>
  );
};

export default HeroSlider;
