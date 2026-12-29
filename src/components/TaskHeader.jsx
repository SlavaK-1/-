import { levelName } from "../lib/tasks";

export default function TaskHeader({ id, title, topic, level }) {
  return (
    <header className="card-head">
      <span className="num">{String(id).padStart(2, "0")}</span>
      <span className="topic">{topic} · {levelName(level)}</span>
      <h3>{title}</h3>
    </header>
  );
}
