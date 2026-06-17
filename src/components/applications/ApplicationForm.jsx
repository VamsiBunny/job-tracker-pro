import { useMemo, useState } from "react";
import { APPLICATION_STATUSES } from "../../utils/constants.js";
import { validateApplication } from "../../utils/validators.js";

const emptyForm = {
  company: "",
  role: "",
  location: "",
  status: "Applied",
  appliedDate: new Date().toISOString().slice(0, 10),
  salary: "",
  contactName: "",
  contactEmail: "",
  jobUrl: "",
  notes: ""
};

export default function ApplicationForm({ initialValues, onSubmit, onCancel }) {
  const initialForm = useMemo(() => ({ ...emptyForm, ...initialValues }), [initialValues]);
  const [values, setValues] = useState(initialForm);
  const [errors, setErrors] = useState({});

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const validationErrors = validateApplication(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    onSubmit({
      ...values,
      company: values.company.trim(),
      role: values.role.trim(),
      location: values.location.trim(),
      contactName: values.contactName.trim(),
      contactEmail: values.contactEmail.trim(),
      jobUrl: values.jobUrl.trim(),
      notes: values.notes.trim()
    });
  }

  return (
    <form className="application-form" onSubmit={handleSubmit} noValidate>
      <div className="row g-3">
        <div className="col-md-6">
          <label className="form-label" htmlFor="company">
            Company
          </label>
          <input
            className={`form-control ${errors.company ? "is-invalid" : ""}`}
            id="company"
            name="company"
            value={values.company}
            onChange={handleChange}
            placeholder="Acme Technologies"
          />
          {errors.company && <div className="invalid-feedback">{errors.company}</div>}
        </div>

        <div className="col-md-6">
          <label className="form-label" htmlFor="role">
            Role
          </label>
          <input
            className={`form-control ${errors.role ? "is-invalid" : ""}`}
            id="role"
            name="role"
            value={values.role}
            onChange={handleChange}
            placeholder="Senior React Developer"
          />
          {errors.role && <div className="invalid-feedback">{errors.role}</div>}
        </div>

        <div className="col-md-6">
          <label className="form-label" htmlFor="status">
            Status
          </label>
          <select
            className={`form-select ${errors.status ? "is-invalid" : ""}`}
            id="status"
            name="status"
            value={values.status}
            onChange={handleChange}
          >
            {APPLICATION_STATUSES.map((status) => (
              <option key={status}>{status}</option>
            ))}
          </select>
          {errors.status && <div className="invalid-feedback">{errors.status}</div>}
        </div>

        <div className="col-md-6">
          <label className="form-label" htmlFor="appliedDate">
            Applied Date
          </label>
          <input
            className={`form-control ${errors.appliedDate ? "is-invalid" : ""}`}
            id="appliedDate"
            name="appliedDate"
            type="date"
            value={values.appliedDate}
            onChange={handleChange}
          />
          {errors.appliedDate && <div className="invalid-feedback">{errors.appliedDate}</div>}
        </div>

        <div className="col-md-6">
          <label className="form-label" htmlFor="location">
            Location
          </label>
          <input
            className="form-control"
            id="location"
            name="location"
            value={values.location}
            onChange={handleChange}
            placeholder="Remote, New York, Hybrid"
          />
        </div>

        <div className="col-md-6">
          <label className="form-label" htmlFor="salary">
            Salary Range
          </label>
          <input
            className={`form-control ${errors.salary ? "is-invalid" : ""}`}
            id="salary"
            name="salary"
            type="number"
            min="0"
            value={values.salary}
            onChange={handleChange}
            placeholder="125000"
          />
          {errors.salary && <div className="invalid-feedback">{errors.salary}</div>}
        </div>

        <div className="col-md-6">
          <label className="form-label" htmlFor="contactName">
            Contact Name
          </label>
          <input
            className="form-control"
            id="contactName"
            name="contactName"
            value={values.contactName}
            onChange={handleChange}
            placeholder="Recruiter or hiring manager"
          />
        </div>

        <div className="col-md-6">
          <label className="form-label" htmlFor="contactEmail">
            Contact Email
          </label>
          <input
            className={`form-control ${errors.contactEmail ? "is-invalid" : ""}`}
            id="contactEmail"
            name="contactEmail"
            type="email"
            value={values.contactEmail}
            onChange={handleChange}
            placeholder="name@company.com"
          />
          {errors.contactEmail && <div className="invalid-feedback">{errors.contactEmail}</div>}
        </div>

        <div className="col-12">
          <label className="form-label" htmlFor="jobUrl">
            Job URL
          </label>
          <input
            className={`form-control ${errors.jobUrl ? "is-invalid" : ""}`}
            id="jobUrl"
            name="jobUrl"
            value={values.jobUrl}
            onChange={handleChange}
            placeholder="https://company.com/careers/job-id"
          />
          {errors.jobUrl && <div className="invalid-feedback">{errors.jobUrl}</div>}
        </div>

        <div className="col-12">
          <label className="form-label" htmlFor="notes">
            Notes
          </label>
          <textarea
            className="form-control"
            id="notes"
            name="notes"
            rows="4"
            value={values.notes}
            onChange={handleChange}
            placeholder="Interview notes, next steps, compensation details, or follow-up reminders."
          />
        </div>
      </div>

      <div className="form-actions">
        {onCancel && (
          <button className="btn btn-light" type="button" onClick={onCancel}>
            Cancel
          </button>
        )}
        <button className="btn btn-primary" type="submit">
          Save Application
        </button>
      </div>
    </form>
  );
}
