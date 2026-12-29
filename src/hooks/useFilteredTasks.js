import { useCallback, useMemo, useState } from "react";
import { filterTasks } from "../lib/tasks";

const INITIAL_FILTERS = { subject: "", topic: "", level: 0, query: "" };

export function useFilteredTasks(tasks) {
  const [filters, setFilters] = useState(INITIAL_FILTERS);

  const visibleTasks = useMemo(
    () => filterTasks(tasks, filters),
    [tasks, filters]
  );

  const updateFilters = useCallback((patch) => {
    setFilters((prev) => ({ ...prev, ...patch }));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters(INITIAL_FILTERS);
  }, []);

  return { filters, visibleTasks, updateFilters, resetFilters };
}
