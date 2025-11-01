import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { initial_list, users, USERS } from "../data/data";
import ListHeader from "../components/ListHeader";
import AddItemInput from "../components/AddItemInput";
import { initial_list } from "../data/data";

export default function ListDetailRoute() {
  const { id } = useParams();
  const nav = useNavigate();
  const [list, setList] = useState(() => initial_list.find((l) => l.id === id));

  if (!list) {
    return (
      <div className="container">
        <ListHeader title="List not found" />
        <Link to="/" className="link">back</Link>
      </div>
    );
  }

  const owner = users[list.ownerId];

  const toggle = (itemId) =>
    setList((p) => ({ ...p, items: p.items.map((it)=> it.id===itemId ? { ...it, checked: !it.checked } : it) }));

  const addItem = (name) =>
    setList((p) => ({ ...p, items: [...p.items, { id: `i${Math.random().toString(36).slice(2,7)}`, name, checked:false }] }));

  const removeChecked = () =>
    setList((p) => ({ ...p, items: p.items.filter((it)=>!it.checked) }));

  const archiveToggle = () =>
    setList((p)=> ({ ...p, archived: !p.archived }));

  return (
    <div className="container">
      <ListHeader
        title={list.name}
        subtitle={`Owner: ${owner.name}`}
        right={<button className="btn btn-outline" onClick={archiveToggle}>{list.archived? "Unarchive" : "Archive"}</button>}
      />

      <div className="card" style={{ marginBottom: 12 }}>
        <div className="subtitle">Members</div>
        <div className="avatars">
          {list.members.map((id)=> <span key={id} title={USERS[id].name}>{USERS[id].avatar}</span>)}
        </div>
      </div>

      <div className="card">
        <AddItemInput onAdd={addItem} />
        <div style={{ height: 8 }} />
        <ul className="list">
          {list.items.map((it)=> (
            <li key={it.id} className="list-item">
              <span className={it.checked ? "line-through" : ""} style={{ fontSize:18 }}>{it.name}</span>
              <input type="checkbox" checked={it.checked} onChange={()=>toggle(it.id)} />
            </li>
          ))}
        </ul>
        {list.items.length === 0 && <div className="empty">The list is empty, add something!</div>}

        <div className="row-between" style={{ marginTop:12 }}>
          <Link className="link" to="/">Back</Link>
          <button className="btn btn-outline" onClick={removeChecked}>Remove checked</button>
        </div>
      </div>

      <div className="row-between" style={{ marginTop:16 }}>
        <div />
        <button className="btn btn-danger" onClick={()=> nav("/")}>Delete</button>
      </div>
    </div>
  );
}
