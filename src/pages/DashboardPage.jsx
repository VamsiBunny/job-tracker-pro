import { Award, BriefcaseBusiness, CalendarClock, CircleX, Percent } from "lucide-react";
import DashboardCharts from "../components/dashboard/DashboardCharts.jsx";
import MetricCard from "../components/ui/MetricCard.jsx";
import PageHeader from "../components/ui/PageHeader.jsx";
import StatusBadge from "../components/ui/StatusBadge.jsx";
import { useApplications } from "../context/ApplicationContext.jsx";
import { calculateMetrics } from "../utils/analytics.js";
import { formatDate } from "../utils/formatters.js";

export default function DashboardPage() {
  const { applications } = useApplications();
  const metrics = calculateMetrics(applications);
  const recentApplications = applications.slice(0, 5);

  return (
    <div className="page">
      <PageHeader
        eyebrow="Dashboard"
        title="Job Application Tracker Pro"
        description="Track your search, understand your pipeline, and keep every opportunity moving."
      />

      <section className="metric-grid" aria-label="Application metrics">
        <MetricCard
          icon={BriefcaseBusiness}
          label="Total Applications"
          value={metrics.total}
          detail="All tracked roles"
          accent="blue"
        />
        <MetricCard
          icon={CalendarClock}
          label="Interviews Scheduled"
          value={metrics.interviews}
          detail="Active interview stages"
          accent="cyan"
        />
        <MetricCard
          icon={CircleX}
          label="Rejections"
          value={metrics.rejections}
          detail="Closed opportunities"
          accent="red"
        />
        <MetricCard
          icon={Award}
          label="Offers Received"
          value={metrics.offers}
          detail="Won opportunities"
          accent="green"
        />
        <MetricCard
          icon={Percent}
          label="Success Rate"
          value={`${metrics.successRate}%`}
          detail="Offers divided by total"
          accent="violet"
        />
      </section>

      <DashboardCharts applications={applications} />

      <section className="panel">
        <div className="panel-heading">
          <h2>Recent Activity</h2>
          <span>Latest applications and status updates</span>
        </div>
        <div className="activity-list">
          {recentApplications.map((application) => (
            <article className="activity-item" key={application.id}>
              <div>
                <strong>{application.company}</strong>
                <span>
                  {application.role} · Applied {formatDate(application.appliedDate)}
                </span>
              </div>
              <StatusBadge status={application.status} />
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
