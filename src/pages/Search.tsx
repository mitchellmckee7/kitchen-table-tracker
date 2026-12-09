import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { createMetagame, deleteMetagame, findMetagame } from '../services/Metagames.service';

function Search() {
  const navigateTo = useNavigate();
  const [query, setQuery] = useState<string>('');
  const [metagame, setMetagame] = useState<number>(0)

  const addMetagame = async () => {
    const metaSearch = query.trim();
    if (!metaSearch) return;

    try {
      const data = await createMetagame(metaSearch);
      if (data.id) {
        navigateTo(`/metagame/${data.id}`)
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteGame = async () => {
    if (!metagame || metagame === 0) return;

    try {
      const data = await deleteMetagame(metagame);
      if (data?.name) {
        setQuery(data.name);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const searchMetagames = async () => {
    const metaSearch = query.trim();
    if (!metaSearch) return;

    try {
      const data = await findMetagame(metaSearch);
      if (data.id) {
        setMetagame(data?.id)
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className='search-page'>
      <div className='heading'>
        <h2>Kitchen Table Tracker</h2>
      </div>
      <div className='search-controls'>
        <div className='search-btn'>What is the name of your metagame?</div>
        <input
          id="metagame"
          type="text"
          className='search-btn'
          placeholder="Enter metagame name"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button className='search-btn' onClick={searchMetagames}>Search</button>
        <Link to={`/metagame/${encodeURIComponent(metagame)}`}>Go</Link>
      </div>
      <div className='search-controls'>
        <button className='search-btn' onClick={addMetagame}>Add Meta</button>
        <button onClick={handleDeleteGame}>
          Delete Metagame: {metagame}
        </button>
      </div>
    </div>
  );
}

export default Search;
