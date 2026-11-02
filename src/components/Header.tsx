import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="relative pt-12 pb-8 px-4 text-center max-w-4xl mx-auto">
      {/* Main Title */}
      <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white mb-4">
        Mi Lista de <span className="bg-gradient-to-r from-red-500 via-rose-400 to-amber-300 bg-clip-text text-transparent">Deseos</span> 🎁
      </h1>

      {/* Subtitle / Note */}
      <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed mb-6">
        ¡Hola! Si te tocó regalarme a mí, aquí tienes mis opciones de regalo preferidas con sus enlaces directos (mejor que el pdf jaja).
      </p>

    </header>
  );
};

