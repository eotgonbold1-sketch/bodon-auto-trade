import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HeroSlider from './components/HeroSlider';
import ParallaxSpecs from './components/ParallaxSpecs';
import VehicleGrid from './components/VehicleGrid';
import VehicleSpecifications from './components/VehicleSpecifications';
import BookingModal from './components/BookingModal';
import LoginModal from './components/LoginModal';
import RequestStatusModal from './components/RequestStatusModal';
import VehicleDetail from './pages/VehicleDetail';
import Toast, { useToast } from './components/Toast';
import { useData } from './contexts/DataContext';

function App() {
  const { toast, hideToast } = useToast();
  const { siteSettings } = useData();
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [selectedVehicle, setSelectedVehicle] = useState('');
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isRequestStatusModalOpen, setIsRequestStatusModalOpen] = useState(false);

  const handleBookingClick = (vehicleName = '') => {
    console.log(`Booking modal opened for: ${vehicleName || 'General inquiry'}`);
    setSelectedVehicle(vehicleName);
    setIsBookingModalOpen(true);
  };

  const handleRequestStatusClick = () => {
    console.log('Request status modal opened');
    setIsRequestStatusModalOpen(true);
  };

  return (
    <>
      <div className="min-h-screen bg-obsidian text-white overflow-x-hidden">
        <Navbar onBookingClick={() => handleBookingClick()} onRequestStatusClick={handleRequestStatusClick} />
        <main>
          <Routes>
            <Route path="/" element={
              <>
                <HeroSlider onBookingClick={() => handleBookingClick()} />
                <ParallaxSpecs />
                <VehicleGrid onBookingClick={handleBookingClick} />
                <VehicleSpecifications />
              </>
            } />
            <Route path="/vehicles" element={
              <>
                <HeroSlider onBookingClick={() => handleBookingClick()} />
                <ParallaxSpecs />
                <VehicleGrid onBookingClick={handleBookingClick} />
              </>
            } />
            <Route path="/vehicle/:id" element={<VehicleDetail />} />
            <Route path="/specs" element={<VehicleSpecifications />} />
          </Routes>
        </main>
        {/* Footer */}
        <footer className="relative py-20 bg-gradient-to-t from-charcoal to-obsidian border-t border-white/10">
          <div className="max-w-7xl mx-auto px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
              {/* Brand */}
              <div className="col-span-1 md:col-span-2">
                <div className="flex items-center gap-3 mb-6">
                  {siteSettings?.logoUrl ? (
                    <img 
                      src={siteSettings.logoUrl} 
                      alt="Site Logo" 
                      className="h-12 w-auto rounded-lg border border-white/20"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.parentElement.querySelector('.text-logo').style.display = 'flex';
                      }}
                    />
                  ) : null}
                  <div className="w-12 h-12 bg-gradient-to-br from-gold to-amber rounded-lg flex items-center justify-center text-logo" style={{ display: siteSettings?.logoUrl ? 'none' : 'flex' }}>
                    <span className="text-black font-bold text-2xl">T</span>
                  </div>
                  <span className="text-gold font-bold text-2xl tracking-wider">
                    {siteSettings?.websiteName || 'BODON AUTO TRADE'}
                  </span>
                </div>
                <p className="text-gray-400 leading-relaxed max-w-md">
                  The premier destination for custom-tuned Bodon vehicles. 
                  Experience perfect fusion of rugged capability and luxury refinement.
                </p>
              </div>

              {/* Quick Links */}
              <div>
                <h3 className="text-white font-bold text-lg mb-6 tracking-wider">Quick Links</h3>
                <ul className="space-y-3">
                  <li><a href="#home" className="text-gray-400 hover:text-gold transition-colors">Home</a></li>
                  <li><a href="#vehicles" className="text-gray-400 hover:text-gold transition-colors">Vehicles</a></li>
                  <li><a href="#specs" className="text-gray-400 hover:text-gold transition-colors">Specifications</a></li>
                </ul>
              </div>

              {/* Contact */}
              <div>
                <h3 className="text-white font-bold text-lg mb-6 tracking-wider">Contact</h3>
                <div className="space-y-3 text-gray-400">
                  <p>{siteSettings?.adminPhone || '+1 (234) 567-890'}</p>
                  <p>{siteSettings?.adminEmail || 'info@tankluxury.com'}</p>
                  <p>123 Luxury Lane<br />Beverly Hills, CA 90210</p>
                </div>
              </div>
            </div>

            <div className="mt-16 pt-8 border-t border-white/10 text-center">
              <p className="text-gray-500">
                2024 Bodon AUTO TRADE. Бүх эрх эрхэмсэг байдал. | Premium Custom Vehicles
              </p>
            </div>
          </div>
        </footer>
      </div>
      <Toast message={toast.message} isVisible={toast.isVisible} onClose={hideToast} />
      <BookingModal 
        isOpen={isBookingModalOpen} 
        onClose={() => setIsBookingModalOpen(false)} 
        vehicleName={selectedVehicle}
      />
      <LoginModal 
        isOpen={isLoginModalOpen} 
        onClose={() => setIsLoginModalOpen(false)} 
      />
      <RequestStatusModal 
        isOpen={isRequestStatusModalOpen} 
        onClose={() => setIsRequestStatusModalOpen(false)} 
      />
    </>
  );
}

export default App;
