import { useState } from "react";
import type { Game } from "../models/IGame";
import "../styles/App.css";

type Props = {
  Games: Game[];
};

function Legend( { Games } : Props ) {
  const [showAddGame, setShowAddGame] = useState(false);

  const toggleAddGame = () => {
    setShowAddGame((currentValue) => !currentValue);
  }

  return (
    <div className="legend-container">
      <h2>Match History</h2>

      <button onClick={toggleAddGame}>Add Game</button>
      <div hidden={showAddGame}>
        Add Game
      </div>

      {Games.map(game => (
        <div key={game.id} className="match-item">
          <div>{game.seat1}</div>
          <div>{game.seat2}</div>
          <div>{game.seat3}</div>
          <div>{game.seat4}</div>
        </div>
      ))}
    </div>
  );
}

export default Legend;
