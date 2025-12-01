import { createContext, useContext, useState, useRef, useEffect } from 'react';

const AudioContext = createContext();

export const DEMO_TRACKS = [
  { 
    id: 1, 
    title: 'Whatever She Wants', 
    artist: 'Bryson Tiller', 
    duration: '03:12', 
    cover: 'https://imgs.search.brave.com/UNlLpOIbRNcKmi9lsW69hfMh_Jkq9LW-fdAEBjZnxbY/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly91cGxv/YWQud2lraW1lZGlh/Lm9yZy93aWtpcGVk/aWEvZW4vdGh1bWIv/OC84YS9Ccnlzb25f/VGlsbGVyXy1fV2hh/dGV2ZXJfU2hlX1dh/bnRzLmpwZy8yNTBw/eC1Ccnlzb25fVGls/bGVyXy1fV2hhdGV2/ZXJfU2hlX1dhbnRz/LmpwZw', 
    audioSrc: '/Bryson Tiller - Whatever She Wants.mp3',
    isHQ: true 
  },
  { 
    id: 2, 
    title: 'Timeless', 
    artist: 'The Weeknd', 
    duration: '04:18', 
    cover: 'https://imgs.search.brave.com/9YGTn7Rp_JyClGHvy4IBgjMOAxFaAuAFmu3QNXi_mds/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzLzQxLzcy/LzdjLzQxNzI3Y2Jl/MzUxYmFjOWE2MTUw/MWIxNmU2MjNmMTU5/LmpwZw', 
    audioSrc: '/The Weeknd - Timeless.mp3',
    isHQ: true 
  },
  { 
    id: 3, 
    title: 'We Don\'t Talk Anymore', 
    artist: 'Charlie Puth feat. Selena Gomez', 
    duration: '02:55', 
    cover: 'https://imgs.search.brave.com/I3Rhswv3oOaT8oPCSeq3P_-WC5SQRYZeY-qTBurTr2E/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLmRp/c2NvZ3MuY29tLzZq/RDNPTXJ3WTBvNXNN/TlRwank1VnRtY1dm/enRJeGtIbm42ZVlU/eUxoSUkvcnM6Zml0/L2c6c20vcTo0MC9o/OjMwMC93OjMwMC9j/ek02THk5a2FYTmpi/MmR6L0xXUmhkR0Zp/WVhObExXbHQvWVdk/bGN5OVNMVGt4T1RN/MC9NVGt0TVRRM09E/Y3hNakF4L015MDFN/VE00TG1wd1pXYy5q/cGVn', 
    audioSrc: '/Charlie Puth - We Don t Talk Anymore (feat. Selena Gomez).mp3',
    isHQ: false 
  }
];

export function AudioProvider({ children }) {
  const [activeTrack, setActiveTrack] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [repeatMode, setRepeatMode] = useState('off');
  const [isShuffled, setIsShuffled] = useState(false);
  const audioRef = useRef(null);
  const prevVolumeRef = useRef(1);

  const formatTime = (seconds) => {
    if (!seconds || isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const playTrack = (trackId) => {
    const track = DEMO_TRACKS.find(t => t.id === trackId);
    if (!track) return;

    if (activeTrack === trackId && isPlaying) {
      audioRef.current?.pause();
      setIsPlaying(false);
    } else if (activeTrack === trackId && !isPlaying) {
      audioRef.current?.play();
      setIsPlaying(true);
    } else {
      setActiveTrack(trackId);
      setIsPlaying(true);
      
      if (audioRef.current) {
        audioRef.current.src = track.audioSrc;
        audioRef.current.load();
        audioRef.current.play().catch(err => console.error('Playback error:', err));
      }
    }
  };

  const previousTrack = () => {
    const currentIndex = DEMO_TRACKS.findIndex(t => t.id === activeTrack);
    if (currentIndex > 0) {
      playTrack(DEMO_TRACKS[currentIndex - 1].id);
    } else {
      playTrack(DEMO_TRACKS[DEMO_TRACKS.length - 1].id);
    }
  };

  const nextTrack = () => {
    if (isShuffled) {
      let randomIndex;
      do {
        randomIndex = Math.floor(Math.random() * DEMO_TRACKS.length);
      } while (DEMO_TRACKS[randomIndex].id === activeTrack && DEMO_TRACKS.length > 1);
      playTrack(DEMO_TRACKS[randomIndex].id);
      return;
    }

    const currentIndex = DEMO_TRACKS.findIndex(t => t.id === activeTrack);
    if (currentIndex < DEMO_TRACKS.length - 1) {
      playTrack(DEMO_TRACKS[currentIndex + 1].id);
    } else {
      playTrack(DEMO_TRACKS[0].id);
    }
  };

  const seek = (time) => {
    if (audioRef.current) {
      audioRef.current.currentTime = time;
      setCurrentTime(time);
    }
  };

  const changeVolume = (newVolume) => {
    const vol = Math.max(0, Math.min(1, newVolume));
    setVolume(vol);
    if (audioRef.current) {
      audioRef.current.volume = vol;
    }
    if (vol > 0 && isMuted) {
      setIsMuted(false);
    }
  };

  const toggleMute = () => {
    if (isMuted) {
      setIsMuted(false);
      setVolume(prevVolumeRef.current);
      if (audioRef.current) {
        audioRef.current.volume = prevVolumeRef.current;
      }
    } else {
      setIsMuted(true);
      prevVolumeRef.current = volume;
      setVolume(0);
      if (audioRef.current) {
        audioRef.current.volume = 0;
      }
    }
  };

  const toggleRepeat = () => {
    setRepeatMode(prev => {
      if (prev === 'off') return 'all';
      if (prev === 'all') return 'one';
      return 'off';
    });
  };

  const toggleShuffle = () => {
    setIsShuffled(prev => !prev);
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateTime = () => setCurrentTime(audio.currentTime);
    const updateDuration = () => setDuration(audio.duration);
    const handleEnded = () => {
      if (repeatMode === 'one') {
        audio.currentTime = 0;
        audio.play();
      } else if (repeatMode === 'all') {
        nextTrack();
      } else {
        const currentIndex = DEMO_TRACKS.findIndex(t => t.id === activeTrack);
        if (currentIndex < DEMO_TRACKS.length - 1) {
          nextTrack();
        } else {
          setIsPlaying(false);
        }
      }
    };

    audio.addEventListener('timeupdate', updateTime);
    audio.addEventListener('loadedmetadata', updateDuration);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', updateTime);
      audio.removeEventListener('loadedmetadata', updateDuration);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [activeTrack]);

  const currentTrack = DEMO_TRACKS.find(t => t.id === activeTrack);

  return (
    <AudioContext.Provider value={{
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
      formatTime,
      audioRef
    }}>
      {children}
      <audio ref={audioRef} preload="metadata" />
    </AudioContext.Provider>
  );
}

export function useAudio() {
  const context = useContext(AudioContext);
  if (!context) {
    throw new Error('useAudio must be used within AudioProvider');
  }
  return context;
}
