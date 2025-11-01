import { useState } from "react";

export default function AddItemInput({ onAdd }) {
  const [value, setValue] = useState("");
  function submit(e) {
    e.preventDefault();
    if (!value.trim()) return;
    onAdd?.(value.trim());
    setValue("");
  }
  return (
    <form className="row" onSubmit={submit}>
      <input className="input" placeholder="Add item" value={value} onChange={(e)=>setValue(e.target.value)} />
      <button className="btn" type="submit">Add</button>
    </form>
  );
}
