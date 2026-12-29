import { Link, useParams } from "react-router-dom";
import TaskCard from "../components/TaskCard";
import Panel from "../components/Panel";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

export default function TaskPage({ tasks, loading, error }) {
  const { id } = useParams();
  const numId = Number(id);
  const index = tasks.findIndex((t) => t.id === numId);
  const task = index !== -1 ? tasks[index] : null;
  const nextTask = index !== -1 && index + 1 < tasks.length ? tasks[index + 1] : null;

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} />;

  if (!task) {
    return (
      <Panel id="task-not-found" title="Задача не найдена">
        <p>Задачи с номером #{id} не существует в банке.</p>
        <Link to="/" className="btn btn-primary">Вернуться к списку задач</Link>
      </Panel>
    );
  }

  return (
    <Panel id="single-task" title={`Задача № ${task.id}`}>
      <div className="row buttons" style={{ marginBottom: "1rem" }}>
        <Link to="/" className="btn btn-ghost">← Назад к задачам</Link>
        {nextTask && (
          <Link to={`/task/${nextTask.id}`} className="btn btn-primary">
            Следующая задача →
          </Link>
        )}
      </div>
      <TaskCard task={task} />
    </Panel>
  );
}
