import { APPLICATION_STATUSES } from "./constants.js";

export function calculateMetrics(applications) {
  const total = applications.length;
  const interviews = applications.filter((app) =>
    ["Interview Scheduled", "Technical Round", "HR Round"].includes(app.status)
  ).length;
  const rejections = applications.filter((app) => app.status === "Rejected").length;
  const offers = applications.filter((app) => app.status === "Offer Received").length;
  const successRate = total ? Math.round((offers / total) * 100) : 0;

  return {
    total,
    interviews,
    rejections,
    offers,
    successRate
  };
}

export function getStatusDistribution(applications) {
  return APPLICATION_STATUSES.map((status) => ({
    status,
    count: applications.filter((app) => app.status === status).length
  }));
}

export function getMonthlyApplications(applications) {
  const grouped = applications.reduce((acc, app) => {
    if (!app.appliedDate) {
      return acc;
    }

    const date = new Date(`${app.appliedDate}T00:00:00`);
    const label = new Intl.DateTimeFormat("en", {
      month: "short",
      year: "2-digit"
    }).format(date);

    acc[label] = (acc[label] || 0) + 1;
    return acc;
  }, {});

  return Object.entries(grouped).map(([month, count]) => ({ month, count }));
}
