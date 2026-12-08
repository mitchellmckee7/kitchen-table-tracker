import { useEffect, useState } from 'react';
import { useParams } from "react-router";
import '../styles/App.css';
import Pie from '../components/Pie';
import Legend from '../components/Legend';
import History from '../components/History';
import Filters from '../components/Filters';
import type { Game } from '../models/IGame';
import { getGames } from '../services/Games.service';

function Metagame() {
  let params = useParams();
  const [value, setValue] = useState(30);
  const [games, setGames] = useState<Game[]>([])
  

  const handleGetGames = async () => {
    try {
      const data = await getGames(Number(params.metagameId));
      setGames(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    handleGetGames();
  }, []);

  return (
    <>
        <div className='heading'>
          <h2>{params.metagameId}</h2>
        </div>
          <div className='chart-container'>
            <div className='filters'>
              <div className='slider'>
                <Filters value={value}></Filters>
                <input
                  id='slider'
                  type='range'
                  min={0}
                  max={30}
                  value={value}
                  onChange={(e) => setValue(parseInt(e.target.value))}
                ></input>
              </div>
            </div>
            <div className='chart-item'>
              <Pie threshold={value}></Pie> 
            </div>
            <div className='chart-item'>            
              <Legend threshold={value}></Legend>
            </div>
          </div>
        <History Games={games} onSave={handleGetGames}></History>
    </>
  )
}

export default Metagame
