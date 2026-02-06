import './chartSetup';
import { Pie } from 'react-chartjs-2';

const CategoryPieChart = ({ data }) => {
  const chartData = {
    labels: data.map((d) => d.category),
    datasets: [
      {
        data: data.map((d) => d.amount),
        backgroundColor: data.map((d) => d.color || '#3b82f6')
      }
    ]
  };

  return <Pie data={chartData} />;
};

export default CategoryPieChart;
