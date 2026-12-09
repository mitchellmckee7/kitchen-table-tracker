import { useEffect, useState } from 'react';
import { useParams } from "react-router";
import '../styles/App.css';
import Pie from '../components/Pie';
import Legend from '../components/Legend';
import History from '../components/History';
import Filters from '../components/Filters';
import type { Game } from '../models/IGame';
import type { Metagame } from '../models/IMetagame';
import { getGames } from '../services/Games.service';
import { getMetagame } from '../services/Metagames.service';

function Metagames() {
  let params = useParams();
  const [metagame, setMetagame] = useState<Metagame>()
  const [games, setGames] = useState<Game[]>([])
  const [date, setDate] = useState<string>('');

  const getMetagameData = async () => {
    if (!params.metagameId) return;

    try {
      const data = await getMetagame(Number(params.metagameId));
      if (data.id) {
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
              <Filters title='Appeared in at least'></Filters>
              <Filters title='Has won at least'></Filters>
              <div>
                <label>
                  Has appeared since
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    required
                  />
                </label>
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
