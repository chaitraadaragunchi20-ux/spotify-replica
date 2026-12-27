import { Heart, Play } from 'lucide-react';
import PlaylistCard from './PlaylistCard.jsx';
import AlbumCard from './AlbumCard.jsx';
import ArtistCard from './ArtistCard.jsx';
import './Home.css';

export default function Home({
  playlists,
  albums,
  artists,
  recentTracks,
  likedCount,
  getArtistName,
  onOpenPlaylist,
  onOpenAlbum,
  onOpenArtist,
  onOpenLiked,
  onPlayPlaylist,
  onPlayAlbum,
  onPlayArtist,
  onSelectTrack,
}) {
  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

  return (
    <div className="home-view">
      <section>
        <h1 className="home-greeting">{greeting}</h1>
        <span className="demo-notice">
          TuneFlow UI Project — visual preview only, audio playback is disabled
        </span>

        <div className="quick-grid">
          <div className="quick-card" onClick={onOpenLiked}>
            <div className="quick-card-liked">
              <Heart size={22} fill="currentColor" />
            </div>
            <span className="quick-card-title">Liked Songs ({likedCount})</span>
          </div>

          {playlists.slice(0, 5).map((pl) => (
            <div
              key={pl.id}
              className="quick-card"
              onClick={() => onOpenPlaylist(pl.id)}
            >
              <img src={pl.cover} alt={pl.name} className="quick-card-img" />
              <span className="quick-card-title">{pl.name}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="content-section">
        <h2 className="section-title">Popular Playlists</h2>
        <div className="cards-grid">
          {playlists.map((pl) => (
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

      <section className="content-section">
        <h2 className="section-title">Recently Played</h2>
        <div className="cards-grid">
          {recentTracks.map((track) => (
            <div
              key={track.id}
              className="media-card"
              onClick={() => onSelectTrack(track)}
            >
              <div className="media-card-img-wrap">
                <img src={track.cover} alt={track.title} className="media-card-img" />
                <button
                  type="button"
                  className="card-play-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectTrack(track);
                  }}
                >
                  <Play size={18} fill="currentColor" />
                </button>
              </div>
              <h3 className="media-card-title">{track.title}</h3>
              <p className="media-card-subtitle">{getArtistName(track.artistId)}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="content-section">
        <h2 className="section-title">Popular Albums</h2>
        <div className="cards-grid">
          {albums.map((album) => (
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

      <section className="content-section">
        <h2 className="section-title">Popular Artists</h2>
        <div className="cards-grid">
          {artists.map((artist) => (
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

      <footer className="simple-footer">
        TuneFlow • Spotify-inspired React UI project (no real music streaming)
      </footer>
    </div>
  );
}
