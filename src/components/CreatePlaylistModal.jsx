import { useState } from 'react';
import { X } from 'lucide-react';
import './CreatePlaylistModal.css';

export default function CreatePlaylistModal({
  tracks,
  getArtistName,
  onClose,
  onCreate,
}) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [selectedIds, setSelectedIds] = useState([]);

  const toggleTrack = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = name.trim() || 'My Playlist';
    onCreate({
      name: trimmedName,
      description:
        description.trim() || 'My custom playlist.',
      trackIds: selectedIds,
    });
  };

  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="create-playlist-title"
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 id="create-playlist-title">Create playlist</h2>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        <form className="modal-form" onSubmit={handleSubmit}>
          <label className="modal-label">
            Playlist name
            <input
              type="text"
              className="modal-input"
              placeholder="e.g. Late Night Coding"
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={48}
              autoFocus
            />
          </label>

          <label className="modal-label">
            Description (optional)
            <textarea
              className="modal-textarea"
              placeholder="Add an optional description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              maxLength={140}
            />
          </label>

          <div className="modal-label">
            Add starter songs ({selectedIds.length} selected)
            <div className="modal-track-picker">
              {tracks.map((track) => (
                <label key={track.id} className="modal-track-option">
                  <input
                    type="checkbox"
                    checked={selectedIds.includes(track.id)}
                    onChange={() => toggleTrack(track.id)}
                  />
                  <span>
                    <strong>{track.title}</strong> — {getArtistName(track.artistId)}
                  </span>
                </label>
              ))}
            </div>
          </div>

          <div className="modal-actions">
            <button type="button" className="modal-btn-cancel" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="modal-btn-save">
              Create
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
