export function formatTime(seconds = 0) {
  if (Number.isNaN(seconds) || seconds === Infinity) return '00:00';
  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = Math.floor(seconds % 60);
  const two = (n) => String(n).padStart(2, '0');
  return hrs > 0 ? `${two(hrs)}:${two(mins)}:${two(secs)}` : `${two(mins)}:${two(secs)}`;
}

export default formatTime;
