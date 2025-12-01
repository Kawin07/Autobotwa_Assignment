import Hero from '../components/Hero';
import Features from '../components/Features';
import ProductHighlights from '../components/ProductHighlights';
import SearchBar from '../components/SearchBar';
import PlaylistSection from '../components/PlaylistSection';
import ContactSection from '../components/ContactSection';
import Footer from '../components/Footer';
import { useRef, useState } from 'react';

export default function HomePage() {
  const playerRef = useRef(null);
  const [showDemo, setShowDemo] = useState(false);
  const [filter, setFilter] = useState('');

  const scrollToPlayer = () => {
    if (playerRef.current) {
      playerRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <Hero onWatchDemo={() => { setShowDemo(true); console.log('Open demo modal'); }} />
      <Features />
      <ProductHighlights />
      <PlaylistSection />
      <ContactSection />
      <Footer />

      {showDemo && (
        <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/60" onClick={() => setShowDemo(false)} />
          <div className="relative z-10 w-full max-w-xl rounded-2xl border border-white/10 bg-white/5 backdrop-blur p-6 text-white">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">PulsePlay Demo</h3>
              <button onClick={() => setShowDemo(false)} aria-label="Close demo" className="px-3 py-1 rounded-md border border-white/10 hover:bg-white/10">Close</button>
            </div>
            <p className="text-slate-300 text-sm mb-3">This is a placeholder demo modal. Insert the real AudioPlayer or waveform analyser here when ready.</p>
            <div className="h-40 rounded-xl border border-white/10 bg-black/30 flex items-center justify-center text-slate-400">Demo content placeholder</div>
          </div>
        </div>
      )}
    </>
  );
}
