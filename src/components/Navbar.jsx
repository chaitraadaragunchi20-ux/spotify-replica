import { ChevronLeft, ChevronRight, Menu } from 'lucide-react';
import SearchBar from './SearchBar.jsx';
import './Navbar.css';

export default function Navbar({
  page,
  searchQuery,
  onSearchChange,
  onGoHome,
  onOpenMobileMenu,
}) {
  return (
    <header className="navbar">
      <div className="navbar-left">
        <button className="circle-btn mobile-menu-trigger" onClick={onOpenMobileMenu}>
          <Menu size={18} />
        </button>

        <button className="circle-btn desktop-arrows" onClick={onGoHome} title="Back to Home">
          <ChevronLeft size={18} />
        </button>
        <button className="circle-btn desktop-arrows" onClick={onGoHome} title="Home">
          <ChevronRight size={18} />
        </button>

        {page.type === 'search' && (
          <SearchBar value={searchQuery} onChange={onSearchChange} />
        )}
      </div>

      <div className="user-badge">
        <div className="user-dot">C</div>
        <span className="user-name-text">Chaitra</span>
      </div>
    </header>
  );
}
