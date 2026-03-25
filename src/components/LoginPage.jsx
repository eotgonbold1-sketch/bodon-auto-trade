import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { LogIn, Eye, EyeOff, Car, Shield } from 'lucide-react';
import { useData } from '../contexts/DataContext';
import { useToast } from './Toast';
import { useNavigate } from 'react-router-dom';

const LoginPage = () => {
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  const { login, adminCredentials } = useData();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    console.log('Login attempt:', formData.username);
    
    // Simulate loading for better UX
    setTimeout(() => {
      const success = login(formData.username, formData.password);
      
      if (success) {
        showToast('Амжилттай нэвтэрлээ!', 'success');
        navigate('/admin');
      } else {
        showToast('Хэрэглэгчийн нэр эсвэл нууц үг буруу байна!', 'error');
      }
      
      setIsLoading(false);
    }, 1000);
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const pageVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.6 } }
  };

  const boxVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 50 },
    visible: { 
      opacity: 1, 
      scale: 1, 
      y: 0,
      transition: { 
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  return (
    <motion.div
      className="min-h-screen bg-gradient-to-br from-obsidian via-charcoal to-obsidian flex items-center justify-center p-4 relative overflow-hidden"
      variants={pageVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920&h=1080&fit=crop')] bg-cover bg-center" />
      </div>

      {/* Floating Elements */}
      <motion.div
        className="absolute top-20 left-20 w-32 h-32 bg-gold/10 rounded-full blur-xl"
        animate={{
          x: [0, 100, 0],
          y: [0, -50, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "linear"
        }}
      />
      <motion.div
        className="absolute bottom-20 right-20 w-40 h-40 bg-amber/10 rounded-full blur-xl"
        animate={{
          x: [0, -100, 0],
          y: [0, 50, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "linear"
        }}
      />

      {/* Login Box */}
      <motion.div
        variants={boxVariants}
        className="relative w-full max-w-md"
      >
        {/* Glass Card */}
        <div className="relative bg-gradient-to-br from-white/[0.08] to-white/[0.02] backdrop-blur-xl rounded-3xl border border-gold/30 shadow-2xl overflow-hidden">
          {/* Top Gradient Border */}
          <div className="h-1 bg-gradient-to-r from-gold via-amber to-gold" />
          
          {/* Header */}
          <div className="p-8 text-center border-b border-white/10">
            <motion.div
              className="w-16 h-16 bg-gradient-to-br from-gold to-amber rounded-2xl flex items-center justify-center mx-auto mb-4"
              whileHover={{ scale: 1.05, rotate: 5 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Car size={32} className="text-black" />
            </motion.div>
            <h1 className="text-2xl font-bold text-white mb-2">
              Админ хэсэг
            </h1>
            <p className="text-gray-400 text-sm">
              Bodon AUTO TRADE Management System
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-8 space-y-6">
            {/* Username Field */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Хэрэглэгчийн нэр
              </label>
              <div className="relative">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                  <LogIn size={18} />
                </div>
                <input
                  type="text"
                  required
                  value={formData.username}
                  onChange={(e) => handleInputChange('username', e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-500 focus:border-gold/50 focus:outline-none focus:ring-2 focus:ring-gold/20 transition-all"
                  placeholder={adminCredentials.username}
                  disabled={isLoading}
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Нууц үг
              </label>
              <div className="relative">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                  <Shield size={18} />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={formData.password}
                  onChange={(e) => handleInputChange('password', e.target.value)}
                  className="w-full pl-10 pr-12 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-500 focus:border-gold/50 focus:outline-none focus:ring-2 focus:ring-gold/20 transition-all"
                  placeholder={'•'.repeat(adminCredentials.password.length)}
                  disabled={isLoading}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gold transition-colors"
                  disabled={isLoading}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-3 bg-gradient-to-r from-gold to-amber text-black font-bold rounded-lg hover:brightness-110 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <motion.div
                    className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  />
                  Нэвтрэж байна...
                </>
              ) : (
                <>
                  <LogIn size={18} />
                  Нэвтрэх
                </>
              )}
            </motion.button>

            {/* Default Credentials Info */}
            <div className="text-center">
              <p className="text-gray-500 text-xs">
                Анхдагч эрх: {adminCredentials.username} / {'*'.repeat(adminCredentials.password.length)}
              </p>
            </div>
          </form>

          {/* Bottom Gradient */}
          <div className="h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
        </div>

        {/* Security Badge */}
        <motion.div
          className="absolute -top-4 -right-4 w-12 h-12 bg-gradient-to-br from-gold to-amber rounded-full flex items-center justify-center shadow-lg"
          animate={{
            rotate: [0, 10, -10, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <Shield size={20} className="text-black" />
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default LoginPage;
