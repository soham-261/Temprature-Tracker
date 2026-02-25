import React from 'react';

const ParticleBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0" aria-hidden="true">
      {/* Hero background image */}
      <img
        src="/assets/generated/hero-bg.dim_1920x1080.png"
        alt=""
        className="absolute inset-0 w-full h-full object-cover opacity-20"
      />

      {/* Gradient overlay */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(135deg, oklch(0.10 0.02 265 / 0.95) 0%, oklch(0.14 0.03 255 / 0.90) 50%, oklch(0.12 0.025 270 / 0.95) 100%)',
        }}
      />

      {/* Floating orbs */}
      <div
        className="orb-1 absolute rounded-full opacity-20"
        style={{
          width: '500px',
          height: '500px',
          top: '-100px',
          left: '-100px',
          background: 'radial-gradient(circle, #22d3ee 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />
      <div
        className="orb-2 absolute rounded-full opacity-15"
        style={{
          width: '600px',
          height: '600px',
          bottom: '-150px',
          right: '-150px',
          background: 'radial-gradient(circle, #f97316 0%, transparent 70%)',
          filter: 'blur(80px)',
        }}
      />
      <div
        className="orb-3 absolute rounded-full opacity-10"
        style={{
          width: '400px',
          height: '400px',
          top: '40%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          background: 'radial-gradient(circle, #a855f7 0%, transparent 70%)',
          filter: 'blur(70px)',
        }}
      />

      {/* Subtle grid */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `
            linear-gradient(rgba(34, 211, 238, 0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(34, 211, 238, 0.3) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />
    </div>
  );
};

export default ParticleBackground;
