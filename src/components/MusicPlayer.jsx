import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Shuffle,
  Repeat,
  Heart,
  Volume2,
  VolumeX,
} from 'lucide-react';
import './MusicPlayer.css';

function formatTime(secs) {
  const m = Math.floor(secs / 60);
  const s = Math.floor(secs % 60);
  return `${m}:${s < 10 ? '0' : ''}${s}`;
}

export default function MusicPlayer({
  track,
  artistName,
  isPlaying,
  progress,
  volume,
  shuffle,
  repeat,
  isLiked,
  onTogglePlay,
  onNext,
  onPrev,
  onSeek,
  onVolumeChange,
  onToggleMute,
  onToggleShuffle,
  onToggleRepeat,
  onToggleLike,
  onOpenArtist,
  onOpenAlbum,
}) {
  return (
    <footer className="player-bar">
      {/* Left: Song cover and title */}
      <div className="player-left">
        <img
          src={track.cover}
          alt={track.title}
          className="player-img"
          onClick={onOpenAlbum}
        />
        <div className="player-meta">
          <button className="player-song-name" onClick={onOpenAlbum}>
            {track.title}
          </button>
          <button className="player-artist-name" onClick={onOpenArtist}>
            {artistName}
          </button>
        </div>
        <button
          className={`player-heart ${isLiked ? 'liked' : ''}`}
          onClick={onToggleLike}
          title="Like song"
        >
          <Heart size={16} fill={isLiked ? 'currentColor' : 'none'} />
        </button>
      </div>

      {/* Center: Playback controls (UI only, no sound) */}
      <div className="player-middle">
        <div className="player-buttons">
          <button
            className={`icon-btn hide-mobile ${shuffle ? 'active' : ''}`}
            onClick={onToggleShuffle}
            title="Shuffle"
          >
            <Shuffle size={16} />
          </button>
          <button className="icon-btn" onClick={onPrev} title="Previous">
            <SkipBack size={18} fill="currentColor" />
          </button>
          <button className="play-circle" onClick={onTogglePlay} title="Play / Pause (UI preview)">
            {isPlaying ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" />}
          </button>
          <button className="icon-btn" onClick={onNext} title="Next">
            <SkipForward size={18} fill="currentColor" />
          </button>
          <button
            className={`icon-btn hide-mobile ${repeat ? 'active' : ''}`}
            onClick={onToggleRepeat}
            title="Repeat"
          >
            <Repeat size={16} />
          </button>
        </div>

        <div className="progress-row">
          <span className="time-label">{formatTime(progress)}</span>
          <input
            type="range"
            className="slider"
            min="0"
            max={track.duration}
            value={Math.min(progress, track.duration)}
            onChange={(e) => onSeek(Number(e.target.value))}
          />
          <span className="time-label">{formatTime(track.duration)}</span>
        </div>
      </div>

      {/* Right: Volume slider & preview label */}
      <div className="player-right">
        <span className="demo-tag">UI Preview • No Audio</span>
        <button className="icon-btn" onClick={onToggleMute} title="Mute">
          {volume === 0 ? <VolumeX size={18} /> : <Volume2 size={18} />}
        </button>
        <input
          type="range"
          className="vol-slider"
          min="0"
          max="100"
          value={volume}
          onChange={(e) => onVolumeChange(Number(e.target.value))}
        />
      </div>
    </footer>
  );
}
