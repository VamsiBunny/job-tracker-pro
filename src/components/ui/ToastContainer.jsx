import { X } from "lucide-react";
import { useToast } from "../../context/ToastContext.jsx";

export default function ToastContainer() {
  const { toasts, removeToast } = useToast();

  return (
    <div className="toast-stack" aria-live="polite" aria-atomic="true">
      {toasts.map((toast) => (
        <div className={`app-toast toast-${toast.variant}`} key={toast.id}>
          <div>
            <strong>{toast.title}</strong>
            <span>{toast.message}</span>
          </div>
          <button
            className="icon-button"
            type="button"
            aria-label="Dismiss notification"
            onClick={() => removeToast(toast.id)}
          >
            <X size={16} />
          </button>
        </div>
      ))}
    </div>
  );
}
