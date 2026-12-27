import { Play, Pause } from 'lucide-react';
import './Card.css';
import './AlbumCard.css';

export default function AlbumCard({
  album,
  artistName,
  isPlaying,
  onOpen,
  onPlay,
}) {
  return (
    <article
      className="media-card album-card"
      onClick={() => onOpen(album.id)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpen(album.id);
        }
      }}
      aria-label={`Open album ${album.title}`}
    >
      <div className="media-card-img-wrap">
        <img
          src={album.cover}
          alt={album.title}
          className="media-card-img"
          loading="lazy"
        />
        <button
          type="button"
          className={`card-play-btn ${isPlaying ? 'is-playing' : ''}`}
          onClick={(e) => {
            e.stopPropagation();
            onPlay(album.id);
          }}
          aria-label={isPlaying ? `Pause ${album.title}` : `Play ${album.title}`}
        >
          {isPlaying ? (
            <Pause size={20} fill="currentColor" strokeWidth={0} />
          ) : (
            <Play size={20} fill="currentColor" strokeWidth={0} />
          )}
        </button>
      </div>
      <h3 className="media-card-title">{album.title}</h3>
      <p className="album-card-meta">
        <span>{album.year}</span>
        <span>•</span>
        <span>{artistName}</span>
      </p>
    </article>
  );
}
