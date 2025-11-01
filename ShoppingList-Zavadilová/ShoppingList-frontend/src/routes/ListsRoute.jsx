import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { initial_list } from "../data/mock";
import ListHeader from "../components/ListHeader";
import ListsToolbar from "../components/ListsToolBar";
import SearchInput from "../components/SearchInput";
import ListsGrid from "../components/ListsGrid";
import EmptyState from "../components/EmptyState";
import { initial_list } from "../data/data";

export default function ListsRoute() {
  const navigate = useNavigate();
  const [loading] = useState(false);
  const [showArchived, setShowArchived] = useState(false);
  const [query, setQuery] = useState("");
  const [lists] = useState(initial_list);

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return lists
      .filter((l) => (showArchived ? true : !l.archived))
      .filter((l) => l.name.toLowerCase().includes(q));
  }, [lists, query, showArchived]);

  function onOpenList(list) {
    navigate(`/lists/${list.id}`);
  }

  return (
    <div className="container">
      <ListHeader title="My shopping lists" />

      <div className="card">
        <ListsToolbar
          showArchived={showArchived}
          onToggleArchived={() => setShowArchived((v) => !v)}
        >
          <SearchInput value={query} onChange={setQuery} />
        </ListsToolbar>

        {loading && <div className="subtitle">Loading…</div>}

        {filtered.length > 0 ? (
          <ListsGrid lists={filtered} onOpen={onOpenList} />
        ) : (
          <EmptyState actionLabel="add list" onAction={() => alert("open create")} />
        )}
      </div>
    </div>
  );
}

