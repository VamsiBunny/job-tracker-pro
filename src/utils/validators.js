import { APPLICATION_STATUSES } from "./constants.js";

export function validateApplication(values) {
  const errors = {};

  if (!values.company.trim()) {
    errors.company = "Company name is required.";
  }

  if (!values.role.trim()) {
    errors.role = "Role is required.";
  }

  if (!values.status || !APPLICATION_STATUSES.includes(values.status)) {
    errors.status = "Choose a valid status.";
  }

  if (!values.appliedDate) {
    errors.appliedDate = "Applied date is required.";
  }

  if (values.contactEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.contactEmail)) {
    errors.contactEmail = "Enter a valid email address.";
  }

  if (values.jobUrl && !/^https?:\/\/.+/i.test(values.jobUrl)) {
    errors.jobUrl = "Job URL must start with http:// or https://.";
  }

  if (values.salary && Number(values.salary) < 0) {
    errors.salary = "Salary cannot be negative.";
  }

  return errors;
}
