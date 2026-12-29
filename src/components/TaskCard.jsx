import { useState } from "react";
import { Link } from "react-router-dom";
import { checkNumeric, checkText } from "../lib/check";
import { useProgressContext } from "../context/ProgressContext";
import TaskHeader from "./TaskHeader";
import HintBlock from "./HintBlock";

export default function TaskCard({ task, hideHint = false }) {
  const { addAttempt } = useProgressContext();
  const [answer, setAnswer] = useState("");
  const [result, setResult] = useState(null);
  const [attempts, setAttempts] = useState(0);

  if (!task || !task.answer) {
    return (
      <p id="error-box" role="alert">
        Некорректные данные задачи.
      </p>
    );
  }

  const stateClass = result ? (result.ok ? "correct solved" : "wrong") : "";
  const outOfTries = attempts >= 3 && !(result && result.ok);

  function handleSubmit(event) {
    event.preventDefault();
    const res =
      task.answer.type === "radio"
        ? checkText(answer, task.answer.value)
        : checkNumeric(answer, task.answer.value, task.answer.tolerance ?? 0.01);

    setResult(res);
    if (res.reason !== "not-a-number") {
      setAttempts((n) => n + 1);
      addAttempt(task.id, res.ok);
    }
  }

  const imgSrc = task.image
    ? `${import.meta.env.BASE_URL}${task.image.replace(/^\//, "")}`
    : "";

  return (
    <article className={`card ${stateClass}`} id={`task-${task.id}`}>
      <TaskHeader
        id={task.id}
        title={task.title}
        topic={task.topic}
        level={task.level}
      />

      <p style={{ margin: "0 0 .6rem", fontSize: ".85rem" }}>
        <Link to={`/task/${task.id}`}>Открыть задачу отдельно →</Link>
      </p>

      <p className="statement">{task.statement}</p>

      {task.image && (
        <figure className="illustration">
          <img src={imgSrc} alt={`Иллюстрация к задаче: ${task.title}`} />
        </figure>
      )}

      <form className="answer-form" onSubmit={handleSubmit}>
        <fieldset>
          <legend>Задача {task.id}: ваш ответ</legend>

          {task.answer.type === "radio" ? (
            <div className="opts">
              {task.answer.options.map((opt) => (
                <label className="opt" key={opt.value}>
                  <input
                    type="radio"
                    name={`answer-${task.id}`}
                    value={opt.value}
                    checked={answer === opt.value}
                    onChange={(e) => {
                      setAnswer(e.target.value);
                      setResult(null);
                    }}
                    disabled={outOfTries}
                    required
                  />
                  {" "}{opt.label}
                </label>
              ))}
            </div>
          ) : (
            <div className="row input-row">
              <label htmlFor={`ans-${task.id}`}>Ответ</label>
              <input
                id={`ans-${task.id}`}
                type="text"
                inputMode="decimal"
                value={answer}
                onChange={(e) => {
                  setAnswer(e.target.value);
                  setResult(null);
                }}
                disabled={outOfTries}
                required
              />
              <span className="unit">{task.answer.unit ?? ""}</span>
            </div>
          )}

          <div className="row buttons">
            <button type="submit" className="btn btn-primary" disabled={outOfTries}>
              Проверить
            </button>
          </div>
        </fieldset>
      </form>

      {result && (
        <p
          className={`result ${result.ok ? "correct" : "wrong"}`}
          role="status"
          aria-live="polite"
        >
          {result.reason === "not-a-number"
            ? "Введите число (например, 252 или 0,25)"
            : result.ok
            ? "Верно!"
            : `Неверно. Осталось попыток: ${Math.max(0, 3 - attempts)}.`}
        </p>
      )}

      {!hideHint && (
        <HintBlock
          hint={task.hint}
          solution={task.solution}
          showSolution={outOfTries || Boolean(result && result.ok)}
        />
      )}
    </article>
  );
}
