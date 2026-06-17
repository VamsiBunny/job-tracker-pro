export function formatDate(dateString) {
  if (!dateString) {
    return "Not set";
  }

  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric"
  }).format(new Date(`${dateString}T00:00:00`));
}

export function formatCurrency(value) {
  const numericValue = Number(value);
  if (!numericValue) {
    return "Not provided";
  }

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  }).format(numericValue);
}

export function getRelativeAge(dateString) {
  if (!dateString) {
    return "No date";
  }

  const start = new Date(`${dateString}T00:00:00`);
  const today = new Date();
  const days = Math.max(0, Math.ceil((today - start) / (1000 * 60 * 60 * 24)));

  if (days === 0) {
    return "Today";
  }

  return `${days} day${days === 1 ? "" : "s"} ago`;
}
