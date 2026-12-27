import { Play, Pause } from 'lucide-react';
import './Card.css';
import './PlaylistCard.css';

export default function PlaylistCard({
  playlist,
  isPlaying,
  onOpen,
  onPlay,
}) {
  return (
    <article
      className="media-card playlist-card"
      onClick={() => onOpen(playlist.id)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpen(playlist.id);
        }
      }}
      aria-label={`Open playlist ${playlist.name}`}
    >
      <div className="media-card-img-wrap">
        <img
          src={playlist.cover}
          alt={playlist.name}
          className="media-card-img"
          loading="lazy"
        />
        <button
          type="button"
          className={`card-play-btn ${isPlaying ? 'is-playing' : ''}`}
          onClick={(e) => {
            e.stopPropagation();
            onPlay(playlist.id);
          }}
          aria-label={isPlaying ? `Pause ${playlist.name}` : `Play ${playlist.name}`}
        >
          {isPlaying ? (
            <Pause size={20} fill="currentColor" strokeWidth={0} />
          ) : (
            <Play size={20} fill="currentColor" strokeWidth={0} />
          )}
        </button>
      </div>
      <h3 className="media-card-title">{playlist.name}</h3>
      <p className="media-card-subtitle">{playlist.description}</p>
    </article>
  );
}
