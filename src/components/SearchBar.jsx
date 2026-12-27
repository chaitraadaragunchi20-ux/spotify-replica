import { Search, X } from 'lucide-react';
import './SearchBar.css';

export default function SearchBar({ value, onChange, autoFocus = false }) {
  return (
    <div className="search-bar" role="search">
      <Search size={18} className="search-bar-icon" aria-hidden="true" />
      <input
        type="text"
        className="search-bar-input"
        placeholder="What do you want to play?"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        autoFocus={autoFocus}
        aria-label="Search songs, albums, and artists"
      />
      {value && (
        <button
          type="button"
          className="search-bar-clear"
          onClick={() => onChange('')}
          aria-label="Clear search"
        >
          <X size={16} />
        </button>
      )}
    </div>
  );
}
