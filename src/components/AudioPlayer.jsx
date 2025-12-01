import { useEffect, useRef, useState, useCallback } from 'react';
import formatTime from '../utils/formatTime';
import { saveToLocalStorage, loadFromLocalStorage, debounce } from '../utils/storage';
import Playlist from './Playlist';
import MiniPlayer from './MiniPlayer';

const DEFAULT_TRACKS = [
  { id: 1, title: 'First Light', artist: 'Demo Artist', src: '/sample.mp3', cover: '/cover1.png' },
  { id: 2, title: 'Crystal Waves', artist: 'Demo Artist', src: '/sample.mp3', cover: '/cover2.png' },
  { id: 3, title: 'Midnight Pulse', artist: 'Demo Artist', src: '/sample.mp3', cover: '/cover3.png' }
];

const KEY_PLAYLIST = 'pulseplay_playlist';
const KEY_CURRENT = 'pulseplay_current';
const KEY_VOLUME = 'pulseplay_volume';

export default function AudioPlayer({ filter = '' }) {
  const audioRef = useRef(null);
  const rafRef = useRef(null);
  const seekRef = useRef(null);
  const containerRef = useRef(null);
  const [tracks, setTracks] = useState(() => loadFromLocalStorage(KEY_PLAYLIST, DEFAULT_TRACKS));
  const [currentIndex, setCurrentIndex] = useState(() => loadFromLocalStorage(KEY_CURRENT, 0));
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(() => loadFromLocalStorage(KEY_VOLUME, 0.9));
  const [muted, setMuted] = useState(false);
  const [loop, setLoop] = useState(false);
  const [shuffle, setShuffle] = useState(false);
  const [showMini, setShowMini] = useState(false);
  const [hover, setHover] = useState({ show: false, x: 0, t: 0 });

  const savePlaylist = useRef(debounce(v => saveToLocalStorage(KEY_PLAYLIST, v), 300)).current;
  const saveIndex = useRef(debounce(v => saveToLocalStorage(KEY_CURRENT, v), 300)).current;
  const saveVol = useRef(debounce(v => saveToLocalStorage(KEY_VOLUME, v), 300)).current;

  useEffect(() => { savePlaylist(tracks); }, [tracks, savePlaylist]);
  useEffect(() => { saveIndex(currentIndex); }, [currentIndex, saveIndex]);

  useEffect(() => {
    const audio = audioRef.current; if (!audio) return;
    const onLoaded = () => setDuration(audio.duration);
    const onEnded = () => nextTrack();
    audio.addEventListener('loadedmetadata', onLoaded);
    audio.addEventListener('ended', onEnded);
    return () => { audio.removeEventListener('loadedmetadata', onLoaded); audio.removeEventListener('ended', onEnded); };
  }, [currentIndex]);

  useEffect(() => {
    const region = document.getElementById('sr-track');
    if (region) region.textContent = `Selected track: ${tracks[currentIndex]?.title} by ${tracks[currentIndex]?.artist}`;
  }, [currentIndex, tracks]);

  useEffect(() => {
    const el = containerRef.current; if (!el || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { el.classList.add('player-visible'); obs.disconnect(); } }, { threshold: 0.15 });
    obs.observe(el); return () => obs.disconnect();
  }, []);

  const updateTime = useCallback(() => {
    const a = audioRef.current; if (a && !a.paused) { setTime(a.currentTime); rafRef.current = requestAnimationFrame(updateTime); }
  }, []);

  const play = () => { const a = audioRef.current; if (!a) return; a.loop = loop; a.play().then(() => { setPlaying(true); rafRef.current = requestAnimationFrame(updateTime); }).catch(()=>{}); };
  const pause = () => { const a = audioRef.current; if (!a) return; a.pause(); setPlaying(false); cancelAnimationFrame(rafRef.current); };
  const toggle = () => (playing ? pause() : play());

  const prevTrack = () => { setCurrentIndex(i => (i === 0 ? tracks.length - 1 : i - 1)); setTime(0); };
  const nextTrack = () => {
    if (shuffle) {
      setCurrentIndex(i => { if (tracks.length <= 1) return i; let r = Math.floor(Math.random() * tracks.length); if (r === i) r = (r + 1) % tracks.length; return r; });
    } else { setCurrentIndex(i => (i + 1) % tracks.length); }
    setTime(0);
  };

  useEffect(() => { pause(); const a = audioRef.current; if (a) a.currentTime = 0; }, [currentIndex]);

  const onSeekChange = (e) => { const a = audioRef.current; if (!a) return; const val = Number(e.target.value); a.currentTime = val; setTime(val); };
  const onSeekMouseMove = (e) => { const rect = e.currentTarget.getBoundingClientRect(); const ratio = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1); setHover({ show: true, x: e.clientX - rect.left, t: ratio * (duration || 0) }); };
  const onSeekMouseLeave = () => setHover(h => ({ ...h, show: false }));

  const onKeyDown = (e) => {
    if (e.code === 'Space') { e.preventDefault(); toggle(); }
    if (e.code === 'ArrowRight') { const a = audioRef.current; if (a) { a.currentTime = Math.min(a.currentTime + 5, duration); setTime(a.currentTime); } }
    if (e.code === 'ArrowLeft') { const a = audioRef.current; if (a) { a.currentTime = Math.max(a.currentTime - 5, 0); setTime(a.currentTime); } }
    if (e.code === 'ArrowUp') { e.preventDefault(); setVolume(v => Math.min(1, v + 0.05)); }
    if (e.code === 'ArrowDown') { e.preventDefault(); setVolume(v => Math.max(0, v - 0.05)); }
  };

  useEffect(() => {
    const onScroll = () => { if (!containerRef.current) return; const rect = containerRef.current.getBoundingClientRect(); setShowMini(rect.bottom < 0 || rect.top < -200); };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (typeof document !== 'undefined') document.body.style.paddingBottom = showMini ? '72px' : '';
    return () => { if (typeof document !== 'undefined') document.body.style.paddingBottom = ''; };
  }, [showMini]);

  const handleReorder = (from, to) => {
    setTracks(prev => {
      const arr = [...prev]; const [moved] = arr.splice(from, 1); arr.splice(to, 0, moved);
      if (from === currentIndex) setCurrentIndex(to);
      else if (from < currentIndex && to >= currentIndex) setCurrentIndex(ci => ci - 1);
      else if (from > currentIndex && to <= currentIndex) setCurrentIndex(ci => ci + 1);
      return arr;
    });
  };
  const selectTrack = (i) => setCurrentIndex(i);

  useEffect(() => { if (audioRef.current) audioRef.current.volume = muted ? 0 : volume; saveVol(volume); }, [volume, muted, saveVol]);

  const current = tracks[currentIndex];
  const renderBars = (count = 20) => Array.from({ length: count }, (_, i) => <div key={i} />);

  return (
    <div ref={containerRef} className="max-w-3xl mx-auto px-6 player-enter" onKeyDown={onKeyDown} tabIndex={0} aria-label="Audio player container">
      <div className="p-6 rounded-2xl bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.04)] backdrop-blur-sm shadow-[0_10px_30px_rgba(2,6,23,0.6)] relative transition-all duration-300 ease-out">
        <span id="sr-track" className="sr-only" aria-live="polite"></span>
        <div className="flex items-center gap-4">
          <div className="relative group">
            <img src={current.cover} alt={current.title + ' cover art'} className="w-24 h-24 md:w-28 md:h-28 object-cover rounded-xl shadow glow group-hover:shadow-xl transition-all duration-300" />
          </div>
          <div className="flex-1">
            <h3 className="text-xl font-semibold text-white">{current.title}</h3>
            <p className="text-sm text-slate-300">{current.artist}</p>
            <div className={`waveform mt-3 ${playing ? 'playing' : ''}`} aria-label="Animated waveform visualization">{renderBars()}</div>
          </div>
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-4 text-white">
          <button onClick={prevTrack} aria-label="Previous track" className="px-3 py-2 rounded-md bg-white/10 hover:bg-white/20 focus:outline-none focus:ring-4 focus:ring-purple-900/40 active:scale-95 transition-all duration-200">⟨⟨</button>
          <button onClick={toggle} aria-label="Play/Pause" className="px-6 py-3 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-semibold shadow-[0_10px_30px_rgba(2,6,23,0.6)] focus:outline-none focus:ring-4 focus:ring-purple-900/40 active:scale-95 transition-all duration-200">{playing ? 'Pause' : 'Play'}</button>
          <button onClick={nextTrack} aria-label="Next track" className="px-3 py-2 rounded-md bg-white/10 hover:bg-white/20 focus:outline-none focus:ring-4 focus:ring-purple-900/40 active:scale-95 transition-all duration-200">⟩⟩</button>
          <button onClick={() => setLoop(l => !l)} aria-label="Toggle loop" className={`px-3 py-2 rounded-md focus:outline-none focus:ring-4 focus:ring-purple-900/40 active:scale-95 transition-all duration-200 ${loop ? 'bg-indigo-600 text-white' : 'bg-white/10 hover:bg-white/20'}`}>Loop</button>
          <button onClick={() => setShuffle(s => !s)} aria-label="Toggle shuffle" className={`px-3 py-2 rounded-md focus:outline-none focus:ring-4 focus:ring-purple-900/40 active:scale-95 transition-all duration-200 ${shuffle ? 'bg-indigo-600 text-white' : 'bg-white/10 hover:bg-white/20'}`}>Shuffle</button>
          <div className="flex-1 min-w-[200px] relative flex items-center gap-2" onMouseMove={onSeekMouseMove} onMouseLeave={onSeekMouseLeave}>
            <input
              ref={seekRef}
              type="range"
              min={0}
              max={duration || 0}
              value={time}
              onChange={onSeekChange}
              aria-label="Seek audio position"
              role="slider"
              aria-valuemin={0}
              aria-valuemax={duration || 0}
              aria-valuenow={Math.floor(time)}
              className="w-full focus:outline-none focus:ring-4 focus:ring-purple-900/40"
            />
            {hover.show && (
              <div className="absolute -top-8" style={{ left: Math.max(0, Math.min(hover.x, (seekRef.current?.clientWidth || 0))) }}>
                <div className="text-[10px] bg-black/80 text-white px-2 py-1 rounded shadow">{formatTime(hover.t)}</div>
              </div>
            )}
            <div className="text-xs font-mono w-24 text-right text-slate-200/80">{formatTime(time)} / {formatTime(duration)}</div>
          </div>
          <div className="flex items-center gap-2">
            <button className={`px-2 py-1 rounded focus:outline-none focus:ring-4 focus:ring-purple-900/40 active:scale-95 transition-all duration-200 ${muted ? 'bg-indigo-600 text-white' : 'bg-white/10 hover:bg-white/20'}`} onClick={() => setMuted(m => !m)} aria-label="Toggle mute">{muted ? 'Unmute' : 'Mute'}</button>
            <label className="text-xs" htmlFor="volume">🔊</label>
            <input
              id="volume"
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={volume}
              onChange={e => setVolume(Number(e.target.value))}
              aria-label="Volume"
              role="slider"
              aria-valuemin={0}
              aria-valuemax={1}
              aria-valuenow={Math.round(volume * 100) / 100}
              className="focus:outline-none focus:ring-4 focus:ring-purple-900/40"
            />
          </div>
        </div>
        <audio ref={audioRef} src={current.src} preload="metadata" />
        <Playlist tracks={tracks} currentIndex={currentIndex} onSelect={selectTrack} onReorder={handleReorder} filter={filter} />
        <p className="mt-4 text-xs text-slate-300/80">Drag tracks to reorder. Space: play/pause. Arrows: seek ±5s. Enter: select track. Up/Down: volume. Shuffle/Loop available.</p>
      </div>
      {showMini && (
        <MiniPlayer
          title={current.title}
          artist={current.artist}
          cover={current.cover}
          playing={playing}
          currentTime={time}
          duration={duration}
          onToggle={toggle}
          onSeek={(val) => { const a = audioRef.current; if (a) { a.currentTime = val; setTime(val); } }}
        />
      )}
    </div>
  );
}
