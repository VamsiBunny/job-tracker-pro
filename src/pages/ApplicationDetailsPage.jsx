import { ArrowLeft, ExternalLink, Mail, MapPin, UserRound } from "lucide-react";
import { Link, useNavigate, useParams } from "react-router-dom";
import EmptyState from "../components/ui/EmptyState.jsx";
import PageHeader from "../components/ui/PageHeader.jsx";
import StatusBadge from "../components/ui/StatusBadge.jsx";
import { useApplications } from "../context/ApplicationContext.jsx";
import { formatCurrency, formatDate } from "../utils/formatters.js";

export default function ApplicationDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getApplicationById } = useApplications();
  const application = getApplicationById(id);

  if (!application) {
    return (
      <div className="page">
        <EmptyState
          title="Application not found"
          description="This record may have been deleted or the link may be incorrect."
          action={
            <Link className="btn btn-primary" to="/applications">
              Back to Applications
            </Link>
          }
        />
      </div>
    );
  }

  return (
    <div className="page">
      <PageHeader
        eyebrow="Application Details"
        title={application.company}
        description={application.role}
        actions={
          <button className="btn btn-light" type="button" onClick={() => navigate(-1)}>
            <ArrowLeft size={18} />
            Back
          </button>
        }
      />

      <section className="details-layout">
        <article className="details-main panel">
          <div className="details-title-row">
            <div>
              <h2>{application.role}</h2>
              <span>{formatDate(application.appliedDate)}</span>
            </div>
            <StatusBadge status={application.status} />
          </div>

          <div className="details-grid">
            <div>
              <span>Salary</span>
              <strong>{formatCurrency(application.salary)}</strong>
            </div>
            <div>
              <span>Location</span>
              <strong>{application.location || "Not provided"}</strong>
            </div>
            <div>
              <span>Last Updated</span>
              <strong>{new Date(application.updatedAt).toLocaleDateString()}</strong>
            </div>
          </div>

          <div className="notes-block">
            <h3>Notes</h3>
            <p>{application.notes || "No notes have been added for this application yet."}</p>
          </div>
        </article>

        <aside className="panel details-sidebar">
          <h2>Contact</h2>
          <div className="contact-list">
            <span>
              <UserRound size={17} />
              {application.contactName || "No contact name"}
            </span>
            <span>
              <Mail size={17} />
              {application.contactEmail || "No contact email"}
            </span>
            <span>
              <MapPin size={17} />
              {application.location || "No location"}
            </span>
          </div>

          {application.jobUrl && (
            <a className="btn btn-primary w-100" href={application.jobUrl} target="_blank" rel="noreferrer">
              <ExternalLink size={18} />
              Open Job Posting
            </a>
          )}
        </aside>
      </section>
    </div>
  );
}
