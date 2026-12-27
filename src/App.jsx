import { useState, useEffect } from 'react';
import { Home as HomeIcon, Search as SearchIcon, Library as LibraryIcon } from 'lucide-react';
import {
  artists,
  albums,
  tracks,
  defaultPlaylists,
  genres,
} from './data/musicData.js';
import Sidebar from './components/Sidebar.jsx';
import Navbar from './components/Navbar.jsx';
import Home from './components/Home.jsx';
import SearchView from './components/SearchView.jsx';
import TrackListView from './components/TrackListView.jsx';
import ArtistView from './components/ArtistView.jsx';
import LibraryView from './components/LibraryView.jsx';
import MusicPlayer from './components/MusicPlayer.jsx';
import CreatePlaylistModal from './components/CreatePlaylistModal.jsx';

export default function App() {
  // Simple page state: home, search, library, liked, playlist, album, artist
  const [page, setPage] = useState({ type: 'home' });
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenu, setMobileMenu] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [message, setMessage] = useState('');

  // Library state
  const [likedIds, setLikedIds] = useState(['t1', 't3', 't5']);
  const [followedIds, setFollowedIds] = useState(['artist-weeknd', 'artist-arijit']);
  const [customPlaylists, setCustomPlaylists] = useState([]);

  // Demo player UI state (no actual audio plays)
  const [queue, setQueue] = useState(tracks);
  const [currentTrackId, setCurrentTrackId] = useState(tracks[0].id);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(42);
  const [volume, setVolume] = useState(70);
  const [isMuted, setIsMuted] = useState(false);
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState(false);

  const allPlaylists = [...defaultPlaylists, ...customPlaylists];
  const currentTrack = tracks.find((t) => t.id === currentTrackId) || tracks[0];

  function getArtistName(id) {
    const found = artists.find((a) => a.id === id);
    return found ? found.name : 'Unknown Artist';
  }

  function getAlbumTitle(id) {
    const found = albums.find((a) => a.id === id);
    return found ? found.title : 'Single';
  }

  function showMessage(text) {
    setMessage(text);
    setTimeout(() => {
      setMessage('');
    }, 2200);
  }

  // Move progress slider visually when Play is toggled (no sound)
  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= currentTrack.duration) {
          handleNext();
          return 0;
        }
        return prev + 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isPlaying, currentTrack.id, currentTrack.duration, shuffle, repeat]);

  function selectTrack(track, newQueue) {
    if (newQueue && newQueue.length > 0) {
      setQueue(newQueue);
    }
    if (track.id === currentTrackId) {
      setIsPlaying(!isPlaying);
    } else {
      setCurrentTrackId(track.id);
      setProgress(0);
      setIsPlaying(true);
    }
  }

  function handleNext() {
    const list = queue.length > 0 ? queue : tracks;
    if (repeat) {
      setProgress(0);
      return;
    }
    if (shuffle && list.length > 1) {
      const randomIndex = Math.floor(Math.random() * list.length);
      setCurrentTrackId(list[randomIndex].id);
      setProgress(0);
      return;
    }
    const currentIndex = list.findIndex((t) => t.id === currentTrackId);
    const nextIndex = (currentIndex + 1) % list.length;
    setCurrentTrackId(list[nextIndex].id);
    setProgress(0);
  }

  function handlePrev() {
    const list = queue.length > 0 ? queue : tracks;
    const currentIndex = list.findIndex((t) => t.id === currentTrackId);
    const prevIndex = (currentIndex - 1 + list.length) % list.length;
    setCurrentTrackId(list[prevIndex].id);
    setProgress(0);
  }

  function toggleLike(trackId) {
    if (likedIds.includes(trackId)) {
      setLikedIds(likedIds.filter((id) => id !== trackId));
      showMessage('Removed from Liked Songs');
    } else {
      setLikedIds([trackId, ...likedIds]);
      showMessage('Added to Liked Songs');
    }
  }

  function toggleFollow(artistId) {
    const name = getArtistName(artistId);
    if (followedIds.includes(artistId)) {
      setFollowedIds(followedIds.filter((id) => id !== artistId));
      showMessage(`Unfollowed ${name}`);
    } else {
      setFollowedIds([...followedIds, artistId]);
      showMessage(`Following ${name}`);
    }
  }

  function createPlaylist({ name, description, trackIds }) {
    const newPl = {
      id: 'pl-' + Date.now(),
      name,
      description,
      owner: 'Chaitra',
      cover: '/images/playlist-chill-vibes.jpg',
      trackIds,
      isCustom: true,
    };
    setCustomPlaylists([...customPlaylists, newPl]);
    setShowCreateModal(false);
    setPage({ type: 'playlist', id: newPl.id });
    showMessage(`Created "${name}"`);
  }

  function deletePlaylist(playlistId) {
    setCustomPlaylists(customPlaylists.filter((p) => p.id !== playlistId));
    setPage({ type: 'home' });
    showMessage('Playlist deleted');
  }

  function removeTrackFromPlaylist(playlistId, trackId) {
    setCustomPlaylists(
      customPlaylists.map((p) =>
        p.id === playlistId
          ? { ...p, trackIds: p.trackIds.filter((id) => id !== trackId) }
          : p
      )
    );
  }

  function addTrackToCustomPlaylist(trackId) {
    if (customPlaylists.length === 0) {
      setShowCreateModal(true);
      showMessage('Create a playlist first');
      return;
    }
    const latest = customPlaylists[customPlaylists.length - 1];
    if (latest.trackIds.includes(trackId)) {
      showMessage(`Already in "${latest.name}"`);
      return;
    }
    setCustomPlaylists(
      customPlaylists.map((p) =>
        p.id === latest.id ? { ...p, trackIds: [...p.trackIds, trackId] } : p
      )
    );
    showMessage(`Added to "${latest.name}"`);
  }

  function playPlaylist(playlistId) {
    const pl = allPlaylists.find((p) => p.id === playlistId);
    if (!pl) return;
    const plTracks = pl.trackIds
      .map((id) => tracks.find((t) => t.id === id))
      .filter(Boolean);
    if (plTracks.length > 0) {
      selectTrack(plTracks[0], plTracks);
    }
  }

  function playAlbum(albumId) {
    const albumTracks = tracks.filter((t) => t.albumId === albumId);
    if (albumTracks.length > 0) {
      selectTrack(albumTracks[0], albumTracks);
    }
  }

  function playArtist(artistId) {
    const artistTracks = tracks.filter((t) => t.artistId === artistId);
    if (artistTracks.length > 0) {
      selectTrack(artistTracks[0], artistTracks);
    }
  }

  function renderPage() {
    if (page.type === 'search') {
      return (
        <SearchView
          query={searchQuery}
          genres={genres}
          tracks={tracks}
          albums={albums}
          artists={artists}
          playlists={allPlaylists}
          getArtistName={getArtistName}
          currentTrackId={currentTrackId}
          isPlaying={isPlaying}
          likedIds={likedIds}
          onSelectGenre={setSearchQuery}
          onSelectTrack={selectTrack}
          onOpenAlbum={(id) => setPage({ type: 'album', id })}
          onOpenArtist={(id) => setPage({ type: 'artist', id })}
          onOpenPlaylist={(id) => setPage({ type: 'playlist', id })}
          onPlayAlbum={playAlbum}
          onPlayArtist={playArtist}
          onPlayPlaylist={playPlaylist}
          onToggleLike={toggleLike}
        />
      );
    }

    if (page.type === 'library') {
      return (
        <LibraryView
          playlists={allPlaylists}
          followedArtists={artists.filter((a) => followedIds.includes(a.id))}
          likedCount={likedIds.length}
          onOpenLiked={() => setPage({ type: 'liked' })}
          onOpenPlaylist={(id) => setPage({ type: 'playlist', id })}
          onOpenArtist={(id) => setPage({ type: 'artist', id })}
          onPlayPlaylist={playPlaylist}
          onPlayArtist={playArtist}
          onOpenCreateModal={() => setShowCreateModal(true)}
        />
      );
    }

    if (page.type === 'liked') {
      const likedTracks = likedIds
        .map((id) => tracks.find((t) => t.id === id))
        .filter(Boolean);
      return (
        <TrackListView
          type="Playlist"
          title="Liked Songs"
          description="Songs you saved."
          isLikedView
          owner="Chaitra"
          tracks={likedTracks}
          currentTrackId={currentTrackId}
          isPlaying={isPlaying}
          likedIds={likedIds}
          getArtistName={getArtistName}
          getAlbumTitle={getAlbumTitle}
          onPlayAll={() => likedTracks[0] && selectTrack(likedTracks[0], likedTracks)}
          onSelectTrack={selectTrack}
          onToggleLike={toggleLike}
          onOpenArtist={(id) => setPage({ type: 'artist', id })}
          onOpenAlbum={(id) => setPage({ type: 'album', id })}
          onGoHome={() => setPage({ type: 'home' })}
          onAddTrack={addTrackToCustomPlaylist}
        />
      );
    }

    if (page.type === 'playlist') {
      const pl = allPlaylists.find((p) => p.id === page.id) || allPlaylists[0];
      const plTracks = pl.trackIds
        .map((id) => tracks.find((t) => t.id === id))
        .filter(Boolean);
      return (
        <TrackListView
          type="Playlist"
          title={pl.name}
          description={pl.description}
          cover={pl.cover}
          owner={pl.owner || 'TuneFlow'}
          tracks={plTracks}
          currentTrackId={currentTrackId}
          isPlaying={isPlaying}
          likedIds={likedIds}
          getArtistName={getArtistName}
          getAlbumTitle={getAlbumTitle}
          onPlayAll={() => playPlaylist(pl.id)}
          onSelectTrack={selectTrack}
          onToggleLike={toggleLike}
          onOpenArtist={(id) => setPage({ type: 'artist', id })}
          onOpenAlbum={(id) => setPage({ type: 'album', id })}
          onGoHome={() => setPage({ type: 'home' })}
          isCustom={Boolean(pl.isCustom)}
          onDelete={() => deletePlaylist(pl.id)}
          onRemoveTrack={(tid) => removeTrackFromPlaylist(pl.id, tid)}
          onAddTrack={addTrackToCustomPlaylist}
        />
      );
    }

    if (page.type === 'album') {
      const album = albums.find((a) => a.id === page.id) || albums[0];
      const albumTracks = tracks.filter((t) => t.albumId === album.id);
      return (
        <TrackListView
          type="Album"
          title={album.title}
          description={album.description}
          cover={album.cover}
          owner={getArtistName(album.artistId)}
          meta={`${album.year} • ${album.genre}`}
          tracks={albumTracks}
          currentTrackId={currentTrackId}
          isPlaying={isPlaying}
          likedIds={likedIds}
          getArtistName={getArtistName}
          getAlbumTitle={getAlbumTitle}
          onPlayAll={() => playAlbum(album.id)}
          onSelectTrack={selectTrack}
          onToggleLike={toggleLike}
          onOpenArtist={(id) => setPage({ type: 'artist', id })}
          onOpenAlbum={(id) => setPage({ type: 'album', id })}
          onGoHome={() => setPage({ type: 'home' })}
          onAddTrack={addTrackToCustomPlaylist}
        />
      );
    }

    if (page.type === 'artist') {
      const artist = artists.find((a) => a.id === page.id) || artists[0];
      const artistTracks = tracks.filter((t) => t.artistId === artist.id);
      const artistAlbums = albums.filter((a) => a.artistId === artist.id);
      const otherArtists = artists.filter((a) => a.id !== artist.id).slice(0, 5);
      return (
        <ArtistView
          artist={artist}
          tracks={artistTracks}
          albums={artistAlbums}
          otherArtists={otherArtists}
          isFollowed={followedIds.includes(artist.id)}
          currentTrackId={currentTrackId}
          isPlaying={isPlaying}
          likedIds={likedIds}
          onToggleFollow={toggleFollow}
          onPlayArtist={playArtist}
          onSelectTrack={selectTrack}
          onToggleLike={toggleLike}
          onOpenAlbum={(id) => setPage({ type: 'album', id })}
          onPlayAlbum={playAlbum}
          onOpenArtist={(id) => setPage({ type: 'artist', id })}
        />
      );
    }

    return (
      <Home
        playlists={allPlaylists}
        albums={albums}
        artists={artists}
        recentTracks={tracks.slice(0, 6)}
        likedCount={likedIds.length}
        getArtistName={getArtistName}
        onOpenPlaylist={(id) => setPage({ type: 'playlist', id })}
        onOpenAlbum={(id) => setPage({ type: 'album', id })}
        onOpenArtist={(id) => setPage({ type: 'artist', id })}
        onOpenLiked={() => setPage({ type: 'liked' })}
        onPlayPlaylist={playPlaylist}
        onPlayAlbum={playAlbum}
        onPlayArtist={playArtist}
        onSelectTrack={(track) => selectTrack(track, tracks)}
      />
    );
  }

  return (
    <div className="app-layout">
      <Sidebar
        activePage={page}
        playlists={allPlaylists}
        likedCount={likedIds.length}
        mobileOpen={mobileMenu}
        onCloseMobile={() => setMobileMenu(false)}
        onNavigate={(nextPage) => setPage(nextPage)}
        onOpenCreateModal={() => setShowCreateModal(true)}
      />

      <main className="main-area">
        <div className="main-scroll">
          <Navbar
            page={page}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onGoHome={() => setPage({ type: 'home' })}
            onOpenMobileMenu={() => setMobileMenu(true)}
          />
          <div className="page-content">{renderPage()}</div>
        </div>
      </main>

      <MusicPlayer
        track={currentTrack}
        artistName={getArtistName(currentTrack.artistId)}
        isPlaying={isPlaying}
        progress={progress}
        volume={isMuted ? 0 : volume}
        shuffle={shuffle}
        repeat={repeat}
        isLiked={likedIds.includes(currentTrack.id)}
        onTogglePlay={() => setIsPlaying(!isPlaying)}
        onNext={handleNext}
        onPrev={handlePrev}
        onSeek={(val) => setProgress(val)}
        onVolumeChange={(val) => {
          setVolume(val);
          setIsMuted(val === 0);
        }}
        onToggleMute={() => setIsMuted(!isMuted)}
        onToggleShuffle={() => setShuffle(!shuffle)}
        onToggleRepeat={() => setRepeat(!repeat)}
        onToggleLike={() => toggleLike(currentTrack.id)}
        onOpenArtist={() => setPage({ type: 'artist', id: currentTrack.artistId })}
        onOpenAlbum={() => setPage({ type: 'album', id: currentTrack.albumId })}
      />

      <nav className="mobile-bottom-nav">
        <button
          className={`mobile-nav-item ${page.type === 'home' ? 'active' : ''}`}
          onClick={() => setPage({ type: 'home' })}
        >
          <HomeIcon size={20} />
          <span>Home</span>
        </button>
        <button
          className={`mobile-nav-item ${page.type === 'search' ? 'active' : ''}`}
          onClick={() => setPage({ type: 'search' })}
        >
          <SearchIcon size={20} />
          <span>Search</span>
        </button>
        <button
          className={`mobile-nav-item ${page.type === 'library' ? 'active' : ''}`}
          onClick={() => setPage({ type: 'library' })}
        >
          <LibraryIcon size={20} />
          <span>Library</span>
        </button>
      </nav>

      {showCreateModal && (
        <CreatePlaylistModal
          tracks={tracks}
          getArtistName={getArtistName}
          onClose={() => setShowCreateModal(false)}
          onCreate={createPlaylist}
        />
      )}

      {message && <div className="status-msg">{message}</div>}
    </div>
  );
}
