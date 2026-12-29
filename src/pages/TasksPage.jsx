import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { filterTasks } from "../lib/tasks";
import Filters from "../components/Filters";
import TaskList from "../components/TaskList";
import Panel from "../components/Panel";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

export default function TasksPage({ tasks, loading, error, onNewVariant }) {
  const [searchParams, setSearchParams] = useSearchParams();

  const filters = useMemo(
    () => ({
      subject: searchParams.get("subject") ?? "",
      topic: searchParams.get("topic") ?? "",
      level: Number(searchParams.get("level") ?? 0),
      query: searchParams.get("query") ?? "",
    }),
    [searchParams]
  );

  const visibleTasks = useMemo(
    () => filterTasks(tasks, filters),
    [tasks, filters]
  );

  function updateFilters(patch) {
    const next = { ...filters, ...patch };
    const params = {};
    if (next.subject) params.subject = next.subject;
    if (next.topic) params.topic = next.topic;
    if (next.level) params.level = String(next.level);
    if (next.query) params.query = next.query;
    setSearchParams(params);
  }

  function resetFilters() {
    setSearchParams({});
  }

  return (
    <Panel id="tasks" title="Задачи">
      {loading && <Loader />}
      <ErrorMessage message={error} />
      {!loading && !error && (
        <>
          <Filters
            value={filters}
            onChange={updateFilters}
            onReset={resetFilters}
            onNewVariant={onNewVariant}
            tasks={tasks}
          />
          <TaskList tasks={visibleTasks} />
        </>
      )}
    </Panel>
  );
}
