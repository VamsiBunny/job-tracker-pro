import { Search, X } from "lucide-react";
import { APPLICATION_STATUSES } from "../../utils/constants.js";

export default function ApplicationFilters({ filters, roles, onChange, onReset }) {
  return (
    <section className="filter-bar" aria-label="Application filters">
      <div className="search-field">
        <Search size={18} />
        <input
          type="search"
          value={filters.search}
          onChange={(event) => onChange("search", event.target.value)}
          placeholder="Search company"
          aria-label="Search by company name"
        />
      </div>

      <select
        className="form-select"
        value={filters.status}
        onChange={(event) => onChange("status", event.target.value)}
        aria-label="Filter by status"
      >
        <option>All</option>
        {APPLICATION_STATUSES.map((status) => (
          <option key={status}>{status}</option>
        ))}
      </select>

      <select
        className="form-select"
        value={filters.role}
        onChange={(event) => onChange("role", event.target.value)}
        aria-label="Filter by role"
      >
        <option>All</option>
        {roles.map((role) => (
          <option key={role}>{role}</option>
        ))}
      </select>

      <button className="btn btn-light reset-button" type="button" onClick={onReset}>
        <X size={16} />
        Reset
      </button>
    </section>
  );
}
