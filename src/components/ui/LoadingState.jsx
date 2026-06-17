export default function LoadingState({ label = "Loading workspace" }) {
  return (
    <div className="loading-state" aria-live="polite">
      <span className="spinner-border spinner-border-sm" aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}
