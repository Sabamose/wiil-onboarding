export default function Badge({ status, label }) {
  const classMap = {
    locked: 'badge--locked',
    available: 'badge--available',
    'in-progress': 'badge--in-progress',
    completed: 'badge--completed',
  };

  return (
    <span className={`module-card-badge ${classMap[status] || ''}`}>
      {label}
    </span>
  );
}
