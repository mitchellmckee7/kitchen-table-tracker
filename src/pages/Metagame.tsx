import { useEffect, useState } from 'react';
import { useParams } from "react-router";
import '../styles/App.css';
import Pie from '../components/Pie';
import Legend from '../components/Legend';
import History from '../components/History';
import type { Game } from '../models/IGame';
import type { Metagame } from '../models/IMetagame';
import { getGames } from '../services/Games.service';
import { getMetagame } from '../services/Metagames.service';

function Metagames() {
  let params = useParams();
  const [metagame, setMetagame] = useState<Metagame>();
  const [games, setGames] = useState<Game[]>([]);
  const [gamesWon, setGamesWon] = useState(0);
  const [gameAppearances, setGameAppearances] = useState(0);
  const [selected, setSelected] = useState('apple');
  const [date, setDate] = useState<string>('');

  const getMetagameData = async () => {
    if (!params.metagameId) return;

    try {
      const data = await getMetagame(Number(params.metagameId));
      if (data.name) {
        setMetagame(data)
      }
    } catch (err) {
      console.error(err);
    }
  };

  const getAllGames = async () => {
    try {
      const data = await getGames(Number(params.metagameId));
      setGames(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    getMetagameData();
    getAllGames();
  }, []);

  return (
    <>
        <div className='heading'>
          <h2>{metagame?.name || params.metagameId}</h2>
        </div>
          <div className='chart-container'>
            <div className='filters'>
              <div className='slider'>
                <div>Has won at least {gamesWon} games</div>
                <input id='slider' type='range' min={0} max={30} value={gamesWon}
                  onChange={(e) => setGamesWon(parseInt(e.target.value))}></input>
              </div>
              <div className='slider'>
                <div>Has appeared in at least {gameAppearances} games</div>
                <input id='slider' type='range' min={0} max={30} value={gameAppearances}
                  onChange={(e) => setGameAppearances(parseInt(e.target.value))}></input>
              </div>
              <div className='slider'>
                <div>Tags</div>
                  <select value={selected} onChange={(e) => setSelected(e.target.value)}>
                    <option value="apple">Apple</option>
                    <option value="banana">Banana</option>
                    <option value="orange">Orange</option>
                  </select>
                </div>
              <div>
                Has appeared since
                <input type="date" value={date} required
                  onChange={(e) => setDate(e.target.value)}/>
              </div>
            </div>
            <div className='chart-item'>
              <Pie threshold={0}></Pie> 
            </div>
            <div className='chart-item'>            
              <Legend threshold={0}></Legend>
            </div>
          </div>
        <History Games={games} onSave={getAllGames}></History>
    </>
  )
}

export default Metagames
