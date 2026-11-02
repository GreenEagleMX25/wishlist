import React, { useMemo } from 'react';

export const SnowEffect: React.FC = () => {
  const snowflakes = useMemo(() => {
    return Array.from({ length: 28 }).map((_, i) => ({
      id: i,
      left: `${(i * 3.6 + Math.random() * 2).toFixed(1)}%`,
      animationDuration: `${(7 + Math.random() * 9).toFixed(1)}s`,
      animationDelay: `${(Math.random() * 8).toFixed(1)}s`,
      fontSize: `${(10 + Math.random() * 14).toFixed(0)}px`,
      opacity: 0.15 + Math.random() * 0.45,
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
      {snowflakes.map((flake) => (
        <span
          key={flake.id}
          className="snowflake"
          style={{
            left: flake.left,
            animationDuration: flake.animationDuration,
            animationDelay: flake.animationDelay,
            fontSize: flake.fontSize,
            opacity: flake.opacity,
          }}
        >
          ❄
        </span>
      ))}
    </div>
  );
};

