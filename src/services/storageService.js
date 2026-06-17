import { INITIAL_APPLICATIONS } from "../utils/constants.js";

const STORAGE_KEY = "job-application-tracker-pro:applications";
const AUTH_KEY = "job-application-tracker-pro:user";

export function loadApplications() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      return INITIAL_APPLICATIONS;
    }

    const parsed = JSON.parse(stored);
    return Array.isArray(parsed) ? parsed : INITIAL_APPLICATIONS;
  } catch {
    return INITIAL_APPLICATIONS;
  }
}

export function saveApplications(applications) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(applications));
}

export function loadUser() {
  try {
    const stored = localStorage.getItem(AUTH_KEY);
    return stored ? JSON.parse(stored) : null;
  } catch {
    return null;
  }
}

export function saveUser(user) {
  localStorage.setItem(AUTH_KEY, JSON.stringify(user));
}

export function clearUser() {
  localStorage.removeItem(AUTH_KEY);
}
