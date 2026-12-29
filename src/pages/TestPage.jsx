import { useEffect, useMemo, useState } from "react";
import { checkNumeric, checkText } from "../lib/check";
import { grade } from "../lib/tasks";
import { formatTime } from "../lib/format";
import Panel from "../components/Panel";
import Loader from "../components/Loader";

function pickRandom(tasks, count = 5) {
  const copy = [...tasks];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, Math.min(count, copy.length));
}

export default function TestPage({ tasks, loading }) {
  const [seed, setSeed] = useState(0);
  const [answers, setAnswers] = useState({});
  const [finished, setFinished] = useState(false);
  const [seconds, setSeconds] = useState(0);

  const quizTasks = useMemo(() => {
    void seed;
    return pickRandom(tasks, 5);
  }, [tasks, seed]);

  useEffect(() => {
    if (finished || !quizTasks.length) return;
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [finished, quizTasks.length]);

  function startNewTest() {
    setSeed((s) => s + 1);
    setAnswers({});
    setSeconds(0);
    setFinished(false);
  }

  function handleFinish(e) {
    e.preventDefault();
    setFinished(true);
  }

  if (loading) return <Loader />;

  const results = quizTasks.map((t) => {
    const raw = answers[t.id] ?? "";
    const res =
      t.answer.type === "radio"
        ? checkText(raw, t.answer.value)
        : checkNumeric(raw, t.answer.value, t.answer.tolerance ?? 0.01);
    return { task: t, ok: res.ok };
  });

  const correctCount = results.filter((r) => r.ok).length;
  const percent = quizTasks.length ? Math.round((correctCount / quizTasks.length) * 100) : 0;

  return (
    <Panel id="test-mode" title="Режим «Контрольная работа»">
      <p>
        Решите <strong>{quizTasks.length} случайных задач</strong> без подсказок. Время:{" "}
        <strong>{formatTime(seconds)}</strong>
      </p>

      {finished ? (
        <div className="formulas-intro">
          <h3>Результат контрольной</h3>
          <p>
            Верно решено: <strong>{correctCount} из {quizTasks.length}</strong> ({percent} %)
          </p>
          <p>
            Итоговая отметка: <strong>{grade(percent)} из 10</strong> · Затрачено времени:{" "}
            <strong>{formatTime(seconds)}</strong>
          </p>
          <ul>
            {results.map(({ task, ok }) => (
              <li key={task.id}>
                Задача №{task.id} ({task.title}): {ok ? "✅ Верно" : "❌ Неверно"}
              </li>
            ))}
          </ul>
          <button type="button" className="btn btn-primary" onClick={startNewTest}>
            Пройти заново (новый вариант)
          </button>
        </div>
      ) : (
        <form onSubmit={handleFinish} className="cards">
          {quizTasks.map((t, idx) => (
            <article className="card" key={t.id}>
              <header className="card-head">
                <span className="num">0{idx + 1}</span>
                <span className="topic">{t.topic}</span>
                <h3>{t.title}</h3>
              </header>
              <p className="statement">{t.statement}</p>

              {t.answer.type === "radio" ? (
                <div className="opts">
                  {t.answer.options.map((opt) => (
                    <label className="opt" key={opt.value}>
                      <input
                        type="radio"
                        name={`quiz-${t.id}`}
                        value={opt.value}
                        checked={answers[t.id] === opt.value}
                        onChange={(e) => setAnswers({ ...answers, [t.id]: e.target.value })}
                      />
                      {" "}{opt.label}
                    </label>
                  ))}
                </div>
              ) : (
                <div className="row input-row">
                  <label htmlFor={`quiz-ans-${t.id}`}>Ответ</label>
                  <input
                    id={`quiz-ans-${t.id}`}
                    type="text"
                    inputMode="decimal"
                    value={answers[t.id] ?? ""}
                    onChange={(e) => setAnswers({ ...answers, [t.id]: e.target.value })}
                  />
                  <span className="unit">{t.answer.unit ?? ""}</span>
                </div>
              )}
            </article>
          ))}

          <div className="row buttons">
            <button type="submit" className="btn btn-primary">
              Завершить контрольную
            </button>
          </div>
        </form>
      )}
    </Panel>
  );
}
