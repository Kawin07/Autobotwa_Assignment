const isBrowser = () => typeof window !== 'undefined' && 'localStorage' in globalThis;

export function saveToLocalStorage(key, value) {
  try {
    if (!isBrowser()) return;
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    if (isBrowser()) console.warn('LocalStorage save failed', key, e);
  }
}

export function loadFromLocalStorage(key, fallback) {
  try {
    if (!isBrowser()) return fallback;
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    if (isBrowser()) console.warn('LocalStorage load failed', key, e);
    return fallback;
  }
}

export function throttle(fn, wait = 200) {
  let last = 0;
  let timer;
  return (...args) => {
    const now = Date.now();
    const remaining = wait - (now - last);
    if (remaining <= 0) {
      clearTimeout(timer);
      last = now;
      fn(...args);
    } else if (!timer) {
      timer = setTimeout(() => {
        last = Date.now();
        timer = undefined;
        fn(...args);
      }, remaining);
    }
  };
}

export function debounce(fn, wait = 300) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), wait);
  };
}
