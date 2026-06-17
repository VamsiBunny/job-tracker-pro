import {
  ArcElement,
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  Tooltip
} from "chart.js";
import { Bar, Doughnut } from "react-chartjs-2";
import { getMonthlyApplications, getStatusDistribution } from "../../utils/analytics.js";

ChartJS.register(ArcElement, BarElement, CategoryScale, LinearScale, Tooltip, Legend);

const chartPalette = ["#2563eb", "#0891b2", "#f59e0b", "#7c3aed", "#dc2626", "#16a34a"];

export default function DashboardCharts({ applications }) {
  const statusDistribution = getStatusDistribution(applications);
  const monthlyApplications = getMonthlyApplications(applications);

  const doughnutData = {
    labels: statusDistribution.map((item) => item.status),
    datasets: [
      {
        data: statusDistribution.map((item) => item.count),
        backgroundColor: chartPalette,
        borderWidth: 0
      }
    ]
  };

  const barData = {
    labels: monthlyApplications.map((item) => item.month),
    datasets: [
      {
        label: "Applications",
        data: monthlyApplications.map((item) => item.count),
        backgroundColor: "#2563eb",
        borderRadius: 8,
        maxBarThickness: 44
      }
    ]
  };

  const commonOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          boxWidth: 10,
          usePointStyle: true
        }
      }
    }
  };

  return (
    <div className="chart-grid">
      <section className="chart-panel">
        <div className="panel-heading">
          <h2>Status Distribution</h2>
          <span>Pipeline health</span>
        </div>
        <div className="chart-box">
          <Doughnut data={doughnutData} options={commonOptions} />
        </div>
      </section>

      <section className="chart-panel">
        <div className="panel-heading">
          <h2>Applications Over Time</h2>
          <span>Monthly activity</span>
        </div>
        <div className="chart-box">
          <Bar
            data={barData}
            options={{
              ...commonOptions,
              scales: {
                y: {
                  beginAtZero: true,
                  ticks: {
                    precision: 0
                  }
                }
              }
            }}
          />
        </div>
      </section>
    </div>
  );
}
