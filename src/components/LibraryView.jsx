import { Plus } from 'lucide-react';
import PlaylistCard from './PlaylistCard.jsx';
import ArtistCard from './ArtistCard.jsx';
import './LibraryView.css';

export default function LibraryView({
  playlists,
  followedArtists,
  likedCount,
  onOpenLiked,
  onOpenPlaylist,
  onOpenArtist,
  onPlayPlaylist,
  onPlayArtist,
  onOpenCreateModal,
}) {
  return (
    <div className="library-view">
      <div className="library-view-header">
        <h1 className="home-greeting">Your Library</h1>
        <button className="create-pl-cta" onClick={onOpenCreateModal}>
          <Plus size={16} />
          <span>New Playlist</span>
        </button>
      </div>

      <section className="content-section">
        <h2 className="section-title">Playlists</h2>
        <div className="cards-grid">
          <div className="liked-banner-card" onClick={onOpenLiked}>
            <h3 className="liked-banner-title">Liked Songs</h3>
            <p className="liked-banner-sub">{likedCount} saved songs</p>
          </div>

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

      {followedArtists.length > 0 && (
        <section className="content-section">
          <h2 className="section-title">Followed Artists</h2>
          <div className="cards-grid">
            {followedArtists.map((artist) => (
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
    </div>
  );
}
