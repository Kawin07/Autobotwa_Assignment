export function formatTime(seconds = 0) {
  if (isNaN(seconds)) return '00:00';
  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = Math.floor(seconds % 60);
  const two = (n) => String(n).padStart(2, '0');
  return hrs > 0 ? `${two(hrs)}:${two(mins)}:${two(secs)}` : `${two(mins)}:${two(secs)}`;
}

export function saveToLocalStorage(key, value) {
  try {
    if (typeof window === 'undefined' || !('localStorage' in globalThis)) return;
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    if (typeof window !== 'undefined') console.warn('LocalStorage save failed', key, e);
  }
}

export function loadFromLocalStorage(key, fallback) {
  try {
    if (typeof window === 'undefined' || !('localStorage' in globalThis)) return fallback;
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    if (typeof window !== 'undefined') console.warn('LocalStorage load failed', key, e);
    return fallback;
  }
}
