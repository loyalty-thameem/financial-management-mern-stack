import './chartSetup';
import { Bar } from 'react-chartjs-2';

const MonthlyBarChart = ({ labels, income, expense }) => {
  const data = {
    labels,
    datasets: [
      {
        label: 'Income',
        data: income,
        backgroundColor: '#22c55e'
      },
      {
        label: 'Expense',
        data: expense,
        backgroundColor: '#ef4444'
      }
    ]
  };

  return <Bar data={data} />;
};

export default MonthlyBarChart;
