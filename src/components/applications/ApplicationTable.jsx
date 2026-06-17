import { Eye, Pencil, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { formatCurrency, formatDate, getRelativeAge } from "../../utils/formatters.js";
import StatusBadge from "../ui/StatusBadge.jsx";

export default function ApplicationTable({ applications, onEdit, onDelete }) {
  return (
    <div className="table-shell">
      <table className="table align-middle application-table">
        <thead>
          <tr>
            <th>Company</th>
            <th>Role</th>
            <th>Status</th>
            <th>Applied</th>
            <th>Salary</th>
            <th className="text-end">Actions</th>
          </tr>
        </thead>
        <tbody>
          {applications.map((application) => (
            <tr key={application.id}>
              <td>
                <div className="company-cell">
                  <strong>{application.company}</strong>
                  <span>{application.location || "Location flexible"}</span>
                </div>
              </td>
              <td>{application.role}</td>
              <td>
                <StatusBadge status={application.status} />
              </td>
              <td>
                <div className="date-cell">
                  <span>{formatDate(application.appliedDate)}</span>
                  <small>{getRelativeAge(application.appliedDate)}</small>
                </div>
              </td>
              <td>{formatCurrency(application.salary)}</td>
              <td>
                <div className="table-actions">
                  <Link
                    className="icon-button"
                    to={`/applications/${application.id}`}
                    aria-label={`View ${application.company}`}
                    title="View details"
                  >
                    <Eye size={16} />
                  </Link>
                  <button
                    className="icon-button"
                    type="button"
                    onClick={() => onEdit(application)}
                    aria-label={`Edit ${application.company}`}
                    title="Edit"
                  >
                    <Pencil size={16} />
                  </button>
                  <button
                    className="icon-button danger"
                    type="button"
                    onClick={() => onDelete(application.id)}
                    aria-label={`Delete ${application.company}`}
                    title="Delete"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
