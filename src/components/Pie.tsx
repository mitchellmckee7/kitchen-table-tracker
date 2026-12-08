import "../styles/App.css";

type Props = {
  threshold: number;
};

function Pie( { threshold }: Props ) {
  return (
    <div className="pie-chart-container">
      <span className="pie-chart-label">Meta Composition</span>
      <div className="pie-chart" style={{
        background: `conic-gradient(${threshold})`,
        }}>
          Pie Chart
      </div>
    </div>
  );
}

export default Pie;
