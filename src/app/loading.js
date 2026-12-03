export default function Loading() {
  return (
    <div className="route-loading-wrapper" aria-busy="true" aria-live="polite">
      <div className="route-loading-spinner" />
      <span className="route-loading-text">Loading...</span>
    </div>
  );
}
