import { useEffect, useRef, useState } from 'react';
import formatTime from '../utils/formatTime';

export default function WaveformModal({ onClose }) {
  const audioRef = useRef(null);
  const [duration, setDuration] = useState(0);
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const a = audioRef.current;
    if (!a) return;
    const onLoaded = () => setDuration(a.duration);
    const onTime = () => setTime(a.currentTime);
    a.addEventListener('loadedmetadata', onLoaded);
    a.addEventListener('timeupdate', onTime);
    a.play().then(() => setPlaying(true)).catch(() => {});
    return () => {
      a.removeEventListener('loadedmetadata', onLoaded);
      a.removeEventListener('timeupdate', onTime);
    };
  }, []);

  const toggle = () => {
    const a = audioRef.current;
    if (!a) return;
    if (a.paused) { a.play(); setPlaying(true); console.log('Modal play'); } else { a.pause(); setPlaying(false); console.log('Modal pause'); }
  };

  const renderBars = (count = 20) => Array.from({ length: count }, (_, i) => <div key={i} />);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-white w-full max-w-lg rounded-2xl p-6 relative shadow-xl">
        <button onClick={onClose} className="absolute top-3 right-3 rounded-full bg-slate-100 hover:bg-slate-200 w-8 h-8 flex items-center justify-center" aria-label="Close waveform demo">×</button>
        <h3 className="text-xl font-semibold mb-4">Waveform Demo</h3>
        <div className={`waveform ${playing ? 'playing' : ''} mb-4`} aria-label="Animated waveform visual">{renderBars()}</div>
        <div className="flex items-center gap-4">
          <button onClick={toggle} className="px-4 py-2 rounded-full bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-500" aria-label="Play/Pause demo">
            {playing ? 'Pause' : 'Play'}
          </button>
          <div className="text-xs text-slate-600">{formatTime(time)} / {formatTime(duration)}</div>
        </div>
        <audio ref={audioRef} src="/sample.mp3" preload="metadata" />
        <p className="mt-4 text-xs text-slate-500">CSS waveform demo. Real-time analyser optional code available in AudioPlayer component comments.</p>
      </div>
    </div>
  );
}
