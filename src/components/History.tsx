import { useState, type FormEvent } from 'react';
import { useParams } from 'react-router';
import type { CreateGamePayload, Game } from '../models/IGame';
import '../styles/App.css';
import { createGame, deleteGame } from '../services/Games.service';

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

  const handleAddGame = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const newGame: CreateGamePayload = {
      metagameId: Number(params.metagameId), // Remove Number() if metagameId is a string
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
      onSave();
      console.log('Game created:', data);
      
      // Reset form and hide it after successful submission
      setSeat1('');
      setSeat2('');
      setSeat3('');
      setSeat4('');
      setWinner(1);
      setSeatOrder(false);
      setDate('');
      setLength(0);
      setShowAddGame(false);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <div className="history-header">
        <h2>Match History</h2>
        <button className='delete-btn' type="button" onClick={toggleAddGame}>
          {showAddGame ? 'X' : '+'}
        </button>
      </div>

      {showAddGame && (
        <form onSubmit={handleAddGame} className="add-game-form">
          <h3>Add Game</h3>

          <div>
            <label>
              Seat 1:
              <input
                type="text"
                value={seat1}
                onChange={(e) => setSeat1(e.target.value)}
                required
              />
            </label>
          </div>

          <div>
            <label>
              Seat 2:
              <input
                type="text"
                value={seat2}
                onChange={(e) => setSeat2(e.target.value)}
                required
              />
            </label>
          </div>

          <div>
            <label>
              Seat 3:
              <input
                type="text"
                value={seat3}
                onChange={(e) => setSeat3(e.target.value)}
                required
              />
            </label>
          </div>

          <div>
            <label>
              Seat 4:
              <input
                type="text"
                value={seat4}
                onChange={(e) => setSeat4(e.target.value)}
                required
              />
            </label>
          </div>

          <div>
            <label>
              Winner (Seat #):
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

          <div>
            <label>
              Seat Order Known/Tracked:
              <input
                type="checkbox"
                checked={seatOrder}
                onChange={(e) => setSeatOrder(e.target.checked)}
              />
            </label>
          </div>

          <div>
            <label>
              Date:
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
              />
            </label>
          </div>

          <div>
            <label>
              Length (turns/minutes):
              <input
                type="number"
                min={0}
                value={length}
                onChange={(e) => setLength(Number(e.target.value))}
                required
              />
            </label>
          </div>

          <button type="submit">Save Game</button>
        </form>
      )}

      {Games.map((game) => (
        <div key={game.id} className="match-item">
          <div className='match-item-header'>
            <div>{game.calendar.split('T')[0]}</div>
            <div>{game.minutes} minutes</div>
            <button className='delete-btn' onClick={() => handleDeleteGame(game.id)}>...</button>
            <button className='delete-btn' onClick={() => handleDeleteGame(game.id)}>X</button>
          </div>
          <div className='players-container'>
            <div className='player'>{game.seat1}</div>
            <div className='player'>{game.seat2}</div>
            <div className='player'>{game.seat3}</div>
            <div className='player'>{game.seat4}</div>
          </div>
          
        </div>
      ))}
    </div>
  );
}

export default History;
