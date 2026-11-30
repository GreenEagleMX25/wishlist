import React, { useState } from 'react';
import { ExternalLink, Copy, Check, Sparkles, ZoomIn, Store } from 'lucide-react';
import confetti from 'canvas-confetti';
import { GiftOption } from '../types';
import { AmazonIconOnly, MercadoLibreHandshakeIcon } from './StoreLogos';

interface GiftCardProps {
  gift: GiftOption;
  onPreviewImage: (gift: GiftOption) => void;
}

export const GiftCard: React.FC<GiftCardProps> = ({ gift, onPreviewImage }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(gift.url);
    setCopied(true);

    confetti({
      particleCount: 25,
      spread: 45,
      origin: { y: 0.8 },
      colors: ['#ef4444', '#10b981', '#f59e0b', '#ffffff'],
    });

    setTimeout(() => setCopied(false), 2000);
  };

  const isAmazon = gift.store === 'Amazon';
  const isMercadoLibre = gift.store === 'Mercado Libre';

  return (
    <div className="group relative bg-slate-900/80 backdrop-blur-md border border-slate-800 rounded-3xl overflow-hidden hover:border-slate-700 hover:shadow-2xl hover:shadow-red-950/20 transition-all duration-300 flex flex-col">
      {/* Priority Ribbon */}
      {gift.priority && (
        <div className="absolute top-4 left-4 z-10">
          <span className="inline-flex items-center gap-1 text-xs font-semibold px-3 py-1 rounded-full bg-gradient-to-r from-red-600 to-rose-600 text-white shadow-md shadow-red-900/40">
            <Sparkles className="w-3 h-3" />
            {gift.priority}
          </span>
        </div>
      )}

      {/* Store Badge with Official Logos */}
      <div className="absolute top-4 right-4 z-10">
        {isAmazon ? (
          <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full bg-slate-950/90 text-white border border-slate-700/80 shadow-lg shadow-black/30 backdrop-blur-md">
            <AmazonIconOnly className="w-4 h-4 text-white" />
            <span className="tracking-tight font-semibold">Amazon</span>
          </span>
        ) : isMercadoLibre ? (
          <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full bg-[#FFE600] text-[#2D3277] border border-yellow-300 shadow-lg shadow-yellow-500/20 backdrop-blur-md">
            <MercadoLibreHandshakeIcon className="w-5 h-3.5" />
            <span className="tracking-tight font-bold">Mercado Libre</span>
          </span>
        ) : (
          <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full bg-blue-950/90 text-blue-100 border border-blue-700/80 shadow-lg shadow-black/30 backdrop-blur-md">
            <Store className="w-3.5 h-3.5 text-blue-300" />
            <span className="tracking-tight font-semibold">{gift.store}</span>
          </span>
        )}
      </div>

      {/* Image Preview Container */}
      <div
        className="relative w-full h-72 bg-gradient-to-b from-white to-slate-100 flex items-center justify-center p-6 cursor-pointer overflow-hidden group/img"
        onClick={() => onPreviewImage(gift)}
      >
        <img
          src={gift.imageUrl}
          alt={gift.title}
          className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover/img:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-black/0 group-hover/img:bg-black/15 transition-colors flex items-center justify-center">
          <span className="opacity-0 group-hover/img:opacity-100 transition-opacity duration-200 bg-slate-900/85 text-white text-xs font-medium px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-lg">
            <ZoomIn className="w-3.5 h-3.5" /> Ampliar imagen
          </span>
        </div>
      </div>

      {/* Content Container */}
      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          <div className="text-xs uppercase tracking-wider font-semibold text-emerald-400 mb-1">
            {gift.category}
          </div>
          <h3 className="text-xl font-bold text-white mb-1.5 leading-snug group-hover:text-red-400 transition-colors">
            {gift.title}
          </h3>
          <p className="text-xs font-medium text-slate-400 mb-3">
            {gift.subtitle}
          </p>

          <p className="text-sm text-slate-300 line-clamp-3 mb-4 leading-relaxed">
            {gift.description}
          </p>

          {/* Key Features */}
          <div className="space-y-1.5 mb-5">
            {gift.features.map((feature, idx) => (
              <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                <span className="text-red-400 font-bold mt-0.5">•</span>
                <span>{feature}</span>
              </div>
            ))}
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 mb-6">
            {gift.tags.map((tag, idx) => (
              <span
                key={idx}
                className="text-[11px] font-medium px-2.5 py-0.5 rounded-md bg-slate-800/80 text-slate-300 border border-slate-700/60"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="pt-4 border-t border-slate-800/80">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs text-slate-400">Rango referencial:</span>
            <span className="text-sm font-bold text-emerald-400">{gift.approxPrice}</span>
          </div>

          <div className="grid grid-cols-5 gap-2">
            <a
              href={gift.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`col-span-4 flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-medium text-sm transition-all duration-200 active:scale-[0.98] shadow-lg ${isAmazon
                ? 'bg-gradient-to-r from-mist-950 to-gray-900 hover:from-mist-700 hover:to-gray-850 text-white shadow-mist-950/20'
                : isMercadoLibre
                  ? 'bg-gradient-to-r from-yellow-400 to-amber-400 hover:from-yellow-300 hover:to-amber-300 text-slate-950 font-bold shadow-yellow-500/20'
                  : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white shadow-blue-600/20'
                }`}
            >
              {isAmazon ? (
                <AmazonIconOnly className="w-4 h-4 text-white" />
              ) : isMercadoLibre ? (
                <MercadoLibreHandshakeIcon className="w-5 h-3.5" />
              ) : (
                <Store className="w-4 h-4 text-white" />
              )}
              <span>Ver en {gift.store}</span>
              <ExternalLink className="w-4 h-4 opacity-80" />
            </a>

            <button
              onClick={handleCopy}
              title="Copiar enlace"
              aria-label="Copiar enlace del producto"
              className="col-span-1 flex items-center justify-center rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700/60 transition-colors"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

