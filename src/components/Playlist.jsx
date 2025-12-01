import { useRef, useState } from 'react';

export default function Playlist({
  tracks,
  currentIndex,
  onSelect,
  onReorder,
  filter = '',
}) {
  const dragItem = useRef();
  const dragOver = useRef();
  const [menuOpen, setMenuOpen] = useState(null);

  const handleDragStart = (index) => (e) => {
    dragItem.current = index;
    e.dataTransfer.effectAllowed = 'move';
  };
  const handleDragEnter = (index) => (e) => {
    dragOver.current = index;
    e.preventDefault();
  };
  const handleDrop = (e) => {
    e.preventDefault();
    const from = dragItem.current;
    const to = dragOver.current;
    if (from === undefined || to === undefined || from === to) return;
    onReorder?.(from, to);
    dragItem.current = undefined;
    dragOver.current = undefined;
  };

  const visible = tracks.filter(t =>
    !filter || t.title.toLowerCase().includes(filter.toLowerCase()) || t.artist.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <ul className="mt-4 space-y-2" role="list" aria-label="Playlist">
      {visible.map((t, iVisible) => {
        const i = tracks.indexOf(t);
        const active = i === currentIndex;
        return (
          <li
            key={t.id}
            draggable
            onDragStart={handleDragStart(i)}
            onDragEnter={handleDragEnter(i)}
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleDrop}
            onClick={() => onSelect?.(i)}
            onKeyDown={(e) => e.key === 'Enter' && onSelect?.(i)}
            tabIndex={0}
            className={`group flex items-center gap-3 p-3 rounded-2xl border cursor-pointer transition-all duration-200 ease-out backdrop-blur-sm active:scale-95 focus:outline-none focus:ring-4 focus:ring-purple-900/40 ${active ? 'border-[rgba(255,255,255,0.08)] bg-white/10 text-white border-l-4 border-l-purple-600' : 'border-[rgba(255,255,255,0.06)] bg-[rgba(255,255,255,0.03)] text-slate-200 hover:bg-white/5 hover:border-[rgba(255,255,255,0.09)]'}`}
            aria-label={`Playlist track ${t.title} by ${t.artist}`}
          >
            <img src={t.cover} alt="cover" className="w-12 h-12 object-cover rounded-md shadow-sm" />
            <div className="flex-1 overflow-hidden">
              <div className="text-sm font-semibold truncate">{t.title}</div>
              <div className="text-xs text-slate-300/80 truncate">{t.artist}</div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-400 opacity-60 cursor-grab select-none" aria-hidden="true">⋮⋮</span>
              <button
                className="opacity-60 hover:opacity-100 text-slate-200 px-2 py-1 rounded focus:outline-none focus:ring-2 focus:ring-purple-900/40"
                aria-label={`Open menu for ${t.title}`}
                onClick={(e) => { e.stopPropagation(); setMenuOpen(menuOpen === t.id ? null : t.id); }}
              >
                ⋮
              </button>
            </div>
            {menuOpen === t.id && (
              <div className="absolute mt-20 right-6 z-10 bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.08)] rounded-xl shadow-[0_10px_30px_rgba(2,6,23,0.6)] p-2 text-sm text-white backdrop-blur-sm">
                <button className="block w-full text-left px-3 py-2 rounded hover:bg-white/10" onClick={(e) => { e.stopPropagation(); setMenuOpen(null); }}>Remove</button>
                <button className="block w-full text-left px-3 py-2 rounded hover:bg-white/10" onClick={(e) => { e.stopPropagation(); setMenuOpen(null); }}>Add to queue</button>
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
