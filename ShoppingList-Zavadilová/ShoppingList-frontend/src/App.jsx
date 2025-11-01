import { Routes, Route } from "react-router-dom";
import ListsRoute from "./routes/ListsRoute";
import ListDetailRoute from "./routes/ListDetailRoute";
import "./styles/index.css";
import "./styles/App.css";

export default function App() {
  return (
    <div className="page">
      <Routes>
        <Route path="/" element={<ListsRoute />} />
        <Route path="/lists/:id" element={<ListDetailRoute />} />
      </Routes>
    </div>
  );
}
