import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle } from 'lucide-react';

const Toast = ({ message, isVisible, onClose }) => {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: -100, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -100, scale: 0.8 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="fixed top-24 right-8 z-[9999] flex items-center gap-4 px-6 py-4 bg-gradient-to-r from-gold to-amber text-black font-semibold rounded-2xl shadow-2xl backdrop-blur-xl border border-white/20"
        >
          <CheckCircle size={20} className="flex-shrink-0" />
          <span className="tracking-wide">{message}</span>
          <button
            onClick={onClose}
            className="p-1 hover:bg-black/20 rounded-lg transition-colors"
          >
            <X size={16} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export const useToast = () => {
  const [toast, setToast] = useState({ message: '', isVisible: false });

  const showToast = (message) => {
    setToast({ message, isVisible: true });
    setTimeout(() => {
      setToast({ message: '', isVisible: false });
    }, 3000);
  };

  const hideToast = () => {
    setToast({ message: '', isVisible: false });
  };

  return { toast, showToast, hideToast };
};

export default Toast;
