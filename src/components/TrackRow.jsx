export default function TrackRow({ coverSrc = '/cover1.png', title, artist, isActive, onClick }) {
  return (
    <div
      onClick={onClick}
      className={`w-full cursor-pointer flex items-center gap-3 p-3 rounded-xl border transition-all duration-200 ${
        isActive ? 'bg-white/5 border-white/20' : 'bg-transparent border-white/10 hover:bg-white/5'
      }`}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onClick?.(); } }}
      aria-label={`Select track ${title} by ${artist}`}
    >
      <div className="w-12 h-12 rounded-lg overflow-hidden shrink-0">
        <img src={coverSrc} alt="Track cover" className="w-full h-full object-cover" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-sm font-medium text-white truncate">{title}</div>
        <div className="text-xs text-slate-400 truncate">{artist}</div>
      </div>
      <div>
        <button
          type="button"
          aria-label="More actions"
          className="px-2 py-1 rounded-md border border-white/10 text-slate-300 hover:bg-white/10"
          onClick={(e) => { e.stopPropagation(); console.log('Track actions for', title); }}
        >
          •••
        </button>
      </div>
    </div>
  );
}
