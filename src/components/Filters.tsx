import { useState } from "react";
import "../styles/App.css";

type Props = {
  title: string
};

function Filters( {title} : Props ) {
  const [value, setValue] = useState(30);

  return (
    <div className='slider'>
      <label htmlFor='slider'>{title} {value} games</label>
      <input
        id='slider'
        type='range'
        min={0}
        max={30}
        value={value}
        onChange={(e) => setValue(parseInt(e.target.value))}
      ></input>
    </div>
  );
}

export default Filters;
