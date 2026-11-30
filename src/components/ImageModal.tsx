import React, { useEffect } from 'react';
import { X, ExternalLink, Store } from 'lucide-react';
import { GiftOption } from '../types';
import { AmazonIconOnly, MercadoLibreHandshakeIcon } from './StoreLogos';

interface ImageModalProps {
  gift: GiftOption | null;
  onClose: () => void;
}

export const ImageModal: React.FC<ImageModalProps> = ({ gift, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!gift) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm transition-opacity animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative max-w-3xl w-full bg-slate-900 border border-slate-700/80 rounded-2xl overflow-hidden shadow-2xl p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
          aria-label="Cerrar vista previa"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex flex-col md:flex-row gap-6 items-center">
          <div className="w-full md:w-1/2 aspect-square bg-white rounded-xl p-4 flex items-center justify-center overflow-hidden">
            <img
              src={gift.imageUrl}
              alt={gift.title}
              className="max-h-full max-w-full object-contain hover:scale-105 transition-transform duration-300"
            />
          </div>

          <div className="w-full md:w-1/2 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-2">
                {gift.store === 'Amazon' ? (
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-800 text-white border border-slate-700">
                    <AmazonIconOnly className="w-3.5 h-3.5 text-white" />
                    <span>Amazon</span>
                  </span>
                ) : gift.store === 'Mercado Libre' ? (
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-full bg-[#FFE600] text-[#2D3277] border border-yellow-300">
                    <MercadoLibreHandshakeIcon className="w-4 h-3" />
                    <span>Mercado Libre</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full bg-blue-950 text-blue-100 border border-blue-700">
                    <Store className="w-3.5 h-3.5 text-blue-300" />
                    <span>{gift.store}</span>
                  </span>
                )}
                <span className="text-xs text-slate-400">{gift.category}</span>
              </div>

              <h3 className="text-xl font-bold text-white mb-2 leading-snug">
                {gift.title}
              </h3>
              <p className="text-sm text-slate-300 mb-4">
                {gift.description}
              </p>

              <div className="bg-slate-800/60 rounded-xl p-3 border border-slate-700/50 mb-4">
                <div className="text-xs text-slate-400 mb-1">Precio aproximado:</div>
                <div className="text-lg font-bold text-emerald-400">{gift.approxPrice}</div>
              </div>
            </div>

            <a
              href={gift.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white font-medium shadow-lg shadow-red-600/30 transition-all active:scale-[0.98]"
            >
              <span>Ver en {gift.store}</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

