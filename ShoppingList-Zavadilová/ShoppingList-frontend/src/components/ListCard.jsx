import { users } from "../data/mock";

export default function ListCard({ list, isOwner, previewItems = 3 }) {
  const owner = users[list.ownerId];
  return (
    <>
      <div className="row-between">
        <div>
          <div style={{ fontSize:20, fontWeight:600 }}>{list.name}</div>
          <div className="subtitle">
            Owner: {owner?.name} {isOwner ? "(you)" : ""}
          </div>
        </div>
        <div className="avatars">
          {list.members.map((id) => <span key={id} title={users[id].name}>{users[id].avatar}</span>)}
        </div>
      </div>

      <ul className="list" style={{ marginTop: 8 }}>
        {list.items.slice(0, previewItems).map((it) => (
          <li key={it.id} className={it.checked ? "line-through" : ""}>• {it.name}</li>
        ))}
      </ul>
    </>
  );
}
