import { STATUS_META } from "../../utils/constants.js";

export default function StatusBadge({ status }) {
  const meta = STATUS_META[status] || STATUS_META.Applied;
  return <span className={`status-badge ${meta.className}`}>{status}</span>;
}
