import './chartSetup';
import { Line } from 'react-chartjs-2';

const TrendLineChart = ({ labels, balance }) => {
  const data = {
    labels,
    datasets: [
      {
        label: 'Balance',
        data: balance,
        borderColor: '#3b82f6',
        backgroundColor: 'rgba(59,130,246,0.2)',
        tension: 0.3
      }
    ]
  };

  return <Line data={data} />;
};

export default TrendLineChart;
