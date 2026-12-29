import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { filterTasks, makeHeatTask } from "../lib/tasks";
import Filters from "../components/Filters";
import TaskList from "../components/TaskList";
import Panel from "../components/Panel";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

export default function TasksPage({ tasks, loading, error }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [generatedTasks, setGeneratedTasks] = useState([]);

  const allTasks = useMemo(() => [...tasks, ...generatedTasks], [tasks, generatedTasks]);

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
    () => filterTasks(allTasks, filters),
    [allTasks, filters]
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

  function handleNewVariant() {
    const nextId = allTasks.length ? Math.max(...allTasks.map((t) => t.id)) + 1 : 101;
    const variant = makeHeatTask(nextId);
    setGeneratedTasks((prev) => [variant, ...prev]);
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
            onNewVariant={handleNewVariant}
            tasks={allTasks}
          />
          <TaskList tasks={visibleTasks} />
        </>
      )}
    </Panel>
  );
}
