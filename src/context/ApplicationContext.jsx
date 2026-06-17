import { createContext, useCallback, useContext, useEffect, useMemo, useReducer } from "react";
import { loadApplications, saveApplications } from "../services/storageService.js";
import { useToast } from "./ToastContext.jsx";

const ApplicationContext = createContext(null);

const ACTIONS = {
  ADD: "ADD",
  UPDATE: "UPDATE",
  DELETE: "DELETE"
};

function applicationReducer(state, action) {
  switch (action.type) {
    case ACTIONS.ADD:
      return [action.payload, ...state];
    case ACTIONS.UPDATE:
      return state.map((application) =>
        application.id === action.payload.id ? action.payload : application
      );
    case ACTIONS.DELETE:
      return state.filter((application) => application.id !== action.payload);
    default:
      return state;
  }
}

export function ApplicationProvider({ children }) {
  const [applications, dispatch] = useReducer(applicationReducer, undefined, loadApplications);
  const { showToast } = useToast();

  useEffect(() => {
    saveApplications(applications);
  }, [applications]);

  const addApplication = useCallback((values) => {
    const now = new Date().toISOString();
    const application = {
      ...values,
      id: crypto.randomUUID(),
      createdAt: now,
      updatedAt: now
    };

    dispatch({ type: ACTIONS.ADD, payload: application });
    showToast({
      title: "Application added",
      message: `${values.company} is now in your tracker.`
    });
  }, [showToast]);

  const updateApplication = useCallback((id, values) => {
    const existing = applications.find((application) => application.id === id);

    if (!existing) {
      return;
    }

    dispatch({
      type: ACTIONS.UPDATE,
      payload: {
        ...existing,
        ...values,
        updatedAt: new Date().toISOString()
      }
    });
    showToast({
      title: "Application updated",
      message: `${values.company} has been saved.`
    });
  }, [applications, showToast]);

  const deleteApplication = useCallback((id) => {
    const existing = applications.find((application) => application.id === id);
    dispatch({ type: ACTIONS.DELETE, payload: id });
    showToast({
      title: "Application deleted",
      message: existing ? `${existing.company} was removed.` : "The application was removed.",
      variant: "warning"
    });
  }, [applications, showToast]);

  const getApplicationById = useCallback((id) => {
    return applications.find((application) => application.id === id);
  }, [applications]);

  const value = useMemo(
    () => ({
      applications,
      addApplication,
      updateApplication,
      deleteApplication,
      getApplicationById
    }),
    [applications, addApplication, deleteApplication, getApplicationById, updateApplication]
  );

  return <ApplicationContext.Provider value={value}>{children}</ApplicationContext.Provider>;
}

export function useApplications() {
  const context = useContext(ApplicationContext);

  if (!context) {
    throw new Error("useApplications must be used within ApplicationProvider");
  }

  return context;
}
