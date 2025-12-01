import { useAudio, DEMO_TRACKS } from '../contexts/AudioContext';

export default function FullScreenPlayer({ isOpen, onClose }) {
  const { 
    activeTrack, 
    isPlaying, 
    currentTime, 
    duration, 
    volume,
    isMuted,
    repeatMode,
    isShuffled,
    currentTrack, 
    playTrack, 
    previousTrack, 
    nextTrack,
    seek,
    changeVolume,
    toggleMute,
    toggleRepeat,
    toggleShuffle,
    formatTime 
  } = useAudio();

  if (!isOpen) return null;

  const progressPercentage = duration > 0 ? (currentTime / duration) * 100 : 0;

  const handleProgressClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = x / rect.width;
    const newTime = percentage * duration;
    seek(newTime);
  };

  const handleVolumeChange = (e) => {
    changeVolume(parseFloat(e.target.value));
  };

  return (
    <>
      <style jsx>{`
        .fullscreen-overlay {
          position: fixed;
          inset: 0;
          z-index: 9999;
          background: linear-gradient(135deg, #0a0e1a 0%, #1a1030 50%, #0a0e1a 100%);
          animation: fadeIn 0.3s ease-out;
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes slideUp {
          from { transform: translateY(20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }

        .content-wrapper {
          animation: slideUp 0.4s ease-out;
        }

        @keyframes rotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .album-art {
          animation: ${isPlaying ? 'rotate 20s linear infinite' : 'none'};
        }

        input[type="range"] {
          -webkit-appearance: none;
          appearance: none;
          background: linear-gradient(to right, 
            rgba(139, 92, 246, 0.8) 0%, 
            rgba(236, 72, 153, 0.8) var(--volume-percent, 100%), 
            rgba(255, 255, 255, 0.3) var(--volume-percent, 100%), 
            rgba(255, 255, 255, 0.3) 100%);
          cursor: pointer;
          height: 8px;
          border-radius: 4px;
        }

        input[type="range"]::-webkit-slider-track {
          background: transparent;
          height: 8px;
          border-radius: 4px;
        }

        input[type="range"]::-moz-range-track {
          background: transparent;
          height: 8px;
          border-radius: 4px;
        }

        input[type="range"]::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 18px;
          height: 18px;
          border-radius: 50%;
          background: linear-gradient(135deg, #8b5cf6, #ec4899);
          cursor: pointer;
          margin-top: calc((8px - 18px) / 2);
          box-shadow: 0 2px 10px rgba(139, 92, 246, 0.5);
        }

        input[type="range"]::-moz-range-thumb {
          width: 18px;
          height: 18px;
          border-radius: 50%;
          background: linear-gradient(135deg, #8b5cf6, #ec4899);
          cursor: pointer;
          border: none;
          box-shadow: 0 2px 10px rgba(139, 92, 246, 0.5);
          margin-top: 0;
        }

        .progress-bar {
          cursor: pointer;
        }

        .progress-fill {
          position: relative;
        }

        .playlist-item {
          transition: all 0.2s ease;
        }

        .playlist-item:hover {
          background: rgba(139, 92, 246, 0.1);
          transform: translateX(4px);
        }

        .playlist-item.active {
          background: rgba(139, 92, 246, 0.2);
          border-left: 3px solid #8b5cf6;
        }
      `}</style>

      <div className="fullscreen-overlay">
        <div className="h-full overflow-hidden">
          <button
            onClick={onClose}
            className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all z-50"
            aria-label="Close fullscreen player"
          >
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <div className="content-wrapper h-full flex">
            <div className="flex-1 flex flex-col items-center justify-center px-8 lg:px-16">
              <div className="max-w-2xl w-full">
                <div className="relative mb-8">
                  <div className="absolute inset-0 bg-gradient-to-br from-violet-500/30 to-pink-500/30 rounded-full blur-3xl"></div>
                  <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 mx-auto">
                    <img
                      src={currentTrack?.cover || DEMO_TRACKS[0].cover}
                      alt={currentTrack?.title}
                      className="album-art w-full h-full rounded-full object-cover shadow-2xl border-4 border-white/10"
                    />
                  </div>
                </div>

                <div className="text-center mb-8">
                  <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-3">
                    {currentTrack?.title || 'No track playing'}
                  </h1>
                  <p className="text-lg sm:text-xl text-slate-400">
                    {currentTrack?.artist || ''}
                  </p>
                  {currentTrack?.isHQ && (
                    <span className="inline-block mt-3 px-3 py-1 bg-violet-500/20 text-violet-300 text-xs font-semibold rounded-full">
                      High Quality
                    </span>
                  )}
                </div>

                <div className="mb-8">
                  <div 
                    className="progress-bar h-2 bg-white/10 rounded-full cursor-pointer group mb-3"
                    onClick={handleProgressClick}
                  >
                    <div 
                      className="progress-fill h-full bg-gradient-to-r from-violet-500 to-pink-500 rounded-full transition-all"
                      style={{ width: `${progressPercentage}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-sm text-slate-400 font-mono">
                    <span>{formatTime(currentTime)}</span>
                    <span>{formatTime(duration)}</span>
                  </div>
                </div>

                <div className="flex items-center justify-center gap-4 mb-8">
                  <button
                    onClick={toggleShuffle}
                    className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
                      isShuffled 
                        ? 'bg-violet-500/30 text-violet-300' 
                        : 'bg-white/10 text-slate-400 hover:bg-white/20'
                    }`}
                    aria-label="Toggle shuffle"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M10.59 9.17L5.41 4 4 5.41l5.17 5.17 1.42-1.41zM14.5 4l2.04 2.04L4 18.59 5.41 20 17.96 7.46 20 9.5V4h-5.5zm.33 9.41l-1.41 1.41 3.13 3.13L14.5 20H20v-5.5l-2.04 2.04-3.13-3.13z"/>
                    </svg>
                  </button>

                  <button 
                    className="w-14 h-14 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all" 
                    aria-label="Previous track"
                    onClick={previousTrack}
                  >
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M6 6h2v12H6V6zm3.5 6l8.5-6v12l-8.5-6z"/>
                    </svg>
                  </button>
                  
                  <button 
                    className="w-20 h-20 rounded-full bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center hover:scale-105 transition-transform shadow-2xl" 
                    aria-label={isPlaying ? "Pause" : "Play"}
                    onClick={() => playTrack(activeTrack)}
                  >
                    {isPlaying ? (
                      <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z"/>
                      </svg>
                    ) : (
                      <svg className="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z"/>
                      </svg>
                    )}
                  </button>
                  
                  <button 
                    className="w-14 h-14 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all" 
                    aria-label="Next track"
                    onClick={nextTrack}
                  >
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z"/>
                    </svg>
                  </button>

                  <button
                    onClick={toggleRepeat}
                    className={`w-12 h-12 rounded-full flex items-center justify-center transition-all relative ${
                      repeatMode !== 'off' 
                        ? 'bg-violet-500/30 text-violet-300' 
                        : 'bg-white/10 text-slate-400 hover:bg-white/20'
                    }`}
                    aria-label="Toggle repeat"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4z"/>
                    </svg>
                    {repeatMode === 'one' && (
                      <span className="absolute text-[10px] font-bold">1</span>
                    )}
                  </button>
                </div>

                <div className="flex items-center justify-center gap-3">
                  <button
                    onClick={toggleMute}
                    className="w-12 h-12 rounded-full bg-gradient-to-br from-violet-500/20 to-pink-500/20 hover:from-violet-500/30 hover:to-pink-500/30 flex items-center justify-center transition-all border border-white/20"
                    aria-label={isMuted ? "Unmute" : "Mute"}
                  >
                    {isMuted || volume === 0 ? (
                      <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/>
                      </svg>
                    ) : volume < 0.5 ? (
                      <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M7 9v6h4l5 5V4l-5 5H7z"/>
                      </svg>
                    ) : (
                      <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>
                      </svg>
                    )}
                  </button>

                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    value={volume}
                    onChange={handleVolumeChange}
                    className="w-32"
                    aria-label="Volume"
                    style={{'--volume-percent': `${volume * 100}%`}}
                  />
                </div>
              </div>
            </div>

            <div className="w-80 lg:w-96 bg-black/20 backdrop-blur-sm border-l border-white/10 overflow-y-auto">
              <div className="p-6">
                <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                  <svg className="w-5 h-5 text-violet-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M15 6H3v2h12V6zm0 4H3v2h12v-2zM3 16h8v-2H3v2zM17 6v8.18c-.31-.11-.65-.18-1-.18-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3V8h3V6h-5z"/>
                  </svg>
                  Up Next
                </h2>

                <div className="space-y-2">
                  {DEMO_TRACKS.map((track) => (
                    <div
                      key={track.id}
                      onClick={() => playTrack(track.id)}
                      className={`playlist-item p-3 rounded-lg cursor-pointer flex gap-3 ${
                        activeTrack === track.id ? 'active' : ''
                      }`}
                    >
                      <img
                        src={track.cover}
                        alt={track.title}
                        className="w-12 h-12 rounded object-cover flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <p className={`text-sm font-semibold truncate ${
                          activeTrack === track.id ? 'text-violet-300' : 'text-white'
                        }`}>
                          {track.title}
                        </p>
                        <p className="text-xs text-slate-400 truncate">{track.artist}</p>
                      </div>
                      {activeTrack === track.id && isPlaying && (
                        <div className="flex items-center gap-0.5">
                          <div className="w-0.5 h-3 bg-violet-400 animate-pulse"></div>
                          <div className="w-0.5 h-4 bg-violet-400 animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                          <div className="w-0.5 h-3 bg-violet-400 animate-pulse" style={{ animationDelay: '0.4s' }}></div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
