import { Play, Pause, Heart } from 'lucide-react';
import AlbumCard from './AlbumCard.jsx';
import ArtistCard from './ArtistCard.jsx';
import './ArtistView.css';

function formatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s < 10 ? '0' : ''}${s}`;
}

export default function ArtistView({
  artist,
  tracks,
  albums,
  otherArtists,
  isFollowed,
  currentTrackId,
  isPlaying,
  likedIds,
  onToggleFollow,
  onPlayArtist,
  onSelectTrack,
  onToggleLike,
  onOpenAlbum,
  onPlayAlbum,
  onOpenArtist,
}) {
  return (
    <div className="artist-view">
      <section className="artist-hero">
        <img src={artist.image} alt="" className="artist-hero-bg" />
        <div className="artist-hero-overlay" />
        <img src={artist.image} alt={artist.name} className="artist-hero-avatar" />

        <div className="artist-hero-info">
          <span className="artist-listeners">{artist.genre}</span>
          <h1 className="artist-name">{artist.name}</h1>
          <p className="artist-bio">{artist.bio}</p>
        </div>
      </section>

      <section className="artist-actions">
        <button className="detail-play-btn" onClick={() => onPlayArtist(artist.id)}>
          {isPlaying && tracks.some((t) => t.id === currentTrackId) ? (
            <Pause size={22} fill="currentColor" />
          ) : (
            <Play size={22} fill="currentColor" />
          )}
        </button>

        <button
          className={`follow-btn ${isFollowed ? 'following' : ''}`}
          onClick={() => onToggleFollow(artist.id)}
        >
          {isFollowed ? 'Following' : 'Follow'}
        </button>
      </section>

      <section className="content-section">
        <h2 className="section-title">Popular Songs</h2>
        <div className="artist-tracks">
          {tracks.map((track, idx) => {
            const isActive = track.id === currentTrackId;
            const isLiked = likedIds.includes(track.id);
            return (
              <div
                key={track.id}
                className={`artist-track-row ${isActive ? 'active' : ''}`}
                onClick={() => onSelectTrack(track, tracks)}
              >
                <div className="track-index-cell">
                  <span style={{ color: isActive ? '#1db954' : undefined }}>{idx + 1}</span>
                </div>
                <div className="track-main-cell">
                  <img src={track.cover} alt={track.title} className="track-thumb" />
                  <div className="track-text">
                    <span className={`track-name ${isActive ? 'playing' : ''}`}>
                      {track.title}
                    </span>
                    <span className="track-artist">{track.genre}</span>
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

      {albums.length > 0 && (
        <section className="content-section">
          <h2 className="section-title">Albums</h2>
          <div className="cards-grid">
            {albums.map((album) => (
              <AlbumCard
                key={album.id}
                album={album}
                artistName={artist.name}
                isPlaying={false}
                onOpen={onOpenAlbum}
                onPlay={onPlayAlbum}
              />
            ))}
          </div>
        </section>
      )}

      <section className="content-section">
        <h2 className="section-title">More Artists</h2>
        <div className="cards-grid">
          {otherArtists.map((rel) => (
            <ArtistCard
              key={rel.id}
              artist={rel}
              isPlaying={false}
              onOpen={onOpenArtist}
              onPlay={onPlayArtist}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
