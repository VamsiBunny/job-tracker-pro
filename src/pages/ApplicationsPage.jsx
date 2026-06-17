import { Plus } from "lucide-react";
import { useState } from "react";
import ApplicationFilters from "../components/applications/ApplicationFilters.jsx";
import ApplicationModal from "../components/applications/ApplicationModal.jsx";
import ApplicationTable from "../components/applications/ApplicationTable.jsx";
import EmptyState from "../components/ui/EmptyState.jsx";
import LoadingState from "../components/ui/LoadingState.jsx";
import PageHeader from "../components/ui/PageHeader.jsx";
import { useApplications } from "../context/ApplicationContext.jsx";
import { useApplicationFilters } from "../hooks/useApplicationFilters.js";

export default function ApplicationsPage() {
  const { applications, addApplication, updateApplication, deleteApplication } = useApplications();
  const { filters, filteredApplications, roles, updateFilter, resetFilters } =
    useApplicationFilters(applications);
  const [modalMode, setModalMode] = useState(null);
  const [selectedApplication, setSelectedApplication] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  function openAddModal() {
    setSelectedApplication(null);
    setModalMode("add");
  }

  function openEditModal(application) {
    setSelectedApplication(application);
    setModalMode("edit");
  }

  function closeModal() {
    setSelectedApplication(null);
    setModalMode(null);
  }

  function handleSubmit(values) {
    setIsLoading(true);
    window.setTimeout(() => {
      if (modalMode === "edit" && selectedApplication) {
        updateApplication(selectedApplication.id, values);
      } else {
        addApplication(values);
      }

      setIsLoading(false);
      closeModal();
    }, 250);
  }

  return (
    <div className="page">
      <PageHeader
        eyebrow="Applications"
        title="Manage your job pipeline"
        description="Add, update, filter, and review every application from one organized workspace."
        actions={
          <button className="btn btn-primary" type="button" onClick={openAddModal}>
            <Plus size={18} />
            Add Application
          </button>
        }
      />

      <ApplicationFilters
        filters={filters}
        roles={roles}
        onChange={updateFilter}
        onReset={resetFilters}
      />

      {isLoading && <LoadingState label="Saving application" />}

      {filteredApplications.length > 0 ? (
        <ApplicationTable
          applications={filteredApplications}
          onEdit={openEditModal}
          onDelete={deleteApplication}
        />
      ) : (
        <EmptyState
          title={applications.length ? "No matching applications" : "Start your first application"}
          description={
            applications.length
              ? "Try changing the company search, status filter, or role filter."
              : "Add a role you applied for and Job Tracker Pro will begin building your dashboard."
          }
          action={
            applications.length ? (
              <button className="btn btn-light" type="button" onClick={resetFilters}>
                Clear Filters
              </button>
            ) : (
              <button className="btn btn-primary" type="button" onClick={openAddModal}>
                <Plus size={18} />
                Add Application
              </button>
            )
          }
        />
      )}

      {modalMode && (
        <ApplicationModal
          title={modalMode === "edit" ? "Edit Application" : "Add Application"}
          application={selectedApplication}
          onSubmit={handleSubmit}
          onClose={closeModal}
        />
      )}
    </div>
  );
}
