import '../styles/globals.css';
import { useEffect } from 'react';
import { AudioProvider } from '../contexts/AudioContext';
import MiniPlayer from '../components/MiniPlayer';

export default function App({ Component, pageProps }) {
  useEffect(() => {
  }, []);
  return (
    <AudioProvider>
      <Component {...pageProps} />
      <MiniPlayer />
    </AudioProvider>
  );
}
