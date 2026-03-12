export default function ProgressBar({ value, light = false, success = false }) {
  return (
    <div className={`progress-bar${light ? ' progress-bar--light' : ''}`}>
      <div
        className={`progress-bar-fill${success ? ' progress-bar-fill--success' : ''}`}
        style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
      />
    </div>
  );
}
