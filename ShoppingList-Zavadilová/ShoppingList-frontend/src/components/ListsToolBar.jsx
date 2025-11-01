export default function ListsToolbar({ showArchived, onToggleArchived, children }) {
  return (
    <div className="row" style={{ marginBottom: 12 }}>
      <button className="btn btn-outline" onClick={onToggleArchived}>
        {showArchived ? "Hide archived" : "Archive"}
      </button>
      {children}
    </div>
  );
}
