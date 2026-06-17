import { Link } from "react-router-dom";
import EmptyState from "../components/ui/EmptyState.jsx";

export default function NotFoundPage() {
  return (
    <div className="page">
      <EmptyState
        title="Page not found"
        description="The page you are looking for does not exist in Job Tracker Pro."
        action={
          <Link className="btn btn-primary" to="/dashboard">
            Go to Dashboard
          </Link>
        }
      />
    </div>
  );
}
