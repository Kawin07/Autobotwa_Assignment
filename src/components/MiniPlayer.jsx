import { useState } from 'react';
import { useAudio, DEMO_TRACKS } from '../contexts/AudioContext';
import FullScreenPlayer from './FullScreenPlayer';

export default function MiniPlayer() {
  const [isFullScreen, setIsFullScreen] = useState(false);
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

  if (!activeTrack) return null;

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
        @keyframes wave {
          0%, 100% { transform: scaleY(0.5); }
          50% { transform: scaleY(1); }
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

        input[type="range"] {
          -webkit-appearance: none;
          appearance: none;
          background: linear-gradient(to right, 
            rgba(139, 92, 246, 0.8) 0%, 
            rgba(236, 72, 153, 0.8) var(--volume-percent, 100%), 
            rgba(255, 255, 255, 0.3) var(--volume-percent, 100%), 
            rgba(255, 255, 255, 0.3) 100%);
          cursor: pointer;
          height: 6px;
          border-radius: 3px;
        }

        input[type="range"]::-webkit-slider-track {
          background: transparent;
          height: 6px;
          border-radius: 3px;
        }

        input[type="range"]::-moz-range-track {
          background: transparent;
          height: 6px;
          border-radius: 3px;
        }

        input[type="range"]::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: linear-gradient(135deg, #8b5cf6, #ec4899);
          cursor: pointer;
          margin-top: -4px;
        }

        input[type="range"]::-moz-range-thumb {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: linear-gradient(135deg, #8b5cf6, #ec4899);
          cursor: pointer;
          border: none;
        }

        input[type="range"]::-webkit-slider-thumb:hover {
          box-shadow: 0 0 10px rgba(139, 92, 246, 0.5);
        }

        input[type="range"]::-moz-range-thumb:hover {
          box-shadow: 0 0 10px rgba(139, 92, 246, 0.5);
        }

        .progress-bar {
          cursor: pointer;
        }

        .progress-bar:hover .progress-fill::after {
          opacity: 1;
        }

        .progress-fill {
          position: relative;
        }

        .progress-fill::after {
          content: '';
          position: absolute;
          right: 0;
          top: 50%;
          transform: translateY(-50%);
          width: 12px;
          height: 12px;
          background: linear-gradient(135deg, #8b5cf6, #ec4899);
          border-radius: 50%;
          opacity: 0;
          transition: opacity 0.2s;
          box-shadow: 0 2px 8px rgba(139, 92, 246, 0.4);
        }

        @media (prefers-reduced-motion: reduce) {
          .waveform-bar {
            animation: none !important;
          }
        }
      `}</style>

      <div className="fixed bottom-0 left-0 right-0 z-50 bg-gradient-to-r from-violet-500/10 via-pink-500/10 to-violet-500/10 border-t border-white/10 backdrop-blur-xl shadow-2xl">
        <div 
          className="progress-bar h-1 bg-white/5 cursor-pointer group"
          onClick={handleProgressClick}
        >
          <div 
            className="progress-fill h-full bg-gradient-to-r from-violet-500 to-pink-500 transition-all relative"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4">
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-lg overflow-hidden flex-shrink-0 shadow-lg">
              <img 
                src={currentTrack?.cover || DEMO_TRACKS[0].cover}
                alt="Now playing" 
                className="w-full h-full object-cover"
              />
            </div>
            
            <div 
              className="flex-1 min-w-0 cursor-pointer hover:opacity-80 transition-opacity"
              onClick={() => setIsFullScreen(true)}
            >
              <p className="text-sm sm:text-base font-semibold text-white truncate">{currentTrack?.title || 'Select a track'}</p>
              <p className="text-xs sm:text-sm text-slate-400 truncate">{currentTrack?.artist || 'No track playing'}</p>
            </div>
            
            <div className="hidden md:flex items-end gap-1 h-8 flex-shrink-0">
              <div className={`waveform-bar w-1 bg-violet-400 rounded-full ${isPlaying ? '' : 'opacity-50'}`} style={{ height: '40%' }}></div>
              <div className={`waveform-bar w-1 bg-violet-400 rounded-full ${isPlaying ? '' : 'opacity-50'}`} style={{ height: '80%' }}></div>
              <div className={`waveform-bar w-1 bg-pink-400 rounded-full ${isPlaying ? '' : 'opacity-50'}`} style={{ height: '60%' }}></div>
              <div className={`waveform-bar w-1 bg-pink-400 rounded-full ${isPlaying ? '' : 'opacity-50'}`} style={{ height: '90%' }}></div>
            </div>

            <div className="hidden lg:flex items-center gap-2 flex-shrink-0">
              <button
                onClick={toggleShuffle}
                className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                  isShuffled 
                    ? 'bg-violet-500/30 text-violet-300' 
                    : 'bg-white/5 text-slate-400 hover:bg-white/10'
                }`}
                aria-label="Toggle shuffle"
                title={isShuffled ? 'Shuffle on' : 'Shuffle off'}
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M10.59 9.17L5.41 4 4 5.41l5.17 5.17 1.42-1.41zM14.5 4l2.04 2.04L4 18.59 5.41 20 17.96 7.46 20 9.5V4h-5.5zm.33 9.41l-1.41 1.41 3.13 3.13L14.5 20H20v-5.5l-2.04 2.04-3.13-3.13z"/>
                </svg>
              </button>

              <button
                onClick={toggleRepeat}
                className={`w-8 h-8 rounded-full flex items-center justify-center transition-all relative ${
                  repeatMode !== 'off' 
                    ? 'bg-violet-500/30 text-violet-300' 
                    : 'bg-white/5 text-slate-400 hover:bg-white/10'
                }`}
                aria-label="Toggle repeat"
                title={repeatMode === 'off' ? 'Repeat off' : repeatMode === 'all' ? 'Repeat all' : 'Repeat one'}
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4z"/>
                </svg>
                {repeatMode === 'one' && (
                  <span className="absolute text-[8px] font-bold">1</span>
                )}
              </button>
            </div>
            
            <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
              <button 
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors" 
                aria-label="Previous track"
                onClick={previousTrack}
              >
                <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6 6h2v12H6V6zm3.5 6l8.5-6v12l-8.5-6z"/>
                </svg>
              </button>
              
              <button 
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center hover:scale-105 transition-transform shadow-lg" 
                aria-label={isPlaying ? "Pause" : "Play"}
                onClick={() => playTrack(activeTrack)}
              >
                {isPlaying ? (
                  <svg className="w-4 h-4 sm:w-5 sm:h-5 text-white" aria-hidden="true" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z"/>
                  </svg>
                ) : (
                  <svg className="w-4 h-4 sm:w-5 sm:h-5 text-white ml-0.5" aria-hidden="true" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z"/>
                  </svg>
                )}
              </button>
              
              <button 
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors" 
                aria-label="Next track"
                onClick={nextTrack}
              >
                <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z"/>
                </svg>
              </button>
            </div>

            <div className="hidden md:flex items-center gap-2 flex-shrink-0">
              <button
                onClick={toggleMute}
                className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500/20 to-pink-500/20 hover:from-violet-500/30 hover:to-pink-500/30 flex items-center justify-center transition-all border border-white/20"
                aria-label={isMuted ? "Unmute" : "Mute"}
              >
                {isMuted || volume === 0 ? (
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/>
                  </svg>
                ) : volume < 0.5 ? (
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M7 9v6h4l5 5V4l-5 5H7z"/>
                  </svg>
                ) : (
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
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
                className="w-20"
                aria-label="Volume"
                style={{'--volume-percent': `${volume * 100}%`}}
              />
            </div>
            
            <div className="text-xs sm:text-sm text-slate-400 flex-shrink-0 hidden sm:block font-mono">
              {formatTime(currentTime)} / {formatTime(duration)}
            </div>
          </div>
        </div>
      </div>

      <FullScreenPlayer isOpen={isFullScreen} onClose={() => setIsFullScreen(false)} />
    </>
  );
}
