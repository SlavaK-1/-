import { Link } from "react-router-dom";
import Panel from "../components/Panel";

export default function NotFoundPage() {
  return (
    <Panel id="not-found" title="404 — Страница не найдена">
      <p>Запрошенный адрес не существует.</p>
      <Link to="/" className="btn btn-primary">На главную</Link>
    </Panel>
  );
}
