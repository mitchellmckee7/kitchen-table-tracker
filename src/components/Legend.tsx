import "../styles/App.css";

type Props = {
  threshold: number;
};

function Legend( { threshold }: Props ) {
  return (
    <div className="legend-container">
      <div className="legend-item">
        Legend Item - {threshold}
      </div>
    </div>
  );
}

export default Legend;
