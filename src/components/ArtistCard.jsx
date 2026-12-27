import { Play, Pause } from 'lucide-react';
import './Card.css';
import './ArtistCard.css';

export default function ArtistCard({
  artist,
  isPlaying,
  onOpen,
  onPlay,
}) {
  return (
    <article
      className="media-card artist-card"
      onClick={() => onOpen(artist.id)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpen(artist.id);
        }
      }}
      aria-label={`View artist ${artist.name}`}
    >
      <div className="media-card-img-wrap circle">
        <img
          src={artist.image}
          alt={artist.name}
          className="media-card-img"
          loading="lazy"
        />
        <button
          type="button"
          className={`card-play-btn ${isPlaying ? 'is-playing' : ''}`}
          onClick={(e) => {
            e.stopPropagation();
            onPlay(artist.id);
          }}
          aria-label={isPlaying ? `Pause ${artist.name}` : `Play ${artist.name}`}
        >
          {isPlaying ? (
            <Pause size={20} fill="currentColor" strokeWidth={0} />
          ) : (
            <Play size={20} fill="currentColor" strokeWidth={0} />
          )}
        </button>
      </div>
      <h3 className="media-card-title">{artist.name}</h3>
      <p className="media-card-subtitle">Artist</p>
    </article>
  );
}
