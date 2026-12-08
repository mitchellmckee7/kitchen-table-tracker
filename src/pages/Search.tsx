import { useState } from 'react';
import { Link } from 'react-router';
import { createMetagame, getMetagame } from '../services/Metagames.service';
import type { Metagame } from '../models/IMetagame';

function Search() {
  const [query, setQuery] = useState<string>('');
  const [metagame, setMetagame] = useState<string>('')

  const handleAddMeta = async () => {
    const trimmedQuery = query.trim();
    if (!trimmedQuery) return;

    try {
      const data = await createMetagame(trimmedQuery);
    } catch (err) {
      console.error(err);
    }
  };

  const searchMetagames = async () => {
    const trimmedQuery = query.trim();
    if (!trimmedQuery) return;

    try {
      const data = await getMetagame(trimmedQuery);
      setMetagame(data?.id)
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
      <button onClick={handleAddMeta}>Add Meta</button>
      <div>
        {metagame}
        <button onClick={searchMetagames}>Search</button>
      </div>
      <Link to={`/metagame/${encodeURIComponent(metagame)}`}>Go</Link>
    </>
  );
}

export default Search;
