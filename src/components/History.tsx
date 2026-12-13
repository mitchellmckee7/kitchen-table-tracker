import { useState, type FormEvent } from 'react';
import { useParams } from 'react-router';
import type { CreateGamePayload, Game } from '../models/IGame';
import type { CreateTagPayload } from '../models/ITag';
import '../styles/App.css';
import { createGame, deleteGame } from '../services/Games.service';
import { createTag } from '../services/Tags.service';
import MatchItem from './Matches';

type Props = {
  Games: Game[];
  onSave: () => void;
};

function History({ Games, onSave }: Props) {
  const params = useParams();
  const [showAddGame, setShowAddGame] = useState(false);

  // Form state
  const [winner, setWinner] = useState<number>(1);
  const [seat1, setSeat1] = useState<string>('');
  const [seat2, setSeat2] = useState<string>('');
  const [seat3, setSeat3] = useState<string>('');
  const [seat4, setSeat4] = useState<string>('');
  const [seatOrder, setSeatOrder] = useState<boolean>(false);
  const [date, setDate] = useState<string>('');
  const [length, setLength] = useState<number>(0);

  // Add-game form tag state
  const [tagInput, setTagInput] = useState<string>('');
  const [tags, setTags] = useState<string[]>([]);

  const toggleAddGame = () => {
    setShowAddGame((currentValue) => !currentValue);
  };

  const handleDeleteGame = async (gameId: number) => {
    try {
      await deleteGame(gameId);
      onSave();
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddTag = () => {
    const trimmed = tagInput.trim();
    if (trimmed && !tags.includes(trimmed)) {
      setTags((prev) => [...prev, trimmed]);
      setTagInput('');
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setTags((prev) => prev.filter((tag) => tag !== tagToRemove));
  };

  const handleAddGame = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const newGame: CreateGamePayload = {
      metagameId: Number(params.metagameId),
      winner,
      seat1,
      seat2,
      seat3,
      seat4,
      seatOrder,
      calendar: date,
      minutes: length,
    };

    try {
      const data = await createGame(newGame);
      const createdGameId = data?.id;

      if (createdGameId && tags.length > 0) {
        const tagPayloads: CreateTagPayload[] = tags.map((name) => ({
          game: createdGameId,
          name,
        }));
        await Promise.all(tagPayloads.map((payload) => createTag(payload)));
      }

      onSave();

      setSeat1('');
      setSeat2('');
      setSeat3('');
      setSeat4('');
      setWinner(1);
      setSeatOrder(false);
      setDate('');
      setLength(0);
      setTags([]);
      setTagInput('');
      setShowAddGame(false);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <div className="history-header">
        <h2>Match History</h2>
        <button className="delete-btn" type="button" onClick={toggleAddGame}>
          {showAddGame ? 'X' : '+'}
        </button>
      </div>

      <div className="match-history-container">
        {showAddGame && (
          <form onSubmit={handleAddGame} className="match-item add-game-form">
            <div className="match-item-header">
              <div>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                />
              </div>
              <div>
                <input
                  type="number"
                  min={0}
                  value={length}
                  onChange={(e) => setLength(Number(e.target.value))}
                  placeholder="Minutes"
                  required
                />{' '}
                minutes
              </div>
              <label>
                Seat Order:{' '}
                <input
                  type="checkbox"
                  checked={seatOrder}
                  onChange={(e) => setSeatOrder(e.target.checked)}
                />
              </label>
              <button type="submit" className="save-btn">
                Save
              </button>
              <button
                type="button"
                className="delete-btn"
                onClick={toggleAddGame}
              >
                X
              </button>
            </div>

            <div className="players-container">
              <div className="player">
                <input
                  type="text"
                  placeholder="Seat 1"
                  value={seat1}
                  onChange={(e) => setSeat1(e.target.value)}
                  required
                />
              </div>
              <div className="player">
                <input
                  type="text"
                  placeholder="Seat 2"
                  value={seat2}
                  onChange={(e) => setSeat2(e.target.value)}
                  required
                />
              </div>
              <div className="player">
                <input
                  type="text"
                  placeholder="Seat 3"
                  value={seat3}
                  onChange={(e) => setSeat3(e.target.value)}
                  required
                />
              </div>
              <div className="player">
                <input
                  type="text"
                  placeholder="Seat 4"
                  value={seat4}
                  onChange={(e) => setSeat4(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="match-item-winner">
              <label>
                Winner:{' '}
                <select
                  value={winner}
                  onChange={(e) => setWinner(Number(e.target.value))}
                >
                  <option value={0}>Draw</option>
                  <option value={1}>Seat 1</option>
                  <option value={2}>Seat 2</option>
                  <option value={3}>Seat 3</option>
                  <option value={4}>Seat 4</option>
                </select>
              </label>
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
          </form>
        )}

        {Games.map((game) => (
          <MatchItem
            key={game.id}
            game={game}
            onDelete={handleDeleteGame}
          />
        ))}
      </div>
    </div>
  );
}

export default History;
