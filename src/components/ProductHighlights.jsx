export default function ProductHighlights() {
  return (
    <>
      <style jsx>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }

        @keyframes eq-bar {
          0%, 100% { height: 20%; }
          50% { height: 100%; }
        }

        .glass-sheen::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent);
          animation: shimmer 3s infinite;
          pointer-events: none;
        }

        .group:hover {
          transform: translateY(-10px) scale(1.01) rotate(-0.3deg);
          box-shadow: 0 40px 80px rgba(124, 58, 237, 0.3), 0 0 60px rgba(236, 72, 153, 0.2);
        }

        .eq-bar {
          animation: eq-bar 1.2s ease-in-out infinite;
        }

        .play-button {
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .group:hover .play-button {
          opacity: 1;
        }

        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>

      <section id="product-highlights" aria-labelledby="product-highlights-title" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          
          <h2 id="product-highlights-title" className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-center mb-4">
            Product Highlights
          </h2>
          <p className="max-w-3xl mx-auto text-center text-slate-300 mb-12">
            Packed previews and smart micro-demos showing core PulsePlay features — designed for creators and listeners.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
            
            <article 
              role="article" 
              tabIndex={0}
              aria-labelledby="card1-title"
              className="relative group bg-slate-900/40 backdrop-blur-sm border-2 border-violet-500/30 rounded-3xl p-6 md:p-8 shadow-2xl transition-all duration-[350ms] will-change-transform hover:shadow-violet-500/50"
              style={{boxShadow: '0 20px 60px rgba(139, 92, 246, 0.3)'}}
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center mb-4">
                <svg aria-hidden="true" className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3"></path>
                </svg>
              </div>

              <h3 id="card1-title" className="text-lg md:text-xl font-semibold text-white mb-2">
                Waveform Studio
              </h3>
              <p className="text-white/70 mb-6">
                Visualize audio energy with animated bars.
              </p>

              <div className="h-44 md:h-56 bg-purple-950/30 border border-violet-500/20 rounded-xl p-6 flex items-center justify-center relative overflow-hidden glass-sheen">
                <div className="absolute top-0 right-0 w-1 h-full bg-gradient-to-b from-violet-400/60 via-pink-400/60 to-transparent"></div>
                
                <div className="flex items-end justify-center gap-2 h-32">
                  {[0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8].map((delay, i) => (
                    <div key={i} className="eq-bar w-3 bg-gradient-to-t from-pink-400 via-violet-400 to-pink-300 rounded-full" style={{animationDelay: `${delay}s`}}></div>
                  ))}
                </div>

                <div className="absolute bottom-3 left-3">
                  <span className="text-xs text-white/60 font-medium">Waveform Preview</span>
                </div>
              </div>

              <p className="text-xs text-slate-400 mt-3">
                Real-time visualization adapts to your audio
              </p>
            </article>

            <article 
              role="article" 
              tabIndex={0}
              aria-labelledby="card2-title"
              className="relative group bg-slate-900/40 backdrop-blur-sm border-2 border-blue-500/30 rounded-3xl p-6 md:p-8 shadow-2xl transition-all duration-[350ms] will-change-transform hover:shadow-blue-500/50"
              style={{boxShadow: '0 20px 60px rgba(59, 130, 246, 0.3)'}}
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center mb-4">
                <svg aria-hidden="true" className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"></path>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
              </div>

              <h3 id="card2-title" className="text-lg md:text-xl font-semibold text-white mb-2">
                Compact Mini Player
              </h3>
              <p className="text-white/70 mb-6">
                Sticky bottom mini controls while you browse.
              </p>

              <div className="h-44 md:h-56 bg-purple-950/30 border border-blue-500/20 rounded-xl p-4 flex flex-col justify-center relative overflow-hidden glass-sheen">
                <div className="absolute top-0 right-0 w-1 h-full bg-gradient-to-b from-blue-400/60 via-cyan-400/60 to-transparent"></div>
                
                <div className="flex items-center gap-3 mb-3">
                  <div className="relative w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 flex-shrink-0 overflow-hidden">
                    <div className="absolute inset-0 bg-black/20"></div>
                    <div className="absolute top-1 right-1 bg-yellow-400 text-black text-[8px] font-bold px-1 py-0.5 rounded">HQ</div>
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-white truncate">Crystal Waves</p>
                    <p className="text-[10px] text-white/60 truncate">Digital Dreams</p>
                  </div>

                  <button aria-label="Play" className="play-button w-8 h-8 rounded-full bg-white/10 flex items-center justify-center backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-colors">
                    <svg aria-hidden="true" className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z"></path>
                    </svg>
                  </button>
                </div>

                <div className="relative">
                  <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full w-1/3 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full relative">
                      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-white rounded-full shadow-lg"></div>
                    </div>
                  </div>
                  <div className="flex justify-between mt-1">
                    <span className="text-[9px] text-white/40">1:24</span>
                    <span className="text-[9px] text-white/40">3:42</span>
                  </div>
                </div>

                <div className="absolute bottom-3 left-3">
                  <span className="text-xs text-white/60 font-medium">Mini Player</span>
                </div>
              </div>

              <p className="text-xs text-slate-400 mt-3">
                Always accessible, never intrusive
              </p>
            </article>

            <article 
              role="article" 
              tabIndex={0}
              aria-labelledby="card3-title"
              className="relative group bg-slate-900/40 backdrop-blur-sm border-2 border-orange-500/30 rounded-3xl p-6 md:p-8 shadow-2xl transition-all duration-[350ms] will-change-transform hover:shadow-orange-500/50"
              style={{boxShadow: '0 20px 60px rgba(249, 115, 22, 0.3)'}}
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center mb-4">
                <svg aria-hidden="true" className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 10h16M4 14h16M4 18h16"></path>
                </svg>
              </div>

              <h3 id="card3-title" className="text-lg md:text-xl font-semibold text-white mb-2">
                Playlist Manager
              </h3>
              <p className="text-white/70 mb-6">
                Organize & reorder with native drag & drop.
              </p>

              <div className="h-44 md:h-56 bg-purple-950/30 border border-orange-500/20 rounded-xl p-3 flex flex-col gap-2 relative overflow-hidden glass-sheen">
                <div className="absolute top-0 right-0 w-1 h-full bg-gradient-to-b from-orange-400/60 via-red-400/60 to-transparent"></div>
                
                <div className="flex items-center gap-2 bg-white/5 rounded-lg p-2 border border-white/5">
                  <svg aria-hidden="true" className="w-3 h-3 text-white/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 8h16M4 16h16"></path>
                  </svg>
                  <div className="w-8 h-8 rounded bg-gradient-to-br from-violet-500 to-pink-500 flex-shrink-0"></div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] font-medium text-white truncate">First Light</p>
                    <p className="text-[8px] text-white/50 truncate">Aurora</p>
                  </div>
                </div>

                <div className="h-px bg-white/5"></div>

                <div className="flex items-center gap-2 bg-white/3 rounded-lg p-2 border border-white/5">
                  <svg aria-hidden="true" className="w-3 h-3 text-white/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 8h16M4 16h16"></path>
                  </svg>
                  <div className="w-8 h-8 rounded bg-gradient-to-br from-blue-500 to-cyan-500 flex-shrink-0"></div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] font-medium text-white truncate">Crystal Waves</p>
                    <p className="text-[8px] text-white/50 truncate">Digital Dreams</p>
                  </div>
                </div>

                <div className="h-px bg-white/5"></div>

                <div className="flex items-center gap-2 bg-white/5 rounded-lg p-2 border border-white/5">
                  <svg aria-hidden="true" className="w-3 h-3 text-white/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 8h16M4 16h16"></path>
                  </svg>
                  <div className="w-8 h-8 rounded bg-gradient-to-br from-orange-500 to-red-500 flex-shrink-0"></div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] font-medium text-white truncate">Midnight Pulse</p>
                    <p className="text-[8px] text-white/50 truncate">Night Shift</p>
                  </div>
                </div>

                <div className="absolute bottom-3 left-3">
                  <span className="text-xs text-white/60 font-medium">Playlist UI</span>
                </div>
              </div>

              <p className="text-xs text-slate-400 mt-3">
                Intuitive reordering for perfect flow
              </p>
            </article>

          </div>
        </div>
      </section>
    </>
  );
}
