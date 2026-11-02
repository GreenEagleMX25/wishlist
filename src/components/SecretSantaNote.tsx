import React from 'react';
import { Info, CheckCircle2, ShieldCheck } from 'lucide-react';

export const SecretSantaNote: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto my-10 p-6 rounded-2xl bg-gradient-to-br from-slate-900/90 to-slate-950 border border-slate-800 shadow-xl">
      <div className="flex items-start gap-4">
        <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 shrink-0">
          <Info className="w-6 h-6" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-white mb-1 flex items-center gap-2">
            Notas para mi Amigo Secreto 🎅
          </h3>
          <p className="text-sm text-slate-300 leading-relaxed mb-4">
            Todas las opciones seleccionadas tienen envío rápido a través de <strong>Amazon</strong> o <strong>Mercado Libre</strong>.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-300">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Colores estándar (Negro) para evitar confusiones</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Sin problemas de tallas o medidas especiales</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Enlaces directos verificados a productos oficiales</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Diferentes rangos de precio para que elijas</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

