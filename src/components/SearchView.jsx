import { Heart } from 'lucide-react';
import AlbumCard from './AlbumCard.jsx';
import ArtistCard from './ArtistCard.jsx';
import PlaylistCard from './PlaylistCard.jsx';
import './SearchView.css';

function formatTime(secs) {
  const m = Math.floor(secs / 60);
  const s = Math.floor(secs % 60);
  return `${m}:${s < 10 ? '0' : ''}${s}`;
}

export default function SearchView({
  query,
  genres,
  tracks,
  albums,
  artists,
  playlists,
  getArtistName,
  currentTrackId,
  likedIds,
  onSelectGenre,
  onSelectTrack,
  onOpenAlbum,
  onOpenArtist,
  onOpenPlaylist,
  onPlayAlbum,
  onPlayArtist,
  onPlayPlaylist,
  onToggleLike,
}) {
  const q = query.trim().toLowerCase();

  if (!q) {
    return (
      <div className="search-view">
        <h1 className="home-greeting">Browse Categories</h1>
        <div className="genre-grid">
          {genres.map((g) => (
            <button
              key={g.id}
              className="genre-card"
              style={{ backgroundColor: g.color }}
              onClick={() => onSelectGenre(g.query)}
            >
              <span className="genre-card-title">{g.name}</span>
              <img src={g.image} alt="" className="genre-card-img" />
            </button>
          ))}
        </div>
      </div>
    );
  }

  const matchedArtists = artists.filter(
    (a) => a.name.toLowerCase().includes(q) || a.genre.toLowerCase().includes(q)
  );
  const matchedAlbums = albums.filter(
    (a) =>
      a.title.toLowerCase().includes(q) ||
      getArtistName(a.artistId).toLowerCase().includes(q) ||
      a.genre.toLowerCase().includes(q)
  );
  const matchedPlaylists = playlists.filter((p) =>
    p.name.toLowerCase().includes(q)
  );
  const matchedTracks = tracks.filter(
    (t) =>
      t.title.toLowerCase().includes(q) ||
      getArtistName(t.artistId).toLowerCase().includes(q) ||
      t.genre.toLowerCase().includes(q)
  );

  if (
    !matchedArtists.length &&
    !matchedAlbums.length &&
    !matchedPlaylists.length &&
    !matchedTracks.length
  ) {
    return (
      <div className="search-empty">
        <h2>No results for "{query}"</h2>
        <p>Try searching for The Weeknd, Arijit Singh, Alan Walker, Billie Eilish, or Ed Sheeran.</p>
      </div>
    );
  }

  return (
    <div className="search-view">
      {matchedTracks.length > 0 && (
        <section className="content-section">
          <h2 className="section-title">Songs</h2>
          <div className="search-songs-list">
            {matchedTracks.map((track) => {
              const isLiked = likedIds.includes(track.id);
              const isActive = track.id === currentTrackId;
              return (
                <div
                  key={track.id}
                  className="search-song-row"
                  onClick={() => onSelectTrack(track, matchedTracks)}
                >
                  <div className="track-main-cell">
                    <img src={track.cover} alt={track.title} className="track-thumb" />
                    <div className="track-text">
                      <span className={`track-name ${isActive ? 'playing' : ''}`}>
                        {track.title}
                      </span>
                      <button
                        className="track-artist"
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenArtist(track.artistId);
                        }}
                      >
                        {getArtistName(track.artistId)}
                      </button>
                    </div>
                  </div>
                  <div className="track-end-cell">
                    <button
                      className={`track-heart-btn ${isLiked ? 'liked' : ''}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleLike(track.id);
                      }}
                    >
                      <Heart size={15} fill={isLiked ? 'currentColor' : 'none'} />
                    </button>
                    <span>{formatTime(track.duration)}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {matchedArtists.length > 0 && (
        <section className="content-section">
          <h2 className="section-title">Artists</h2>
          <div className="cards-grid">
            {matchedArtists.map((artist) => (
              <ArtistCard
                key={artist.id}
                artist={artist}
                isPlaying={false}
                onOpen={onOpenArtist}
                onPlay={onPlayArtist}
              />
            ))}
          </div>
        </section>
      )}

      {matchedAlbums.length > 0 && (
        <section className="content-section">
          <h2 className="section-title">Albums</h2>
          <div className="cards-grid">
            {matchedAlbums.map((album) => (
              <AlbumCard
                key={album.id}
                album={album}
                artistName={getArtistName(album.artistId)}
                isPlaying={false}
                onOpen={onOpenAlbum}
                onPlay={onPlayAlbum}
              />
            ))}
          </div>
        </section>
      )}

      {matchedPlaylists.length > 0 && (
        <section className="content-section">
          <h2 className="section-title">Playlists</h2>
          <div className="cards-grid">
            {matchedPlaylists.map((pl) => (
              <PlaylistCard
                key={pl.id}
                playlist={pl}
                isPlaying={false}
                onOpen={onOpenPlaylist}
                onPlay={onPlayPlaylist}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
