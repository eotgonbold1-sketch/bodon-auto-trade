import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Share2, Calendar, Phone, X } from 'lucide-react';
import { useData } from '../contexts/DataContext';
import { useToast } from '../components/Toast';

const VehicleDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { vehicles } = useData();
  const { showToast } = useToast();
  
  const [vehicle, setVehicle] = useState(null);

  useEffect(() => {
    const foundVehicle = vehicles.find(v => v.id === id);
    if (foundVehicle) {
      setVehicle(foundVehicle);
    } else {
      navigate('/vehicles');
    }
  }, [id, vehicles, navigate]);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `${vehicle?.name} - Bodon AUTO TRADE`,
        text: `Check out this luxury ${vehicle?.name}!`,
        url: window.location.href
      });
      showToast('Хуваалсан амжилттай!', 'success');
    } else {
      showToast('Your browser does not support sharing', 'error');
    }
  };

  const handleContact = () => {
    showToast('Холбоо барих хаяг! Биднэээ болно.', 'success');
  };

  const handleBooking = () => {
    showToast('Захиалгаа илгээлээ!', 'success');
  };

  if (!vehicle) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-obsidian via-gray-900 to-black flex items-center justify-center">
        <div className="text-center text-white p-8">
          <X size={48} className="mb-4" />
          <h1 className="text-2xl font-bold mb-2">Машин олдсонгүй</h1>
          <p className="text-gray-400">Илүүр олдсонгүй</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-obsidian">
      {/* Header */}
      <header className="bg-black/20 backdrop-blur-sm border-b border-white/10">
        <div className="max-w-7xl mx-auto px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate('/vehicles')}
                className="text-gray-400 hover:text-gold transition-colors flex items-center gap-2"
              >
                <ArrowLeft size={20} />
                <span>Буцах</span>
              </button>
              <div className="text-white">
                <h1 className="text-2xl font-bold tracking-wider">
                  {vehicle?.name}
                </h1>
                <p className="text-gray-400">
                  {vehicle?.edition}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={handleShare}
                className="text-gray-400 hover:text-gold transition-colors flex items-center gap-2"
              >
                <Share2 size={20} />
                <span>Хуваалсан</span>
              </button>
              <button
                onClick={handleContact}
                className="text-gray-400 hover:text-gold transition-colors flex items-center gap-2"
              >
                <Phone size={20} />
                <span>Холбоо</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="pb-20">
        <div className="max-w-7xl mx-auto px-8">
          {/* Vehicle Image Gallery */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-white mb-8 text-center">
              Зураг
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-8">
              {vehicle?.imageUrl && (
                <div className="col-span-1 lg:col-span-2 row-span-2">
                  <motion.img
                    src={vehicle.imageUrl}
                    alt={vehicle.name}
                    className="w-full h-64 lg:h-96 object-cover rounded-2xl"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
              )}
              {vehicle?.heroImage && vehicle?.heroImage !== vehicle?.imageUrl && (
                <div className="col-span-1 lg:col-span-2">
                  <motion.img
                    src={vehicle.heroImage}
                    alt={`${vehicle.name} Hero Image`}
                    className="w-full h-64 lg:h-96 object-cover rounded-2xl"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
              )}
            </div>
          </div>

          {/* Vehicle Information */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Left Column - Basic Info */}
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-bold text-white mb-4">Үндүүлэлт</h3>
                <div className="bg-black/20 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <p className="text-gray-400 text-sm mb-2">Загвар</p>
                      <p className="text-white text-lg font-semibold">{vehicle?.edition}</p>
                    </div>
                    <div>
                      <p className="text-gray-400 text-sm mb-2">Үнэ</p>
                      <p className="text-white text-lg font-semibold">{vehicle?.price}</p>
                    </div>
                  </div>
                  <div>
                      <p className="text-gray-400 text-sm mb-2">Төлөв</p>
                      <p className="text-white text-lg font-semibold">{vehicle?.status === 'available' ? 'Бэлэн байна' : 'Зарсан'}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Actions */}
              <div className="flex gap-4 mt-6">
                <button
                  onClick={handleContact}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-gold to-amber text-black font-bold rounded-lg hover:brightness-110 transition-all flex items-center justify-center gap-2"
                >
                  <Phone size={20} />
                  <span>Холбоо барих</span>
                </button>
                <button
                  onClick={handleBooking}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-bold rounded-lg hover:brightness-110 transition-all flex items-center justify-center gap-2"
                >
                  <Calendar size={20} />
                  <span>Захиалах</span>
                </button>
              </div>
            </div>

            {/* Right Column - Technical Specifications */}
            <div>
              <h3 className="text-2xl font-bold text-white mb-4">Техникийн үзүүлэлт</h3>
              <div className="bg-black/20 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                <table className="w-full">
                  <thead>
                    <tr>
                      <th className="text-left py-3 px-6 text-gray-400 font-semibold">Хөдөлгүүр</th>
                      <th className="text-left py-3 px-6 text-gray-400 font-semibold">Мөнөлч</th>
                      <th className="text-left py-3 px-6 text-gray-400 font-semibold">Төлөв</th>
                      <th className="text-left py-3 px-6 text-gray-400 font-semibold">Үйлдэл</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="py-3 px-6 text-gray-300">Хурдатгал (0-60 mph)</td>
                      <td className="py-3 px-6 text-white font-semibold">{vehicle?.specs?.acceleration || 'Standard'}</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-6 text-gray-300">Дээд хурд (Top Speed)</td>
                      <td className="py-3 px-6 text-white font-semibold">{vehicle?.specs?.topSpeed || 'Standard'}</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-6 text-gray-300">Хөдөлгүүр (Engine)</td>
                      <td className="py-3 px-6 text-white font-semibold">{vehicle?.specs?.engine || 'Standard'}</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-6 text-gray-300">Суналт (Suspension)</td>
                      <td className="py-3 px-6 text-white font-semibold">{vehicle?.specs?.suspension || 'Standard'}</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-6 text-gray-300">Аюулгүй байдал (Safety Package)</td>
                      <td className="py-3 px-6 text-white font-semibold">{vehicle?.specs?.safetyPackage || 'N/A'}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
      </main>

      {/* Footer */}
      <footer className="bg-black/20 border-t border-white/10 mt-20">
        <div className="max-w-7xl mx-auto px-8 py-6">
          <p className="text-center text-gray-500">
            2024 Bodon AUTO TRADE. Бүх эрхэмсэг байдал. | Premium Custom Vehicles
          </p>
        </div>
      </footer>
    </div>
  );
};

export default VehicleDetail;
