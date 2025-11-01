export default function EmptyState({ message = "no lists created yet!", actionLabel, onAction }) {
  return (
    <div className="card" style={{ textAlign:"center" }}>
      <div style={{ marginBottom: 8 }}>{message}</div>
      {actionLabel && <button className="btn" onClick={onAction}>{actionLabel}</button>}
    </div>
  );
}
