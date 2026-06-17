export default function MetricCard({ icon: Icon, label, value, detail, accent = "blue" }) {
  return (
    <article className={`metric-card accent-${accent}`}>
      <div className="metric-icon">{Icon && <Icon size={21} />}</div>
      <div>
        <span>{label}</span>
        <strong>{value}</strong>
        {detail && <small>{detail}</small>}
      </div>
    </article>
  );
}
