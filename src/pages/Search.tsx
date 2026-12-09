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
    <>
      <h2>Kitchen Table Tracker</h2>
      <label htmlFor="metagame">What is the name of your metagame?</label>
      <input
        id="metagame"
        type="text"
        placeholder="Enter metagame name"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button onClick={addMetagame}>Add Meta</button>
      <div>
        <div onClick={handleDeleteGame}>
          Delete Metagame: 
          {metagame}
        </div>
        <button onClick={searchMetagames}>Search</button>
      </div>
      <Link to={`/metagame/${encodeURIComponent(metagame)}`}>Go</Link>
    </>
  );
}

export default Search;
