import { useMemo } from "react";
import { topicsOf } from "../lib/tasks";
import { calcAccuracy } from "../lib/format";
import { useProgressContext } from "../context/ProgressContext";
import ProgressBar from "./ProgressBar";

export default function StatsPanel({ tasks }) {
  const { progress, reset } = useProgressContext();
  const { attempts } = progress;

  const stats = useMemo(() => {
    const solvedIds = new Set(attempts.filter((a) => a.ok).map((a) => a.taskId));
    const accuracy = calcAccuracy(attempts);
    const rows = topicsOf(tasks).map((topic) => {
      const topicTasks = tasks.filter((t) => t.topic === topic);
      const solvedInTopic = topicTasks.filter((t) => solvedIds.has(t.id)).length;
      const pct = topicTasks.length ? Math.round((solvedInTopic / topicTasks.length) * 100) : 0;
      return { topic, solvedInTopic, total: topicTasks.length, pct };
    });
    return { solvedCount: solvedIds.size, accuracy, rows };
  }, [attempts, tasks]);

  return (
    <>
      <table className="stats-table">
        <caption>Прогресс по темам</caption>
        <thead>
          <tr>
            <th scope="col">Тема</th>
            <th scope="col">Решено</th>
            <th scope="col">Всего</th>
            <th scope="col">Доля</th>
          </tr>
        </thead>
        <tbody>
          {stats.rows.map((r) => (
            <tr key={r.topic}>
              <th scope="row">{r.topic}</th>
              <td>{r.solvedInTopic}</td>
              <td>{r.total}</td>
              <td>{r.pct} %</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <th scope="row">Итого</th>
            <td colSpan={3}>
              Решено: <strong>{stats.solvedCount}</strong> из {tasks.length} (попыток:{" "}
              {attempts.length}, верных: {stats.accuracy} %)
            </td>
          </tr>
        </tfoot>
      </table>

      <ProgressBar value={stats.solvedCount} max={tasks.length} onReset={reset} />
    </>
  );
}
