import React, { useState, useMemo } from 'react';
import { Header } from './components/Header';
import { GiftCard } from './components/GiftCard';
import { SecretSantaNote } from './components/SecretSantaNote';
import { ImageModal } from './components/ImageModal';
import { SnowEffect } from './components/SnowEffect';
import { giftList } from './data/gifts';
import { GiftOption } from './types';
import { Filter, Sparkles } from 'lucide-react';
import { AmazonIconOnly, MercadoLibreHandshakeIcon } from './components/StoreLogos';

export const App: React.FC = () => {
  const [selectedStore, setSelectedStore] = useState<string>('all');
  const [previewGift, setPreviewGift] = useState<GiftOption | null>(null);

  const filteredGifts = useMemo(() => {
    if (selectedStore === 'all') return giftList;
    return giftList.filter((g) => g.store === selectedStore);
  }, [selectedStore]);

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-100 flex flex-col justify-between selection:bg-red-500 selection:text-white">
      {/* Background Ambience */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-red-600/10 rounded-full blur-3xl" />
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-emerald-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-1/3 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl" />
      </div>

      <SnowEffect />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1">
        <Header />

        {/* Filters */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 max-w-5xl mx-auto mb-8 bg-slate-900/60 backdrop-blur-md p-3 sm:p-4 rounded-2xl border border-slate-800">
          <div className="flex items-center gap-2 text-sm text-slate-300">
            <Filter className="w-4 h-4 text-red-400" />
            <span className="font-medium">Filtrar por tienda:</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setSelectedStore('all')}
              className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-medium transition-all ${selectedStore === 'all'
                  ? 'bg-red-600 text-white shadow-md shadow-red-600/30'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
            >
              Todas ({giftList.length})
            </button>
            <button
              onClick={() => setSelectedStore('Amazon')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-medium transition-all ${selectedStore === 'Amazon'
                  ? 'bg-amber-600 text-white shadow-md shadow-amber-600/30'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
            >
              <AmazonIconOnly className="w-3.5 h-3.5" />
              <span>Amazon ({giftList.filter((g) => g.store === 'Amazon').length})</span>
            </button>
            <button
              onClick={() => setSelectedStore('Mercado Libre')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-medium transition-all ${selectedStore === 'Mercado Libre'
                  ? 'bg-yellow-400 text-slate-950 font-semibold shadow-md shadow-yellow-500/30'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
            >
              <MercadoLibreHandshakeIcon className="w-4 h-3" />
              <span>Mercado Libre ({giftList.filter((g) => g.store === 'Mercado Libre').length})</span>
            </button>
          </div>
        </div>

        {/* Gift Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {filteredGifts.map((gift) => (
            <GiftCard
              key={gift.id}
              gift={gift}
              onPreviewImage={(selected) => setPreviewGift(selected)}
            />
          ))}
        </div>

        {/* Secret Santa Advice Box */}
        <SecretSantaNote />
      </div>

      {/* Image Preview Modal */}
      <ImageModal gift={previewGift} onClose={() => setPreviewGift(null)} />


    </div>
  );
};
export default App;

