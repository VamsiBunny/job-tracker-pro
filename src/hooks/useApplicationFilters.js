import { useMemo, useState } from "react";

export function useApplicationFilters(applications) {
  const [filters, setFilters] = useState({
    search: "",
    status: "All",
    role: "All"
  });

  const roles = useMemo(() => {
    return Array.from(new Set(applications.map((app) => app.role).filter(Boolean))).sort();
  }, [applications]);

  const filteredApplications = useMemo(() => {
    const searchTerm = filters.search.trim().toLowerCase();

    return applications.filter((app) => {
      const matchesSearch = !searchTerm || app.company.toLowerCase().includes(searchTerm);
      const matchesStatus = filters.status === "All" || app.status === filters.status;
      const matchesRole = filters.role === "All" || app.role === filters.role;

      return matchesSearch && matchesStatus && matchesRole;
    });
  }, [applications, filters]);

  function updateFilter(name, value) {
    setFilters((current) => ({
      ...current,
      [name]: value
    }));
  }

  function resetFilters() {
    setFilters({
      search: "",
      status: "All",
      role: "All"
    });
  }

  return {
    filters,
    filteredApplications,
    roles,
    updateFilter,
    resetFilters
  };
}
