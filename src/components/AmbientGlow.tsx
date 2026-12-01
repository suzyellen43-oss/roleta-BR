import React from 'react';

interface ParticleSpec {
  id: number;
  left: string;
  top: string;
  size: number;
  color: string;
  dur: string;
  delay: string;
}

const PARTICLES: ParticleSpec[] = [
  { id: 1, left: '10%', top: '14%', size: 2.5, color: '#FFD76A', dur: '5.6s', delay: '0s' },
  { id: 2, left: '86%', top: '16%', size: 3, color: '#F04E18', dur: '6.4s', delay: '0.8s' },
  { id: 3, left: '18%', top: '42%', size: 2, color: '#F04E18', dur: '6.8s', delay: '1.4s' },
  { id: 4, left: '82%', top: '46%', size: 2.5, color: '#FFD76A', dur: '5.9s', delay: '0.4s' },
  { id: 5, left: '12%', top: '76%', size: 2.5, color: '#FFD76A', dur: '6.2s', delay: '1.9s' },
  { id: 6, left: '88%', top: '78%', size: 2, color: '#F04E18', dur: '6.6s', delay: '1.1s' },
];

export const AmbientGlow: React.FC = () => {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
      {/* Iluminação quente estilo arena laranja e dourada */}
      <div
        className="absolute -top-24 left-1/2 -translate-x-1/2 w-[780px] h-[420px] rounded-full blur-[110px]"
        style={{
          background:
            'radial-gradient(circle, rgba(240, 78, 24, 0.34) 0%, rgba(255, 150, 38, 0.16) 45%, transparent 78%)',
        }}
      />

      {/* Feixes diagonais laranjas sutis remetendo ao banner MaxBet */}
      <div
        className="absolute top-[18%] -left-24 w-[440px] h-[440px] rounded-full blur-[130px]"
        style={{
          background:
            'radial-gradient(circle, rgba(255, 102, 36, 0.18) 0%, transparent 72%)',
        }}
      />
      <div
        className="absolute top-[22%] -right-24 w-[440px] h-[440px] rounded-full blur-[130px]"
        style={{
          background:
            'radial-gradient(circle, rgba(255, 185, 56, 0.16) 0%, transparent 72%)',
        }}
      />

      {/* Profundidade quente atrás da grade de baús */}
      <div
        className="absolute top-[54%] left-1/2 -translate-x-1/2 w-[620px] h-[340px] rounded-full blur-[120px]"
        style={{
          background:
            'radial-gradient(circle, rgba(240, 78, 24, 0.14) 0%, rgba(22, 184, 84, 0.08) 52%, transparent 78%)',
        }}
      />

      {/* Partículas luminosas */}
      {PARTICLES.map((p) => (
        <span
          key={p.id}
          className="animate-particle-float absolute rounded-full"
          style={
            {
              left: p.left,
              top: p.top,
              width: `${p.size}px`,
              height: `${p.size}px`,
              backgroundColor: p.color,
              boxShadow: `0 0 10px ${p.color}`,
              '--p-dur': p.dur,
              '--p-delay': p.delay,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
};
