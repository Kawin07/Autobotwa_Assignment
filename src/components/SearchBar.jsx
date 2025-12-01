import { useState } from 'react';

export default function SearchBar({ onChange }) {
  const [q, setQ] = useState('');
  const handle = (e) => {
    const v = e.target.value;
    setQ(v);
    onChange?.(v);
  };
  return (
    <div className="w-full mb-4">
      <label htmlFor="search" className="sr-only">Search tracks</label>
      <input
        id="search"
        type="search"
        value={q}
        onChange={handle}
        placeholder="Search tracks or artists..."
        className="w-full rounded-xl border border-white/20 bg-white/10 text-white placeholder:text-slate-400 backdrop-blur px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        aria-label="Search tracks"
      />
    </div>
  );
}
