import { useState } from 'react';
import { useAudio, DEMO_TRACKS } from '../contexts/AudioContext';

export default function PlaylistSection() {
  const { activeTrack, isPlaying, playTrack } = useAudio();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTracks = DEMO_TRACKS.filter(track => {
    const query = searchQuery.toLowerCase().trim();
    if (!query) return true;
    return (
      track.title.toLowerCase().includes(query) ||
      track.artist.toLowerCase().includes(query)
    );
  });

  return (
    <>
      <style jsx global>{`
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }
        
        @keyframes wave {
          0%, 100% { transform: scaleY(0.5); }
          50% { transform: scaleY(1); }
        }
        
        .album-art-wrapper {
          position: relative;
          overflow: hidden;
        }
        
        .album-art-wrapper::after {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
          transform: translateX(-100%);
        }
        
        .album-art-wrapper:hover::after {
          animation: shimmer 1.5s ease-in-out;
        }
        
        .play-button-active {
          animation: pulse 2s ease-in-out infinite;
        }
        
        .track-row {
          transition: transform .18s ease, box-shadow .18s ease, background .18s ease;
        }
        
        .track-row:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 32px rgba(0, 0, 0, 0.4), 0 0 0 1px rgba(255, 255, 255, 0.08);
          background: rgba(255, 255, 255, 0.06) !important;
        }
        
        .track-row:active {
          transform: translateY(-2px);
        }
        
        .waveform-bar {
          animation: wave 1.2s ease-in-out infinite;
        }
        
        .waveform-bar:nth-child(2) {
          animation-delay: 0.2s;
        }
        
        .waveform-bar:nth-child(3) {
          animation-delay: 0.4s;
        }
        
        .waveform-bar:nth-child(4) {
          animation-delay: 0.6s;
        }
        
        .shadow-premium {
          box-shadow: 0 30px 60px rgba(2, 6, 23, 0.6);
        }
        
        @media (prefers-reduced-motion: reduce) {
          *,
          *::before,
          *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>

      <div id="playlist" className="max-w-5xl mx-auto px-6 py-20">
        <div className="mb-8">
          <div className="relative mb-6">
            <input 
              type="text" 
              placeholder="Search your music..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-12 sm:h-14 pl-14 pr-6 rounded-full bg-white/5 border border-white/10 text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-violet-500/50 transition-all shadow-inner"
              aria-label="Search playlist"
            />
            <svg className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" aria-hidden="true" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-2">Playlist</h2>
          <p className="text-lg text-slate-400">Your saved tracks & queue</p>
        </div>

        <div className="bg-gradient-to-b from-white/[0.03] to-white/[0.02] backdrop-blur-md border border-white/6 rounded-3xl p-6 shadow-premium relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
          
          {filteredTracks.length === 0 ? (
            <div className="text-center py-16">
              <svg className="w-16 h-16 text-slate-600 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <h3 className="text-xl font-semibold text-slate-300 mb-2">No Results Found</h3>
              <p className="text-slate-500">Sorry, the requested song is currently unavailable.</p>
            </div>
          ) : (
            <div role="list" className="space-y-1">
              {filteredTracks.map((track, index) => (
              <div key={track.id}>
                <div 
                  role="listitem" 
                  tabIndex={0} 
                  className={`track-row flex items-center gap-4 p-4 sm:p-5 rounded-2xl bg-white/[0.03] ${
                    activeTrack === track.id ? 'border-l-4 border-violet-500' : ''
                  } relative cursor-pointer`}
                  style={activeTrack === track.id ? { boxShadow: '0 6px 24px rgba(124,58,237,0.12)' } : {}}
                  onClick={() => playTrack(track.id)}
                >
                  <div className="album-art-wrapper relative w-18 h-18 sm:w-20 sm:h-20 rounded-xl overflow-hidden flex-shrink-0 transform-gpu will-change-transform">
                    <img 
                      src={track.cover}
                      alt={`${track.title} album art`}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-black/40 to-transparent pointer-events-none"></div>
                    {track.isHQ && (
                      <div className="absolute top-1.5 right-1.5 bg-violet-500/90 backdrop-blur-sm text-white text-[10px] font-bold px-1.5 py-0.5 rounded">HQ</div>
                    )}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="text-sm sm:text-base font-semibold text-slate-200 truncate">{track.title}</h3>
                      <span className="text-xs text-slate-400 flex-shrink-0">{track.duration}</span>
                    </div>
                    <p className="text-xs text-slate-400 truncate">{track.artist}</p>
                  </div>
                  
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <button 
                      className={`w-10 h-10 rounded-full flex items-center justify-center hover:scale-105 transition-transform shadow-lg ${
                        activeTrack === track.id && isPlaying
                          ? 'play-button-active bg-gradient-to-br from-violet-500 to-pink-500' 
                          : 'bg-white/10 hover:bg-white/15 transition-all'
                      }`}
                      aria-label={activeTrack === track.id && isPlaying ? `Pause ${track.title}` : `Play ${track.title}`}
                      onClick={(e) => { e.stopPropagation(); playTrack(track.id); }}
                    >
                      {activeTrack === track.id && isPlaying ? (
                        <svg className="w-4 h-4 text-white" aria-hidden="true" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z"/>
                        </svg>
                      ) : (
                        <svg className="w-4 h-4 text-white ml-0.5" aria-hidden="true" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z"/>
                        </svg>
                      )}
                    </button>
                    
                    <button className="p-2 rounded-lg hover:bg-white/6 transition-colors" aria-label={`More options for ${track.title}`}>
                      <svg className="w-5 h-5 text-slate-400" aria-hidden="true" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/>
                      </svg>
                    </button>
                    
                    <div className="cursor-grab p-2 hover:bg-white/6 rounded-lg transition-colors" aria-label="Drag to reorder">
                      <svg className="w-4 h-4 text-slate-500" aria-hidden="true" fill="currentColor" viewBox="0 0 24 24">
                        <circle cx="9" cy="6" r="1.5"/>
                        <circle cx="9" cy="12" r="1.5"/>
                        <circle cx="9" cy="18" r="1.5"/>
                        <circle cx="15" cy="6" r="1.5"/>
                        <circle cx="15" cy="12" r="1.5"/>
                        <circle cx="15" cy="18" r="1.5"/>
                      </svg>
                    </div>
                  </div>
                </div>

                {index < filteredTracks.length - 1 && <div className="border-b border-white/8"></div>}
              </div>
            ))}
          </div>
          )}
        </div>
      </div>
    </>
  );
}
