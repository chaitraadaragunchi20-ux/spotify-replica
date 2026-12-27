import { Play, Pause, Heart, Clock, Plus, Trash2 } from 'lucide-react';
import './TrackListView.css';

function formatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s < 10 ? '0' : ''}${s}`;
}

export default function TrackListView({
  type,
  title,
  description,
  cover,
  isLikedView = false,
  owner,
  meta,
  tracks,
  currentTrackId,
  isPlaying,
  likedIds,
  getArtistName,
  getAlbumTitle,
  onPlayAll,
  onSelectTrack,
  onToggleLike,
  onOpenArtist,
  onOpenAlbum,
  onGoHome,
  isCustom = false,
  onDelete,
  onRemoveTrack,
  onAddTrack,
}) {
  return (
    <div className="detail-view">
      <section className="detail-hero">
        {isLikedView ? (
          <div className="detail-cover-liked">
            <Heart size={64} fill="currentColor" />
          </div>
        ) : (
          <img src={cover} alt={title} className="detail-cover" />
        )}

        <div className="detail-info">
          <span className="detail-type">{type}</span>
          <h1 className="detail-title">{title}</h1>
          {description && <p className="detail-description">{description}</p>}
          <div className="detail-meta">
            <span className="detail-meta-author">{owner}</span>
            {meta && (
              <>
                <span>•</span>
                <span>{meta}</span>
              </>
            )}
            <span>•</span>
            <span>{tracks.length} songs</span>
          </div>
        </div>
      </section>

      <section className="detail-actions">
        <button
          className="detail-play-btn"
          onClick={onPlayAll}
          disabled={tracks.length === 0}
          title="Play preview (no audio)"
        >
          {isPlaying && tracks.some((t) => t.id === currentTrackId) ? (
            <Pause size={22} fill="currentColor" />
          ) : (
            <Play size={22} fill="currentColor" />
          )}
        </button>

        {isCustom && onDelete && (
          <button className="detail-action-icon" onClick={onDelete} title="Delete playlist">
            <Trash2 size={20} />
          </button>
        )}
      </section>

      {tracks.length === 0 ? (
        <div className="detail-empty">
          <h3>No songs here yet</h3>
          <p>Add songs from any album or playlist to see them listed here.</p>
          <button className="detail-empty-btn" onClick={onGoHome}>
            Browse Home
          </button>
        </div>
      ) : (
        <div className="track-table-wrap">
          <div className="track-table-head">
            <span style={{ textAlign: 'center' }}>#</span>
            <span>Title</span>
            <span className="track-col-album">Album</span>
            <span style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <Clock size={14} />
            </span>
          </div>

          {tracks.map((track, i) => {
            const isActive = track.id === currentTrackId;
            const isLiked = likedIds.includes(track.id);
            return (
              <div
                key={track.id}
                className={`track-row ${isActive ? 'active' : ''}`}
                onClick={() => onSelectTrack(track, tracks)}
              >
                <div className="track-index-cell">
                  <span style={{ color: isActive ? '#1db954' : undefined }}>{i + 1}</span>
                </div>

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

                <button
                  className="track-album-cell"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenAlbum(track.albumId);
                  }}
                >
                  {getAlbumTitle(track.albumId)}
                </button>

                <div className="track-end-cell">
                  {isCustom && onRemoveTrack ? (
                    <button
                      className="track-add-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        onRemoveTrack(track.id);
                      }}
                      title="Remove"
                    >
                      <Trash2 size={14} />
                    </button>
                  ) : (
                    onAddTrack && (
                      <button
                        className="track-add-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          onAddTrack(track.id);
                        }}
                        title="Add to custom playlist"
                      >
                        <Plus size={14} />
                      </button>
                    )
                  )}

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
      )}
    </div>
  );
}
