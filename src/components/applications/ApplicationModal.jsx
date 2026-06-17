import { X } from "lucide-react";
import ApplicationForm from "./ApplicationForm.jsx";

export default function ApplicationModal({ title, application, onSubmit, onClose }) {
  return (
    <div className="modal-backdrop-custom" role="presentation">
      <section className="application-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div className="modal-header-custom">
          <div>
            <span className="eyebrow">Pipeline record</span>
            <h2 id="modal-title">{title}</h2>
          </div>
          <button className="icon-button" type="button" aria-label="Close modal" onClick={onClose}>
            <X size={18} />
          </button>
        </div>
        <ApplicationForm initialValues={application} onSubmit={onSubmit} onCancel={onClose} />
      </section>
    </div>
  );
}
