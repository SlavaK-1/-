import { useProgressContext } from "../context/ProgressContext";
import StatsPanel from "../components/StatsPanel";
import Panel from "../components/Panel";
import Loader from "../components/Loader";

export default function StatsPage({ tasks, loading }) {
  const { progress } = useProgressContext();

  function handleExportCsv() {
    const rows = [["ID", "Название", "Тема", "Уровень", "Попыток", "Статус"]];
    for (const t of tasks) {
      const att = progress.attempts.filter((a) => a.taskId === t.id);
      const status = att.some((a) => a.ok) ? "Решено" : att.length ? "Не решено" : "Не приступал";
      rows.push([t.id, `"${t.title}"`, `"${t.topic}"`, t.level, att.length, status]);
    }
    const csv = "\uFEFF" + rows.map((r) => r.join(";")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "results-teplovye-yavleniya.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  if (loading) return <Loader />;

  return (
    <Panel id="stats" title="Мои результаты">
      <div style={{ marginBottom: "1rem" }}>
        <button type="button" className="btn btn-primary" onClick={handleExportCsv}>
          Скачать результаты (CSV)
        </button>
      </div>
      <StatsPanel tasks={tasks} />
    </Panel>
  );
}
