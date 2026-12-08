import type { Game } from "../models/IGame";
import "../styles/App.css";

type Props = {
  Games: Game[];
};

function Legend( { Games } : Props ) {
  return (
    <div className="legend-container">
      <h2>Match History</h2>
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
