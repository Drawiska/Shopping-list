import ListCard from "./ListCard";

export default function ListsGrid({ lists, onOpen }) {
  return (
    <div className="grid" style={{ display:"grid", gap:12 }}>
      {lists.map((l) => (
        <div key={l.id} className="card" onClick={() => onOpen?.(l)}>
          <ListCard list={l} />
        </div>
      ))}
    </div>
  );
}
