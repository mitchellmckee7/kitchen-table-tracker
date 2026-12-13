import { useState } from 'react';
import type { Game } from '../models/IGame';
import { createTag } from '../services/Tags.service';
import '../styles/App.css';

type Props = {
  game: Game;
  onDelete: (gameId: number) => void;
};

function Matches({ game, onDelete }: Props) {
  const [tagInput, setTagInput] = useState<string>('');
  const [tags, setTags] = useState<string[]>([]);

  const handleAddTag = async () => {
    const trimmed = tagInput.trim();
    if (!trimmed || tags.includes(trimmed)) return;

    try {
      await createTag({ game: game.id, name: trimmed });
      setTags((prev) => [...prev, trimmed]);
      setTagInput('');
    } catch (err) {
      console.error(err);
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setTags((prev) => prev.filter((tag) => tag !== tagToRemove));
  };

  return (
    <div className="match-item">
      <div className="match-item-header">
        <div>{game.calendar.split('T')[0]}</div>
        <div>{game.minutes} minutes</div>
        <button
          type="button"
          className="delete-btn"
          onClick={() => onDelete(game.id)}
        >
          ...
        </button>
        <button
          type="button"
          className="delete-btn"
          onClick={() => onDelete(game.id)}
        >
          X
        </button>
      </div>

      <div className="players-container">
        <div className="player">{game.seat1}</div>
        <div className="player">{game.seat2}</div>
        <div className="player">{game.seat3}</div>
        <div className="player">{game.seat4}</div>
      </div>

      <div className="tag-container">
        <input
          type="text"
          value={tagInput}
          onChange={(e) => setTagInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              handleAddTag();
            }
          }}
          placeholder="Add a tag..."
        />
        {tags.length > 0 && (
          <div className="tags-list">
            {tags.map((tag) => (
              <span key={tag} className="tag-badge">
                {tag}{' '}
                <button
                  type="button"
                  onClick={() => handleRemoveTag(tag)}
                >
                  x
                </button>
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Matches;
