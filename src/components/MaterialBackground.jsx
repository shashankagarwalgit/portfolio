import React from 'react';

/**
 * Lag-Free Material 3 Ambient Surface
 * Uses pure CSS radial tonal washes, crisp dot-matrix architecture,
 * and a single GPU-only vector ornament instead of heavy CSS blur filters.
 */
const MaterialBackground = () => {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none overflow-hidden z-0 bg-[var(--md-sys-color-surface)]"
    >
      {/* Top-Right Tonal Radial Wash (Zero Blur Filter Cost) */}
      <div
        className="absolute -top-48 -right-40 w-[680px] h-[680px] sm:w-[920px] sm:h-[920px]"
        style={{
          background:
            'radial-gradient(circle at center, color-mix(in srgb, var(--md-sys-color-primary) 11%, transparent) 0%, color-mix(in srgb, var(--md-sys-color-primary-container) 7%, transparent) 38%, transparent 70%)',
        }}
      />

      {/* Bottom-Left Tertiary Tonal Wash */}
      <div
        className="absolute -bottom-56 -left-48 w-[640px] h-[640px] sm:w-[860px] sm:h-[860px]"
        style={{
          background:
            'radial-gradient(circle at center, color-mix(in srgb, var(--md-sys-color-tertiary) 9%, transparent) 0%, color-mix(in srgb, var(--md-sys-color-tertiary-container) 6%, transparent) 38%, transparent 70%)',
        }}
      />

      {/* Architectural Dot-Matrix Grid */}
      <div
        className="absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            'radial-gradient(color-mix(in srgb, var(--md-sys-color-outline-variant) 55%, transparent) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* Expressive Material 3 Geometric Ring Accent (GPU transform only) */}
      <svg
        viewBox="0 0 200 200"
        className="m3-slow-orbit hidden lg:block absolute -top-24 -right-24 w-[420px] h-[420px] opacity-[0.14] text-[var(--md-sys-color-primary)]"
        fill="none"
      >
        <path
          d="M100 10C114 10 122 24 135 28C148 32 162 24 172 34C182 44 174 58 178 71C182 84 196 92 196 106C196 120 182 128 178 141C174 154 182 168 172 178C162 188 148 180 135 184C122 188 114 202 100 202C86 202 78 188 65 184C52 180 38 188 28 178C18 168 26 154 22 141C18 128 4 120 4 106C4 92 18 84 22 71C26 58 18 44 28 34C38 24 52 32 65 28C78 24 86 10 100 10Z"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeDasharray="4 6"
        />
        <circle cx="100" cy="106" r="56" stroke="currentColor" strokeWidth="1" strokeOpacity="0.5" />
      </svg>
    </div>
  );
};

export default MaterialBackground;
