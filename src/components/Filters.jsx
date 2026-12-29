import { topicsOf } from "../lib/tasks";

export default function Filters({ value, onChange, onReset, onNewVariant, tasks }) {
  const topics = topicsOf(tasks);

  return (
    <div className="filters-bar" id="controls">
      <select
        aria-label="Фильтр по предмету"
        value={value.subject}
        onChange={(e) => onChange({ subject: e.target.value })}
      >
        <option value="">Все предметы</option>
        <option value="physics">Физика</option>
      </select>

      <select
        aria-label="Фильтр по теме"
        value={value.topic}
        onChange={(e) => onChange({ topic: e.target.value })}
      >
        <option value="">Все темы</option>
        {topics.map((t) => (
          <option key={t} value={t}>
            {t}
          </option>
        ))}
      </select>

      <select
        aria-label="Фильтр по уровню"
        value={value.level}
        onChange={(e) => onChange({ level: Number(e.target.value) })}
      >
        <option value={0}>Любой уровень</option>
        <option value={1}>1 — Базовый</option>
        <option value={2}>2 — Средний</option>
        <option value={3}>3 — Повышенный</option>
      </select>

      <input
        type="search"
        placeholder="Поиск по условию..."
        aria-label="Поиск по условию"
        value={value.query}
        onChange={(e) => onChange({ query: e.target.value })}
      />

      <button type="button" className="btn btn-ghost" onClick={onReset}>
        Сбросить
      </button>

      <button type="button" className="btn btn-primary" onClick={onNewVariant}>
        Новый вариант
      </button>
    </div>
  );
}
