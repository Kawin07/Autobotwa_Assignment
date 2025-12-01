import React, { useCallback } from 'react';
import styles from './Hero.module.css';

export default function Hero({ onWatchDemo }) {
  const handlePrimaryCta = useCallback(() => {
    const el = typeof document !== 'undefined' ? document.getElementById('playlist') : null;
    if (el) {
      const yOffset = -80;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  }, []);

  const handleSecondary = useCallback(() => {
    onWatchDemo?.();
  }, [onWatchDemo]);

  const waveBars = Array.from({ length: 8 });

  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-20" aria-label="Hero section">
      <div className="max-w-7xl w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="flex flex-col justify-center space-y-8">
            <div>
              <h1 className="text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight text-white mb-6">
                Your music,
                {' '}
                <span className="bg-gradient-to-r from-violet-500 to-pink-500 bg-clip-text text-transparent">
                  amplified
                </span>
              </h1>
              <p className="text-lg lg:text-xl text-slate-400 leading-relaxed max-w-md">
                Experience crystal-clear audio with intelligent curation and seamless playback across all your devices.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <button
                type="button"
                aria-label="Start listening for free"
                className={`${styles['gradient-cta']} px-8 py-3 rounded-full font-semibold text-white shadow-lg whitespace-nowrap focus:outline-none focus:ring-4 focus:ring-purple-900/40 active:scale-95 transition-all`}
                onClick={handlePrimaryCta}
              >
                Start Listening Free
              </button>
            </div>

            <div className="pt-4 border-t border-slate-700">
              <p className="text-sm text-slate-500 mb-3">Trusted by 2.5M+ music lovers</p>
              <div className="flex gap-2" aria-label="User avatars">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                  </svg>
                </div>
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                  </svg>
                </div>
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                  </svg>
                </div>
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                  </svg>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center">
            <div className="w-full max-w-sm">
              <div className={styles['album-art']} aria-label="Album artwork container">
                <img
                  src="https://imgs.search.brave.com/NtDPULZWY6GvMtFnDj-uwGlRDH8MI8Sl0BhohAhj9dM/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWcu/ZnJlZXBpay5jb20v/cHJlbWl1bS1waG90/by9oZWFkcGhvbmVz/LXdpdGgtbXVzaWMt/bm90ZXMtaGVhZGJh/bmQtcHVycGxlLWJh/Y2tncm91bmRfMTIw/NDQ1MC0xODQ1My5q/cGc_c2VtdD1haXNf/aHlicmlkJnc9NzQw/JnE9ODA"
                  alt="Album artwork"
                  className="w-full h-full object-cover opacity-50"
                />
              </div>

              <div className={styles['waveform']} aria-label="Animated waveform visualization">
                {waveBars.map((_, i) => (
                  <div key={i} className={styles['wave-bar']} />
                ))}
              </div>

              <div className="mt-8 text-center">
                <h3 className="text-lg font-semibold text-white">Now Playing</h3>
                <p className="text-sm text-slate-400 mt-2">Ethereal Nights • Ambient Dreams</p>
                <p className="text-xs text-slate-500 mt-1" aria-live="polite">2:45 / 4:32</p>
              </div>
            </div>

            <div className="mt-12 w-full max-w-sm bg-slate-800/50 backdrop-blur border border-slate-700 rounded-lg p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-xs text-slate-400 uppercase tracking-wider">Audio Quality</p>
                  <p className="text-2xl font-bold text-white mt-1">Lossless</p>
                </div>
                <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
                </svg>
              </div>
              <p className="text-sm text-slate-400">Premium audio streaming at up to 320kbps</p>
            </div>
          </div>
        </div>
      </div>

      <span className="sr-only">Hero section with CTAs and a waveform visualization</span>
    </section>
  );
}

export { Hero };
