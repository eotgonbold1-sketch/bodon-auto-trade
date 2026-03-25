import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, Mail, LogIn, Settings } from 'lucide-react';
import { useToast } from './Toast';
import { useData } from '../contexts/DataContext';
import { useNavigate } from 'react-router-dom';

const Navbar = ({ onBookingClick, onRequestStatusClick }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { showToast } = useToast();
  const { siteSettings } = useData();
  const navigate = useNavigate();

  const handleScroll = (elementId) => {
    console.log(`Scrolling to ${elementId}`);
    const element = document.getElementById(elementId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleLogin = () => {
    console.log('Login button clicked');
    navigate('/login');
  };

  const handleContact = () => {
    console.log('Contact button clicked');
    handleScroll('contact');
  };

  const handleLocation = () => {
    console.log('Location button clicked');
    showToast('Байршилын мэдээллийг удахгүй нэмэх болно!', 'info');
  };

  const handleRequestStatus = () => {
    console.log('Request Status button clicked');
    onRequestStatusClick();
  };

  const navItems = [
    { name: 'Нүүр', href: 'hero' },
    { name: 'Автопарк', href: 'vehicles' },
    { name: 'Үзүүлэлт', href: 'specs' },
    { name: 'Холбоо барих', href: 'contact' },
  ];

  const handleNavClick = (item) => {
    console.log(`Navigation clicked: ${item.name}`);
    if (item.href === 'contact') {
      showToast('Contact section coming soon!');
    } else {
      handleScroll(item.href);
    }
  };

  const mobileMenuVariants = {
    hidden: {
      opacity: 0,
      x: "100%",
      transition: {
        duration: 0.3,
        ease: "easeInOut"
      }
    },
    visible: {
      opacity: 1,
      x: "0%",
      transition: {
        duration: 0.3,
        ease: "easeInOut"
      }
    }
  };

  const navItemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.3,
        staggerChildren: 0.1
      }
    }
  };

  return (
    <>
      {/* Desktop Navbar */}
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-[60] transition-all duration-300 pointer-events-auto bg-obsidian/80 backdrop-blur-xl border-b border-white/10`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <motion.div
              className="flex items-center gap-3"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              {siteSettings?.logoUrl ? (
                <img 
                  src={siteSettings.logoUrl} 
                  alt="Site Logo" 
                  className="h-10 w-auto rounded-lg border border-white/20"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.parentElement.querySelector('.text-logo').style.display = 'flex';
                  }}
                />
              ) : null}
              <div className="w-10 h-10 bg-gradient-to-br from-gold to-amber rounded-lg flex items-center justify-center text-logo" style={{ display: siteSettings?.logoUrl ? 'none' : 'flex' }}>
                <span className="text-black font-bold text-xl">T</span>
              </div>
              <span className="text-gold font-bold text-xl tracking-wider">
                {siteSettings?.websiteName || 'BODON AUTO TRADE'}
              </span>
            </motion.div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              {navItems.map((item) => (
                <motion.button
                  key={item.name}
                  onClick={() => handleScroll(item.href)}
                  className="text-gray-300 hover:text-gold transition-colors font-medium pointer-events-auto"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {item.name}
                </motion.button>
              ))}
            </nav>

            {/* Action Buttons */}
            <div className="flex items-center gap-4 pointer-events-auto">
              <motion.button
                onClick={handleLogin}
                className="p-2 text-gray-300 hover:text-gold transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <LogIn size={20} />
              </motion.button>
              <motion.button
                onClick={handleContact}
                className="p-2 text-gray-300 hover:text-gold transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Phone size={20} />
              </motion.button>
              <motion.button
                onClick={handleLocation}
                className="p-2 text-gray-300 hover:text-gold transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Mail size={20} />
              </motion.button>
              <motion.button
                onClick={handleRequestStatus}
                className="px-4 py-2 bg-white/10 text-white font-medium rounded-lg hover:bg-white/20 transition-all active:scale-95 border border-white/20 text-sm"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Хүсэлт шалгах
              </motion.button>
              <motion.button
                onClick={() => {
                  console.log('Book Test Drive button clicked (desktop)');
                  onBookingClick();
                }}
                className="px-6 py-3 bg-gold text-black font-bold rounded-lg hover:brightness-110 transition-all active:scale-95 tracking-wide"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Тест драйв захиалах
              </motion.button>
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              className="md:hidden text-white p-2 pointer-events-auto hover:brightness-110 active:scale-95 transition-all"
              onClick={() => {
                console.log('Mobile menu toggle clicked');
                setIsMobileMenuOpen(!isMobileMenuOpen);
              }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="fixed inset-0 z-[70] md:hidden pointer-events-auto"
            variants={mobileMenuVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
          >
            {/* Backdrop */}
            <motion.div
              className="absolute inset-0 bg-obsidian/95 backdrop-blur-xl pointer-events-auto"
              onClick={() => setIsMobileMenuOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            />

            {/* Mobile Menu Content */}
            <motion.div
              className="relative h-full w-80 ml-auto bg-obsidian border-l border-white/10"
              variants={navItemVariants}
            >
              <div className="flex flex-col h-full">
                {/* Mobile Header */}
                <div className="flex items-center justify-between p-6 border-b border-white/10">
                  <div className="flex items-center gap-3">
                    {siteSettings?.logoUrl ? (
                      <img 
                        src={siteSettings.logoUrl} 
                        alt="Site Logo" 
                        className="h-10 w-auto rounded-lg border border-white/20"
                        onError={(e) => {
                          e.target.style.display = 'none';
                          e.target.parentElement.querySelector('.text-logo').style.display = 'flex';
                        }}
                      />
                    ) : null}
                    <div className="w-10 h-10 bg-gradient-to-br from-gold to-amber rounded-lg flex items-center justify-center text-logo" style={{ display: siteSettings?.logoUrl ? 'none' : 'flex' }}>
                      <span className="text-black font-bold">T</span>
                    </div>
                    <span className="text-gold font-bold tracking-wider">
                      {siteSettings?.websiteName || 'BODON AUTO TRADE'}
                    </span>
                  </div>
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-white p-2"
                  >
                    <X size={20} />
                  </button>
                </div>

                {/* Mobile Navigation Items */}
                <nav className="flex-1 p-6">
                  <div className="space-y-6">
                    {navItems.map((item, index) => (
                      <motion.button
                        key={item.name}
                        onClick={() => {
                          handleNavClick(item);
                          setIsMobileMenuOpen(false);
                        }}
                        className="block text-xl text-gray-300 hover:text-gold hover:brightness-110 transition-all font-medium tracking-wide pointer-events-auto w-full text-left active:scale-95"
                        variants={navItemVariants}
                      >
                        {item.name}
                      </motion.button>
                    ))}
                  </div>
                </nav>

                {/* Mobile CTA and Contact */}
                <div className="p-6 border-t border-white/10 space-y-4">
                  <motion.button
                    onClick={() => {
                      console.log('Request Status button clicked (mobile)');
                      handleRequestStatus();
                      setIsMobileMenuOpen(false);
                    }}
                    className="w-full px-4 py-2 bg-white/10 text-white font-medium rounded-lg hover:bg-white/20 transition-all active:scale-95 border border-white/20 text-sm pointer-events-auto"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Хүсэлт шалгах
                  </motion.button>
                  <motion.button
                    onClick={() => {
                      console.log('Book Test Drive button clicked (mobile)');
                      onBookingClick();
                    }}
                    className="w-full px-6 py-3 bg-gold text-black font-bold rounded-lg hover:brightness-110 transition-all active:scale-95 tracking-wide pointer-events-auto"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Тест драйв захиалах
                  </motion.button>
                  <div className="space-y-3 text-gray-400">
                    <motion.button
                      onClick={handleContact}
                      className="flex items-center gap-3 hover:text-gold transition-colors w-full text-left"
                      whileHover={{ x: 5 }}
                    >
                      <Phone size={18} />
                      <span>+1 (234) 567-890</span>
                    </motion.button>
                    <motion.a
                      href="mailto:info@tankluxury.com"
                      className="flex items-center gap-3 hover:text-gold transition-colors"
                      whileHover={{ x: 5 }}
                    >
                      <Mail size={18} />
                      <span>info@tankluxury.com</span>
                    </motion.a>
                    <motion.button
                      onClick={() => {
                        console.log('Admin Panel link clicked');
                        window.location.href = '/admin';
                      }}
                      className="flex items-center gap-3 hover:text-gold transition-colors w-full text-left"
                      whileHover={{ x: 5 }}
                    >
                      <Settings size={18} />
                      <span>Админ хэсэг</span>
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
