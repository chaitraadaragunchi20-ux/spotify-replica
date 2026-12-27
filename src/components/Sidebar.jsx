import { Home, Search, Library, Plus, Heart, Disc3, X } from 'lucide-react';
import './Sidebar.css';

export default function Sidebar({
  activePage,
  playlists,
  likedCount,
  mobileOpen,
  onCloseMobile,
  onNavigate,
  onOpenCreateModal,
}) {
  function go(next) {
    onNavigate(next);
    onCloseMobile();
  }

  return (
    <>
      <div
        className={`sidebar-overlay ${mobileOpen ? 'show' : ''}`}
        onClick={onCloseMobile}
      />
      <aside className={`sidebar ${mobileOpen ? 'open' : ''}`}>
        <div className="sidebar-box">
          <div className="brand-row">
            <button className="brand-btn" onClick={() => go({ type: 'home' })}>
              <Disc3 size={26} color="#1db954" />
              <span>TuneFlow</span>
            </button>
            <button className="mobile-close" onClick={onCloseMobile}>
              <X size={20} />
            </button>
          </div>

          <nav className="nav-links">
            <button
              className={`nav-item ${activePage.type === 'home' ? 'active' : ''}`}
              onClick={() => go({ type: 'home' })}
            >
              <Home size={20} />
              <span>Home</span>
            </button>
            <button
              className={`nav-item ${activePage.type === 'search' ? 'active' : ''}`}
              onClick={() => go({ type: 'search' })}
            >
              <Search size={20} />
              <span>Search</span>
            </button>
          </nav>
        </div>

        <div className="sidebar-box library-box">
          <div className="library-top">
            <button
              className={`library-heading ${activePage.type === 'library' ? 'active' : ''}`}
              onClick={() => go({ type: 'library' })}
            >
              <Library size={20} />
              <span>Your Library</span>
            </button>
            <button
              className="plus-btn"
              onClick={() => {
                onOpenCreateModal();
                onCloseMobile();
              }}
              title="New playlist"
            >
              <Plus size={18} />
            </button>
          </div>

          <div className="sidebar-shortcuts">
            <button
              className="shortcut-row"
              onClick={() => {
                onOpenCreateModal();
                onCloseMobile();
              }}
            >
              <div className="shortcut-icon create">
                <Plus size={16} />
              </div>
              <div className="shortcut-text">
                <span className="shortcut-title">Create Playlist</span>
                <span className="shortcut-sub">Add your favorite songs</span>
              </div>
            </button>

            <button
              className={`shortcut-row ${activePage.type === 'liked' ? 'active' : ''}`}
              onClick={() => go({ type: 'liked' })}
            >
              <div className="shortcut-icon liked">
                <Heart size={15} fill="currentColor" />
              </div>
              <div className="shortcut-text">
                <span className="shortcut-title">Liked Songs</span>
                <span className="shortcut-sub">{likedCount} songs</span>
              </div>
            </button>
          </div>

          <div className="playlist-scroll">
            {playlists.map((pl) => (
              <button
                key={pl.id}
                className={`pl-list-item ${
                  activePage.type === 'playlist' && activePage.id === pl.id ? 'active' : ''
                }`}
                onClick={() => go({ type: 'playlist', id: pl.id })}
              >
                <img src={pl.cover} alt={pl.name} className="pl-thumb" />
                <div className="pl-info">
                  <span className="pl-name">{pl.name}</span>
                  <span className="pl-sub">Playlist • {pl.owner}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </aside>
    </>
  );
}
